
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    ArchiveBoxIcon,
    ArrowRightIcon,
    CurrencyDollarIcon,
    EyeIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
    TruckIcon,
    XMarkIcon,
} from '@heroicons/react/24/outline';

type Company = {
    id: number;
    company_name: string;
};

type CargoCategory = {
    id: number;
    category_name: string;
};

type WarehouseBay = {
    id: number;
    bay_code: string;
};

type BillingStatement = {
    storage_fee: string | number;
    shipping_fee: string | number;
    total_cost: string | number;
};

type Shipment = {
    id: number;
    sender?: Company | null;
    receiver?: Company | null;
    cargo_category?: CargoCategory | null;
    cargoCategory?: CargoCategory | null;
    warehouse_bay?: WarehouseBay | null;
    warehouseBay?: WarehouseBay | null;
    weight_kg: string | number;
    volume_cbm: string | number;
    arrival_date: string;
    dispatch_date: string | null;
    billing_statement?: BillingStatement | null;
    billingStatement?: BillingStatement | null;
};

type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedShipments = {
    data: Shipment[];
    current_page: number;
    last_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};

type Filters = {
    search: string;
    status: string;
    arrival_date: string;
};

type Props = {
    shipments: PaginatedShipments;
    filters: Filters;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Shipments', href: '/shipments' },
];

