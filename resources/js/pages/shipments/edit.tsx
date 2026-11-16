
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    ArchiveBoxIcon,
    ArrowLeftIcon,
    BuildingOffice2Icon,
    CalendarDaysIcon,
    CubeIcon,
    CurrencyDollarIcon,
    PencilSquareIcon,
    ScaleIcon,
    TruckIcon,
} from '@heroicons/react/24/outline';

type Company = {
    id: number;
    company_name: string;
};

type Category = {
    id: number;
    category_name: string;
    daily_storage_rate: string | number;
};

type Bay = {
    id: number;
    bay_code: string;
    max_weight_kg: string | number;
    max_volume_cbm: string | number;
};

type Shipment = {
    id: number;
    sender_company_id: number;
    receiver_company_id: number;
    cargo_category_id: number;
    warehouse_bay_id: number;
    weight_kg: string | number;
    volume_cbm: string | number;
    arrival_date: string;
    dispatch_date: string | null;
    billing_statement?: {
        shipping_fee: string | number;
    } | null;
};

type Props = {
    shipment: Shipment;
    companies: Company[];
    categories: Category[];
    bays: Bay[];
};

type ShipmentForm = {
    sender_company_id: string;
    receiver_company_id: string;
    cargo_category_id: string;
    warehouse_bay_id: string;
    weight_kg: string;
    volume_cbm: string;
    arrival_date: string;
    dispatch_date: string;
    shipping_fee: string;
};

