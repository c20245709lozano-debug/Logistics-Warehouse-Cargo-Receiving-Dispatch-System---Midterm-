<?php

namespace App\Services;

use App\Models\BillingStatement;
use App\Models\CargoCategory;
use App\Models\Company;
use App\Models\Shipment;
use App\Models\WarehouseBay;
use Carbon\Carbon;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ShipmentService
{
    private const SHIPMENT_RELATIONS = [
        'sender:id,company_name',
        'receiver:id,company_name',
        'cargoCategory:id,category_name,daily_storage_rate',
        'warehouseBay:id,bay_code,max_weight_kg,max_volume_cbm',
        'billingStatement:id,shipment_id,storage_fee,shipping_fee,total_cost,created_at,updated_at',
    ];

    public function create(array $data): Shipment
    {
        return $this->saveShipment(new Shipment(), $data);
    }

    public function update(Shipment $shipment, array $data): Shipment
    {
        return $this->saveShipment($shipment, $data);
    }

    public function delete(Shipment $shipment): bool
    {
        return DB::transaction(function () use ($shipment) {
            $shipment = Shipment::whereKey($shipment->id)
                ->lockForUpdate()
                ->firstOrFail();

            $shipment->billingStatement()->delete();

            return $shipment->delete();
        });
    }

    private function saveShipment(
        Shipment $shipment,
        array $data
    ): Shipment {
        $data = $this->sanitizeData($data);

        return DB::transaction(function () use ($shipment, $data) {
            $shippingFee = array_key_exists('shipping_fee', $data)
                ? (float) $data['shipping_fee']
                : (float) ($shipment->billingStatement?->shipping_fee ?? 0);

            unset($data['shipping_fee']);

            $bayId = $data['warehouse_bay_id']
                ?? $shipment->warehouse_bay_id;

            $bay = WarehouseBay::whereKey($bayId)
                ->lockForUpdate()
                ->firstOrFail();

            $today = Carbon::today();

            $arrivalDate = Carbon::parse(
                $data['arrival_date'] ?? $shipment->arrival_date
            );

            $dispatchDateValue = array_key_exists('dispatch_date', $data)
                ? $data['dispatch_date']
                : $shipment->dispatch_date;

            $dispatchDate = $dispatchDateValue
                ? Carbon::parse($dispatchDateValue)
                : null;

            // Only arrived shipments that are not yet dispatched
            // count toward the warehouse bay's current capacity.
            $activeShipments = Shipment::where('warehouse_bay_id', $bay->id)
                ->whereDate('arrival_date', '<=', $today)
                ->where(function ($query) use ($today) {
                    $query->whereNull('dispatch_date')
                        ->orWhereDate('dispatch_date', '>=', $today);
                })
                ->when($shipment->exists, function ($query) use ($shipment) {
                    $query->where('id', '!=', $shipment->id);
                })
                ->select(['weight_kg', 'volume_cbm'])
                ->get();

            $currentWeight = (float) $activeShipments->sum('weight_kg');
            $currentVolume = (float) $activeShipments->sum('volume_cbm');

            $willOccupyBay = ! $arrivalDate->greaterThan($today)
                && (
                    $dispatchDate === null
                    || $dispatchDate->greaterThanOrEqualTo($today)
                );

            $newWeight = (float) (
                $data['weight_kg'] ?? $shipment->weight_kg ?? 0
            );

            $newVolume = (float) (
                $data['volume_cbm'] ?? $shipment->volume_cbm ?? 0
            );

            if ($willOccupyBay) {
                if (($currentWeight + $newWeight) > (float) $bay->max_weight_kg) {
                    throw ValidationException::withMessages([
                        'weight_kg' => 'The selected warehouse bay does not have enough weight capacity.',
                    ]);
                }

                if (($currentVolume + $newVolume) > (float) $bay->max_volume_cbm) {
                    throw ValidationException::withMessages([
                        'volume_cbm' => 'The selected warehouse bay does not have enough volume capacity.',
                    ]);
                }
            }

            $shipment->fill($data);
            $shipment->save();

            $storageEndDate = $dispatchDate ?? $today;

            // Future arrivals do not accumulate storage fees yet.
            $storageDays = $arrivalDate->greaterThan($storageEndDate)
                ? 0
                : $arrivalDate->diffInDays($storageEndDate) + 1;

            $dailyRate = (float) $shipment->cargoCategory()
                ->value('daily_storage_rate');

            $storageFee = round($storageDays * $dailyRate, 2);
            $totalCost = round($storageFee + $shippingFee, 2);

            BillingStatement::updateOrCreate(
                ['shipment_id' => $shipment->id],
                [
                    'storage_fee' => number_format($storageFee, 2, '.', ''),
                    'shipping_fee' => number_format($shippingFee, 2, '.', ''),
                    'total_cost' => number_format($totalCost, 2, '.', ''),
                ]
            );

            return $shipment->load(self::SHIPMENT_RELATIONS);
        });
    }

    private function sanitizeData(array $data): array
    {
        foreach ([
            'sender_company_id',
            'receiver_company_id',
            'cargo_category_id',
            'warehouse_bay_id',
        ] as $field) {
            if (array_key_exists($field, $data) && is_numeric($data[$field])) {
                $data[$field] = (int) $data[$field];
            }
        }

        foreach (['weight_kg', 'volume_cbm', 'shipping_fee'] as $field) {
            if (array_key_exists($field, $data)) {
                if (! is_numeric($data[$field])) {
                    throw ValidationException::withMessages([
                        $field => 'This value must be numeric.',
                    ]);
                }

                $data[$field] = number_format(
                    (float) $data[$field],
                    2,
                    '.',
                    ''
                );
            }
        }

        return $data;
    }

    public function getPaginatedShipments(
        array $filters = []
    ): LengthAwarePaginator {
        $query = Shipment::query()
            ->with(self::SHIPMENT_RELATIONS);

        if (! empty($filters['search'])) {
            $search = $filters['search'];

            $query->where(function ($q) use ($search) {
                if (ctype_digit($search)) {
                    $q->orWhere('id', (int) $search);
                }

                $q->orWhereHas('sender', fn ($c) =>
                    $c->where('company_name', 'like', "%{$search}%")
                )->orWhereHas('receiver', fn ($c) =>
                    $c->where('company_name', 'like', "%{$search}%")
                )->orWhereHas('cargoCategory', fn ($c) =>
                    $c->where('category_name', 'like', "%{$search}%")
                );
            });
        }

        $today = Carbon::today();

        if (($filters['status'] ?? 'all') === 'stored') {
            $query->whereDate('arrival_date', '<=', $today)
                ->where(function ($q) use ($today) {
                    $q->whereNull('dispatch_date')
                        ->orWhereDate('dispatch_date', '>=', $today);
                });
        } elseif (($filters['status'] ?? 'all') === 'dispatched') {
            $query->whereDate('dispatch_date', '<', $today);
        }

        if (! empty($filters['arrival_date'])) {
            $query->whereDate('arrival_date', $filters['arrival_date']);
        }

        return $query->latest()
            ->paginate(10)
            ->withQueryString();
    }

    public function getFormDependencies(): array
    {
        return [
            'companies' => Company::query()
                ->select(['id', 'company_name'])
                ->orderBy('company_name')
                ->get(),

            'categories' => CargoCategory::query()
                ->select(['id', 'category_name', 'daily_storage_rate'])
                ->orderBy('category_name')
                ->get(),

            'bays' => WarehouseBay::query()
                ->select([
                    'id',
                    'bay_code',
                    'max_weight_kg',
                    'max_volume_cbm',
                ])
                ->orderBy('bay_code')
                ->get(),
        ];
    }

    public function getShipmentWithRelations(Shipment $shipment): Shipment
    {
        return $shipment->load(self::SHIPMENT_RELATIONS);
    }
}
