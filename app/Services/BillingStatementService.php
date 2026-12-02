<?php

namespace App\Services;

use App\Models\BillingStatement;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class BillingStatementService
{
    private const SHIPMENT_RELATIONS = [
        'shipment:id,sender_company_id,receiver_company_id,cargo_category_id,warehouse_bay_id',
        'shipment.sender:id,company_name',
        'shipment.receiver:id,company_name',
        'shipment.cargoCategory:id,category_name,daily_storage_rate',
        'shipment.warehouseBay:id,bay_code',
    ];

    public function getPaginatedStatements(): LengthAwarePaginator
    {
        return BillingStatement::query()
            ->with(self::SHIPMENT_RELATIONS)
            ->latest()
            ->paginate(10);
    }

    public function getStatementWithShipment(
        BillingStatement $billingStatement
    ): BillingStatement {
        return $billingStatement->load(self::SHIPMENT_RELATIONS);
    }
}
