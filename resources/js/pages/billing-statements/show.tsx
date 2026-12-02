import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Company = {
    id: number;
    company_name: string;
};

type CargoCategory = {
    id: number;
    category_name: string;
    daily_storage_rate: number | string;
};

type WarehouseBay = {
    id: number;
    bay_code: string;
};

type Shipment = {
    id: number;
    sender: Company;
    receiver: Company;
    cargo_category: CargoCategory;
    warehouse_bay: WarehouseBay;
    weight_kg: number | string;
    volume_cbm: number | string;
    arrival_date: string;
    dispatch_date: string | null;
};

type BillingStatement = {
    id: number;
    shipment_id: number;
    storage_fee: number | string;
    shipping_fee: number | string;
    total_cost: number | string;
    shipment: Shipment;
};

type Props = {
    statement: BillingStatement;
};

function money(value: number | string) {
    return Number(value).toLocaleString('en-PH', {
        style: 'currency',
        currency: 'PHP',
    });
}

function formatDate(date: string | null) {
    if (!date) return 'Not yet dispatched';

    return new Date(date).toLocaleDateString('en-PH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    });
}
export default function BillingStatementShow({ statement }: Props) {
    const shipment = statement.shipment;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Billing Statements', href: '/billing-statements' },
        {
            title: `Statement #${statement.id}`,
            href: `/billing-statements/${statement.id}`,
        },
    ];

    const status = shipment.dispatch_date
        ? 'Dispatched'
        : 'In Warehouse';

    const detailClass =
        'rounded-xl border border-[#E6EAE3] bg-[#F7F7F2] p-4 dark:border-[#39443D] dark:bg-[#26332A]';

    const labelClass =
        'text-xs font-semibold uppercase tracking-wider text-[#778178] dark:text-[#AAB4AA]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Billing Statement #${statement.id}`} />

            <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#F7F7F2] px-4 py-6 text-[#171C19] dark:bg-[#171C19] dark:text-[#F7F7F2] sm:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-6xl">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6C806F] dark:text-[#A2B3A3]">
                                Financial Records
                            </p>
                            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                Billing Statement
                            </h1>
                            <p className="mt-2 text-sm text-[#69736B] dark:text-[#AAB4AA]">
                                Detailed charges and shipment information.
                            </p>
                        </div>

                        <Link
                            href="/billing-statements"
                            className="rounded-xl border border-[#D9DED7] px-4 py-2.5 text-sm font-semibold text-[#35483A] transition hover:bg-[#EAEDE6] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                        >
                            ← Back to Statements
                        </Link>
                    </div>

                    <div className="grid min-w-0 gap-5 lg:grid-cols-[1.35fr_0.65fr]">
                        <div className="min-w-0 space-y-5">
                            <section className="overflow-hidden rounded-2xl border border-[#E1E5DE] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                                <header className="flex flex-col gap-4 bg-[#1B4332] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5D7C7]">
                                            LWCRDS · Billing
                                        </p>
                                        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                                            Statement #{statement.id}
                                        </h2>
                                        <p className="mt-2 text-sm text-[#D6E2D6]">
                                            Shipment #{statement.shipment_id}
                                        </p>
                                    </div>

                                    <span
                                        className={`inline-flex w-fit rounded-full px-4 py-2 text-xs font-bold ${
                                            shipment.dispatch_date
                                                ? 'bg-[#DCEBDD] text-[#24563F]'
                                                : 'bg-[#F6E9C9] text-[#795B18]'
                                        }`}
                                    >
                                        {status}
                                    </span>
                                </header>

                                <div className="p-6 sm:p-8">
                                    <div className="mb-5">
                                        <h3 className="text-lg font-bold">
                                            Shipment Information
                                        </h3>
                                        <p className="mt-1 text-sm text-[#778178] dark:text-[#AAB4AA]">
                                            Details associated with this billing statement.
                                        </p>
                                    </div>

                                    <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                                        <div className={detailClass}>
                                            <p className={labelClass}>Sender</p>
                                            <p className="mt-2 break-words text-sm font-semibold">
                                                {shipment.sender?.company_name ?? 'N/A'}
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Receiver</p>
                                            <p className="mt-2 break-words text-sm font-semibold">
                                                {shipment.receiver?.company_name ?? 'N/A'}
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Cargo Category</p>
                                            <p className="mt-2 break-words text-sm font-semibold">
                                                {shipment.cargo_category?.category_name ?? 'N/A'}
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Warehouse Bay</p>
                                            <p className="mt-2 text-sm font-semibold">
                                                {shipment.warehouse_bay?.bay_code ?? 'N/A'}
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Weight</p>
                                            <p className="mt-2 text-sm font-semibold tabular-nums">
                                                {Number(shipment.weight_kg).toLocaleString()} kg
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Volume</p>
                                            <p className="mt-2 text-sm font-semibold tabular-nums">
                                                {Number(shipment.volume_cbm).toLocaleString()} CBM
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Arrival Date</p>
                                            <p className="mt-2 text-sm font-semibold">
                                                {formatDate(shipment.arrival_date)}
                                            </p>
                                        </div>

                                        <div className={detailClass}>
                                            <p className={labelClass}>Dispatch Date</p>
                                            <p className="mt-2 text-sm font-semibold">
                                                {formatDate(shipment.dispatch_date)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        <aside className="h-fit overflow-hidden rounded-2xl border border-[#E1E5DE] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                            <div className="border-b border-[#E8EBE5] p-6 dark:border-[#39443D]">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6C806F] dark:text-[#A2B3A3]">
                                    Payment Summary
                                </p>
                                <h3 className="mt-2 text-xl font-bold">
                                    Billing Breakdown
                                </h3>
                            </div>

                            <div className="space-y-5 p-6">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Storage Fee
                                        </p>
                                        <p className="mt-1 text-xs text-[#778178] dark:text-[#AAB4AA]">
                                            Warehouse storage charge
                                        </p>
                                    </div>
                                    <p className="text-sm font-bold tabular-nums">
                                        {money(statement.storage_fee)}
                                    </p>
                                </div>

                                <div className="border-t border-dashed border-[#D9DED7] pt-5 dark:border-[#39443D]">
                                    <div className="flex items-center justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold">
                                                Shipping Fee
                                            </p>
                                            <p className="mt-1 text-xs text-[#778178] dark:text-[#AAB4AA]">
                                                Shipment delivery charge
                                            </p>
                                        </div>
                                        <p className="text-sm font-bold tabular-nums">
                                            {money(statement.shipping_fee)}
                                        </p>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-[#1B4332] p-5 text-white">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#C5D7C7]">
                                        Total Cost
                                    </p>
                                    <p className="mt-2 break-words text-2xl font-bold tabular-nums sm:text-3xl">
                                        {money(statement.total_cost)}
                                    </p>
                                </div>

                                <p className="text-xs leading-5 text-[#778178] dark:text-[#AAB4AA]">
                                    This statement is automatically maintained by
                                    the shipment billing system. Billing amounts
                                    are displayed for reference.
                                </p>

                                <Link
                                    href="/billing-statements"
                                    className="block rounded-xl border border-[#D9DED7] px-4 py-3 text-center text-sm font-semibold text-[#35483A] transition hover:bg-[#F2F4EF] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                                >
                                    Return to Billing Statements
                                </Link>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}