export default function EditShipment({
    shipment,
    companies,
    categories,
    bays,
}: Props) {
    const { data, setData, put, processing, errors } =
        useForm<ShipmentForm>({
            sender_company_id: String(shipment.sender_company_id),
            receiver_company_id: String(shipment.receiver_company_id),
            cargo_category_id: String(shipment.cargo_category_id),
            warehouse_bay_id: String(shipment.warehouse_bay_id),
            weight_kg: String(shipment.weight_kg),
            volume_cbm: String(shipment.volume_cbm),
            arrival_date: shipment.arrival_date?.slice(0, 10) ?? '',
            dispatch_date: shipment.dispatch_date?.slice(0, 10) ?? '',
            shipping_fee: String(
                shipment.billing_statement?.shipping_fee ?? 0,
            ),
        });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        put(`/shipments/${shipment.id}`);
    }

    const fieldClass =
        'mt-1 w-full rounded-xl border border-[#DDE3DC] bg-[#FAFBF8] px-3 py-2.5 text-sm text-[#202923] outline-none transition placeholder:text-[#9AA39A] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF] dark:placeholder:text-[#7E8A80]';

    const labelClass =
        'block text-sm font-semibold text-[#37433A] dark:text-[#DCE5DD]';

    function errorMessage(field: keyof ShipmentForm) {
        const message = errors[field];

        return message ? (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {message}
            </p>
        ) : null;
    }

    const sectionClass =
        'rounded-[24px] border border-[#E5E7DF] bg-white p-5 shadow-sm dark:border-[#303A33] dark:bg-[#202923] sm:p-6';

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Shipments', href: '/shipments' },
        {
            title: `Edit Shipment #${shipment.id}`,
            href: `/shipments/${shipment.id}/edit`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Shipment #${shipment.id}`} />

            <main className="min-h-screen bg-[#F7F7F2] p-4 text-[#202923] dark:bg-[#171C19] dark:text-[#F2F4EF] sm:p-6 lg:p-8">
                <div className="mx-auto max-w-5xl space-y-6">

                    <Link
                        href="/shipments"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] transition hover:text-[#39734D] dark:text-[#C6D9CC] dark:hover:text-white"
                    >
                        <ArrowLeftIcon className="h-4 w-4" />
                        Back to Shipments
                    </Link>

                    <header className="relative overflow-hidden rounded-[28px] bg-[#1B4332] p-6 text-white sm:p-8">
                        <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full border-[25px] border-white/5" />

                        <div className="relative flex items-start gap-4">
                            <div className="rounded-2xl bg-white/10 p-3">
                                <PencilSquareIcon className="h-7 w-7" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                    Shipment records
                                </p>
                                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                    Edit Shipment #{shipment.id}
                                </h1>
                                <p className="mt-2 max-w-xl text-sm leading-6 text-[#D5E2D8]">
                                    Update the shipment information and keep
                                    the cargo record accurate.
                                </p>
                            </div>
                        </div>
                    </header>

                    <form onSubmit={submit} className="space-y-5">

                        {/* Company Information */}
                        <section className={sectionClass}>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <BuildingOffice2Icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-bold">Company Information</h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Review the sender and receiver details.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Sender Company
                                    </label>
                                    <select
                                        required
                                        className={fieldClass}
                                        value={data.sender_company_id}
                                        onChange={(e) =>
                                            setData('sender_company_id', e.target.value)
                                        }
                                    >
                                        <option value="">Select sender</option>
                                        {companies.map((company) => (
                                            <option key={company.id} value={company.id}>
                                                {company.company_name}
                                            </option>
                                        ))}
                                    </select>
                                    {errorMessage('sender_company_id')}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Receiver Company
                                    </label>
                                    <select
                                        required
                                        className={fieldClass}
                                        value={data.receiver_company_id}
                                        onChange={(e) =>
                                            setData('receiver_company_id', e.target.value)
                                        }
                                    >
                                        <option value="">Select receiver</option>
                                        {companies.map((company) => (
                                            <option key={company.id} value={company.id}>
                                                {company.company_name}
                                            </option>
                                        ))}
                                    </select>
                                    {errorMessage('receiver_company_id')}
                                </div>
                            </div>
                        </section>

                        {/* Cargo and Warehouse */}
                        <section className={sectionClass}>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <ArchiveBoxIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-bold">Cargo and Warehouse</h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Update the cargo category, bay, and measurements.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Cargo Category
                                    </label>
                                    <select
                                        required
                                        className={fieldClass}
                                        value={data.cargo_category_id}
                                        onChange={(e) =>
                                            setData('cargo_category_id', e.target.value)
                                        }
                                    >
                                        <option value="">Select category</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.category_name} — ₱
                                                {Number(category.daily_storage_rate).toFixed(2)}
                                                /day
                                            </option>
                                        ))}
                                    </select>
                                    {errorMessage('cargo_category_id')}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Warehouse Bay
                                    </label>
                                    <select
                                        required
                                        className={fieldClass}
                                        value={data.warehouse_bay_id}
                                        onChange={(e) =>
                                            setData('warehouse_bay_id', e.target.value)
                                        }
                                    >
                                        <option value="">Select bay</option>
                                        {bays.map((bay) => (
                                            <option key={bay.id} value={bay.id}>
                                                {bay.bay_code} — Max{' '}
                                                {Number(bay.max_weight_kg).toLocaleString()}{' '}
                                                kg /{' '}
                                                {Number(bay.max_volume_cbm).toLocaleString()}{' '}
                                                CBM
                                            </option>
                                        ))}
                                    </select>
                                    {errorMessage('warehouse_bay_id')}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Weight (kg)
                                    </label>
                                    <div className="relative">
                                        <ScaleIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#89958B]" />
                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            required
                                            className={`${fieldClass} pl-10`}
                                            value={data.weight_kg}
                                            onChange={(e) =>
                                                setData('weight_kg', e.target.value)
                                            }
                                        />
                                    </div>
                                    {errorMessage('weight_kg')}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Volume (CBM)
                                    </label>
                                    <div className="relative">
                                        <CubeIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#89958B]" />
                                        <input
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            required
                                            className={`${fieldClass} pl-10`}
                                            value={data.volume_cbm}
                                            onChange={(e) =>
                                                setData('volume_cbm', e.target.value)
                                            }
                                        />
                                    </div>
                                    {errorMessage('volume_cbm')}
                                </div>
                            </div>
                        </section>

                        {/* Receiving and Dispatch */}
                        <section className={sectionClass}>
                            <div className="mb-5 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <CalendarDaysIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-bold">Receiving and Dispatch</h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Update the arrival, dispatch, and shipping fee details.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className={labelClass}>
                                        Arrival Date
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        className={fieldClass}
                                        value={data.arrival_date}
                                        onChange={(e) =>
                                            setData('arrival_date', e.target.value)
                                        }
                                    />
                                    {errorMessage('arrival_date')}
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Dispatch Date (Optional)
                                    </label>
                                    <input
                                        type="date"
                                        min={data.arrival_date || undefined}
                                        className={fieldClass}
                                        value={data.dispatch_date}
                                        onChange={(e) =>
                                            setData('dispatch_date', e.target.value)
                                        }
                                    />
                                    {errorMessage('dispatch_date')}
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Shipping Fee (₱)
                                    </label>
                                    <div className="relative">
                                        <CurrencyDollarIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#89958B]" />
                                        <input
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            required
                                            className={`${fieldClass} pl-10`}
                                            value={data.shipping_fee}
                                            onChange={(e) =>
                                                setData('shipping_fee', e.target.value)
                                            }
                                        />
                                    </div>
                                    {errorMessage('shipping_fee')}
                                </div>
                            </div>
                        </section>

                        <div className="flex flex-col-reverse gap-3 border-t border-[#E5E7DF] pt-5 dark:border-[#303A33] sm:flex-row sm:justify-end">
                            <Link
                                href="/shipments"
                                className="inline-flex items-center justify-center rounded-xl border border-[#DDE3DC] px-6 py-3 text-sm font-semibold text-[#536057] transition hover:bg-[#F1F4EF] dark:border-[#3B473F] dark:text-[#C6D0C7] dark:hover:bg-[#29342C]"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#24563F] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <PencilSquareIcon className="h-4 w-4" />
                                {processing ? 'Updating Shipment...' : 'Update Shipment'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </AppLayout>
    );
}