export default function ShipmentsIndex({ shipments, filters }: Props) {
    const money = (value: string | number | undefined) =>
        Number(value ?? 0).toLocaleString('en-PH', {
            style: 'currency',
            currency: 'PHP',
        });

    const formatDate = (value: string | null | undefined) => {
        if (!value) return 'Not dispatched';

        const datePart = value.slice(0, 10);
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);

        if (!match) return value;

        const [, year, month, day] = match;

        const date = new Date(
            Number(year),
            Number(month) - 1,
            Number(day),
        );

        return date.toLocaleDateString('en-PH', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const deleteShipment = (shipmentId: number) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete shipment #${shipmentId}? This action cannot be undone.`,
        );

        if (!confirmed) return;

        router.delete(`/shipments/${shipmentId}`, {
            preserveScroll: true,
        });
    };

    const storedCount = shipments.data.filter(
        (shipment) => !shipment.dispatch_date,
    ).length;

    const dispatchedCount = shipments.data.filter(
        (shipment) => shipment.dispatch_date,
    ).length;

    const cardClass =
        'min-w-0 rounded-2xl border border-[#E5E7DF] bg-white p-4 shadow-sm dark:border-[#303A33] dark:bg-[#202923]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Shipment Management" />

            <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F7F7F2] p-3 text-[#202923] dark:bg-[#171C19] dark:text-[#F2F4EF] sm:p-5 lg:p-6">
                <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-6">

                    {/* Header */}
                    <header className="relative min-w-0 overflow-hidden rounded-[28px] bg-[#1B4332] p-6 text-white shadow-sm sm:p-8">
                        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[30px] border-white/5" />
                        <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-white/5" />
                        <div className="relative flex min-w-0 flex-wrap items-start justify-between gap-4">

                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                    Logistics operations
                                </p>

                                <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                                    Shipment Management
                                </h1>

                                <p className="mt-2 max-w-xl text-sm leading-6 text-[#D5E2D8]">
                                    Monitor cargo receiving, warehouse storage,
                                    and shipment dispatch records.
                                </p>
                            </div>

                            <Link
                                href="/shipments/create"
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F7F7F2] px-5 py-3 text-sm font-bold text-[#1B4332] transition hover:bg-white"
                            >
                                <PlusIcon className="h-5 w-5" />
                                Create Shipment
                            </Link>
                        </div>
                    </header>

                    {/* Summary Cards */}
                    <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className={cardClass}>
                            <div className="flex items-center justify-between gap-2">
                                <div className="rounded-xl bg-[#EDF3EE] p-3 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <ArchiveBoxIcon className="h-6 w-6" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    All records
                                </span>
                            </div>

                            <p className="mt-5 text-3xl font-bold tabular-nums">
                                {shipments.total}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Total shipments
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between gap-2">
                                <div className="rounded-xl bg-[#F5F0DF] p-3 text-[#92732D] dark:bg-[#393421] dark:text-[#E4CF8B]">
                                    <TruckIcon className="h-6 w-6" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Current page
                                </span>
                            </div>

                            <p className="mt-5 text-3xl font-bold tabular-nums">
                                {storedCount}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Currently stored
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between gap-2">
                                <div className="rounded-xl bg-[#EAF2EB] p-3 text-[#39734D] dark:bg-[#293B2D] dark:text-[#A9D4B4]">
                                    <ArrowRightIcon className="h-6 w-6" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Current page
                                </span>
                            </div>

                            <p className="mt-5 text-3xl font-bold tabular-nums">
                                {dispatchedCount}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Dispatched shipments
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between gap-2">
                                <div className="rounded-xl bg-[#F1ECE7] p-3 text-[#936B4D] dark:bg-[#3A3029] dark:text-[#D7B89D]">
                                    <CurrencyDollarIcon className="h-6 w-6" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Current page
                                </span>
                            </div>

                            <p className="mt-5 break-words text-xl font-bold tabular-nums">
                                {money(
                                    shipments.data.reduce((total, shipment) => {
                                        const billing =
                                            shipment.billingStatement ??
                                            shipment.billing_statement;

                                        return (
                                            total +
                                            Number(billing?.total_cost ?? 0)
                                        );
                                    }, 0),
                                )}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Combined shipment costs
                            </p>
                        </div>
                    </section>

                    {/* Search and Filters */}
                    <section className="min-w-0 rounded-[24px] border border-[#E5E7DF] bg-white p-5 shadow-sm dark:border-[#303A33] dark:bg-[#202923] sm:p-6">
                        <div className="mb-5 flex min-w-0 items-center gap-3">
                            <div className="shrink-0 rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                <MagnifyingGlassIcon className="h-5 w-5" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="font-bold">
                                    Find Shipment Records
                                </h2>

                                <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    Search and narrow down your shipment list.
                                </p>
                            </div>
                        </div>

                        <form
                            method="GET"
                            action="/shipments"
                            className="grid min-w-0 grid-cols-1 items-end gap-3 sm:grid-cols-2"
                        >
                            <div className="min-w-0">
                                <label
                                    htmlFor="search"
                                    className="mb-2 block text-sm font-semibold text-[#37433A] dark:text-[#DCE5DD]"
                                >
                                    Search
                                </label>

                                <input
                                    id="search"
                                    type="search"
                                    name="search"
                                    defaultValue={filters.search}
                                    placeholder="ID, sender, receiver, category..."
                                    className="w-full min-w-0 rounded-xl border border-[#DDE3DC] bg-[#FAFBF8] px-3 py-2.5 text-sm text-[#202923] outline-none transition placeholder:text-[#9AA39A] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF]"
                                />
                            </div>

                            <div className="min-w-0">
                                <label
                                    htmlFor="status"
                                    className="mb-2 block text-sm font-semibold text-[#37433A] dark:text-[#DCE5DD]"
                                >
                                    Shipment Status
                                </label>

                                <select
                                    id="status"
                                    name="status"
                                    defaultValue={filters.status}
                                    className="w-full min-w-0 rounded-xl border border-[#DDE3DC] bg-[#FAFBF8] px-3 py-2.5 text-sm text-[#202923] outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF]"
                                >
                                    <option value="all">All Shipments</option>
                                    <option value="stored">Currently Stored</option>
                                    <option value="dispatched">Dispatched</option>
                                </select>
                            </div>

                            <div className="min-w-0">
                                <label
                                    htmlFor="arrival_date"
                                    className="mb-2 block text-sm font-semibold text-[#37433A] dark:text-[#DCE5DD]"
                                >
                                    Arrival Date
                                </label>

                                <input
                                    id="arrival_date"
                                    type="date"
                                    name="arrival_date"
                                    defaultValue={filters.arrival_date}
                                    className="w-full min-w-0 rounded-xl border border-[#DDE3DC] bg-[#FAFBF8] px-3 py-2.5 text-sm text-[#202923] outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF]"
                                />
                            </div>

                            <div className="flex min-w-0 flex-wrap gap-2">
                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#24563F]"
                                >
                                    <MagnifyingGlassIcon className="h-4 w-4" />
                                    Search
                                </button>

                                <Link
                                    href="/shipments"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DDE3DC] px-4 py-2.5 text-sm font-semibold text-[#536057] transition hover:bg-[#F3F5F0] dark:border-[#3B473F] dark:text-[#C6D0C7] dark:hover:bg-[#29342C]"
                                >
                                    <XMarkIcon className="h-4 w-4" />
                                    Clear
                                </Link>
                            </div>
                        </form>
                    </section>

                    {/* Shipment Records */}
                    <section className="min-w-0 overflow-hidden rounded-[24px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="flex min-w-0 flex-col gap-2 border-b border-[#E9EDE7] px-5 py-5 dark:border-[#354139] sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div className="min-w-0">
                                <h2 className="font-bold">
                                    Shipment Records
                                </h2>

                                <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    Showing {shipments.from ?? 0}–{shipments.to ?? 0} of{' '}
                                    {shipments.total} shipments
                                </p>
                            </div>

                            <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-[#EDF3EE] px-3 py-1.5 text-xs font-semibold text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                Page {shipments.current_page} of {shipments.last_page}
                            </span>
                        </div>

                        {/* Table scrolls inside this container */}
                        <div className="w-full min-w-0 overflow-x-auto overscroll-x-contain">
                           <table className="w-full min-w-0 table-fixed text-left text-xs">
                                <thead className="bg-[#F1F4EF] text-xs uppercase tracking-wider text-[#58665B] dark:bg-[#29342C] dark:text-[#C6D0C7]">
                                    <tr>
                                        <th className="whitespace-nowrap px-4 py-4">ID</th>
                                        <th className="px-4 py-4">Sender</th>
                                        <th className="px-4 py-4">Receiver</th>
                                        <th className="px-4 py-4">Category</th>
                                        <th className="px-4 py-4">Bay</th>
                                        <th className="px-4 py-4">Weight (kg)</th>
                                        <th className="px-4 py-4">Volume (CBM)</th>
                                        <th className="px-4 py-4">Arrival Date</th>
                                        <th className="px-4 py-4">Dispatch Date</th>
                                        <th className="px-4 py-4">Total Cost</th>
                                        <th className="px-4 py-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#E9EDE7] dark:divide-[#354139]">
                                    {shipments.data.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={11}
                                                className="px-6 py-16 text-center"
                                            >
                                                <ArchiveBoxIcon className="mx-auto h-10 w-10 text-[#AAB4AC]" />

                                                <p className="mt-3 font-semibold text-[#37433A] dark:text-[#DCE5DD]">
                                                    No shipment records found
                                                </p>

                                                <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Try changing your search criteria or clearing the filters.
                                                </p>
                                            </td>
                                        </tr>
                                    ) : (
                                        shipments.data.map((shipment) => {
                                            const category =
                                                shipment.cargoCategory ??
                                                shipment.cargo_category;

                                            const bay =
                                                shipment.warehouseBay ??
                                                shipment.warehouse_bay;

                                            const billing =
                                                shipment.billingStatement ??
                                                shipment.billing_statement;

                                            return (
                                                <tr
                                                    key={shipment.id}
                                                    className="transition-colors hover:bg-[#F8F9F5] dark:hover:bg-[#263129]"
                                                >
                                                    <td className="whitespace-nowrap px-4 py-4 font-bold text-[#1B4332] dark:text-[#C6D9CC]">
                                                        #{shipment.id}
                                                    </td>

                                                    <td className="max-w-48 px-4 py-4 font-medium">
                                                        {shipment.sender?.company_name ?? '—'}
                                                    </td>

                                                    <td className="max-w-48 px-4 py-4">
                                                        {shipment.receiver?.company_name ?? '—'}
                                                    </td>

                                                    <td className="max-w-48 px-4 py-4">
                                                        {category?.category_name ?? '—'}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4">
                                                        {bay?.bay_code ?? '—'}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4 tabular-nums">
                                                        {Number(shipment.weight_kg).toLocaleString()}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4 tabular-nums">
                                                        {Number(shipment.volume_cbm).toLocaleString()}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4">
                                                        {formatDate(shipment.arrival_date)}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4">
                                                        {formatDate(shipment.dispatch_date)}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4 font-semibold tabular-nums">
                                                        {money(billing?.total_cost)}
                                                    </td>

                                                    <td className="whitespace-nowrap px-4 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <Link
                                                                href={`/shipments/${shipment.id}`}
                                                                title="View shipment"
                                                                className="rounded-lg p-2 text-[#1B4332] transition hover:bg-[#EDF3EE] dark:text-[#C6D9CC] dark:hover:bg-[#2C3B31]"
                                                            >
                                                                <EyeIcon className="h-4 w-4" />
                                                            </Link>

                                                            <Link
                                                                href={`/shipments/${shipment.id}/edit`}
                                                                title="Edit shipment"
                                                                className="rounded-lg p-2 text-[#39734D] transition hover:bg-[#EAF2EB] dark:text-[#A9D4B4] dark:hover:bg-[#293B2D]"
                                                            >
                                                                <PencilSquareIcon className="h-4 w-4" />
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                onClick={() => deleteShipment(shipment.id)}
                                                                title="Delete shipment"
                                                                className="rounded-lg p-2 text-[#A34D45] transition hover:bg-[#F8EDEA] dark:text-[#E6A49C] dark:hover:bg-[#3B2927]"
                                                            >
                                                                <TrashIcon className="h-4 w-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {shipments.last_page > 1 && (
                            <nav
                                aria-label="Shipment pagination"
                                className="flex min-w-0 flex-wrap gap-2 border-t border-[#E9EDE7] px-5 py-4 dark:border-[#354139] sm:px-6"
                            >
                                {shipments.links.map((link, index) => (
                                    <Link
                                        key={`${index}-${link.label}`}
                                        href={link.url ?? '/shipments'}
                                        preserveScroll
                                        preserveState
                                        only={['shipments', 'filters']}
                                        className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${link.active
                                                ? 'border-[#1B4332] bg-[#1B4332] text-white'
                                                : 'border-[#DDE3DC] bg-white text-[#536057] hover:bg-[#F1F4EF] dark:border-[#3B473F] dark:bg-[#202923] dark:text-[#C6D0C7] dark:hover:bg-[#29342C]'
                                            } ${!link.url
                                                ? 'pointer-events-none opacity-40'
                                                : ''
                                            }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ))}
                            </nav>
                        )}
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}
