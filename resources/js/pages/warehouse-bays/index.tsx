
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArchiveBoxIcon,
    ArrowLeftIcon,
    ArrowUpRightIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    PlusIcon,
    TrashIcon,
    PencilSquareIcon,
    EyeIcon,
    TruckIcon,
} from '@heroicons/react/24/outline';

type WarehouseBay = {
    id: number;
    bay_code: string;
    max_weight_kg: string;
    max_volume_cbm: string;
    occupied_shipments_count: number;
};

type PaginatedBays = {
    data: WarehouseBay[];
    links: {
        url: string | null;
        label: string;
        active: boolean;
    }[];
    current_page?: number;
    last_page?: number;
    total?: number;
};

type Props = {
    bays: PaginatedBays;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Warehouse Bays', href: '/warehouse-bays' },
];

export default function Index({ bays }: Props) {
    function deleteBay(bay: WarehouseBay) {
        const confirmed = window.confirm(
            `Delete warehouse bay "${bay.bay_code}"? This action cannot be undone.`,
        );

        if (confirmed) {
            router.delete(`/warehouse-bays/${bay.id}`, {
                preserveScroll: true,
            });
        }
    }

    const totalBays = bays.total ?? bays.data.length;
    const occupiedBays = bays.data.filter(
        (bay) => bay.occupied_shipments_count > 0,
    ).length;
    const availableBays = bays.data.length - occupiedBays;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Warehouse Bays" />

            <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#202923] dark:bg-[#171C19] dark:text-[#F3F5F0] sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl space-y-7">
                    <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <Link
                                href="/dashboard"
                                className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#64736A] transition hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:text-[#B7D8C4]"
                            >
                                <ArrowLeftIcon className="size-4" />
                                Back to Dashboard
                            </Link>

                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#718176] dark:text-[#A6B3AA]">
                                LWCRDS / WAREHOUSE MANAGEMENT
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Warehouse Bays
                            </h1>

                            <p className="mt-2 max-w-xl text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                                Manage storage locations, capacity limits, and
                                shipment occupancy.
                            </p>
                        </div>

                        <Link
                            href="/warehouse-bays/create"
                            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245640] sm:self-auto"
                        >
                            <PlusIcon className="size-5" />
                            Add Warehouse Bay
                        </Link>
                    </section>

                    {/* Summary Cards */}
                    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#718078] dark:text-[#A6B3AA]">
                                        Total Warehouse Bays
                                    </p>
                                    <p className="mt-3 text-4xl font-bold tracking-tight">
                                        {totalBays}
                                    </p>
                                </div>
                                <div className="rounded-xl bg-[#EAF1E9] p-3 text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                    <ArchiveBoxIcon className="size-6" />
                                </div>
                            </div>
                            <p className="mt-4 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                Registered warehouse storage locations
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#E5E8DF] bg-white p-5 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-6">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#718078] dark:text-[#A6B3AA]">
                                        Occupied Bays
                                    </p>
                                    <p className="mt-3 text-4xl font-bold tracking-tight">
                                        {occupiedBays}
                                    </p>
                                </div>
                                <div className="rounded-xl bg-[#F2F0E8] p-3 text-[#77734A] dark:bg-[#454431] dark:text-[#D6D1A0]">
                                    <TruckIcon className="size-6" />
                                </div>
                            </div>
                            <p className="mt-4 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                Bays with occupied shipments on this page
                            </p>
                        </div>

                        <div className="rounded-2xl bg-[#1B4332] p-5 text-white shadow-sm sm:col-span-2 sm:p-6 lg:col-span-1">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-sm font-medium text-[#D0DED3]">
                                        No Active Shipments
                                    </p>
                                    <p className="mt-3 text-4xl font-bold tracking-tight">
                                        {availableBays}
                                    </p>
                                </div>
                                <div className="rounded-xl bg-white/10 p-3 text-white">
                                    <ArrowUpRightIcon className="size-6" />
                                </div>
                            </div>
                            <p className="mt-4 text-xs text-[#D0DED3]">
                                Bays without occupied shipments on this page
                            </p>
                        </div>
                    </section>

                    {/* Records Table */}
                    <section className="overflow-hidden rounded-2xl border border-[#E5E8DF] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                        <div className="flex flex-col gap-3 border-b border-[#E9ECE5] px-5 py-5 dark:border-[#354139] sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <div>
                                <h2 className="text-lg font-bold">
                                    Warehouse Bay Records
                                </h2>
                                <p className="mt-1 text-sm text-[#849087] dark:text-[#A6B3AA]">
                                    Review storage capacity and shipment occupancy.
                                </p>
                            </div>

                            <span className="w-fit rounded-full bg-[#EAF1E9] px-3 py-1 text-xs font-semibold text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                {totalBays} Total Records
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left text-sm">
                                <thead className="bg-[#F5F6F1] text-xs uppercase tracking-wider text-[#718078] dark:bg-[#29342D] dark:text-[#B5C0B7]">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Bay Code</th>
                                        <th className="px-6 py-4 text-right font-semibold">Max Weight (kg)</th>
                                        <th className="px-6 py-4 text-right font-semibold">Max Volume (CBM)</th>
                                        <th className="px-6 py-4 text-center font-semibold">Active Shipments</th>
                                        <th className="px-6 py-4 text-right font-semibold">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#EDF0E9] dark:divide-[#354139]">
                                    {bays.data.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-16 text-center">
                                                <ArchiveBoxIcon className="mx-auto size-10 text-[#A0AA9F] dark:text-[#718078]" />
                                                <p className="mt-3 font-semibold">No warehouse bays found</p>
                                                <p className="mt-1 text-sm text-[#849087] dark:text-[#A6B3AA]">
                                                    Add your first warehouse bay to get started.
                                                </p>
                                                <Link
                                                    href="/warehouse-bays/create"
                                                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1B4332] hover:underline dark:text-[#B7D8C4]"
                                                >
                                                    <PlusIcon className="size-4" />
                                                    Add Warehouse Bay
                                                </Link>
                                            </td>
                                        </tr>
                                    ) : (
                                        bays.data.map((bay) => (
                                            <tr
                                                key={bay.id}
                                                className="transition hover:bg-[#F8F9F5] dark:hover:bg-[#29342D]"
                                            >
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF1E9] text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                                            <ArchiveBoxIcon className="size-5" />
                                                        </div>
                                                        <span className="font-semibold text-[#26372C] dark:text-[#F3F5F0]">
                                                            {bay.bay_code}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-5 text-right font-medium text-[#526157] dark:text-[#D0D9D1]">
                                                    {Number(bay.max_weight_kg).toLocaleString('en-PH', {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    })}
                                                </td>

                                                <td className="px-6 py-5 text-right font-medium text-[#526157] dark:text-[#D0D9D1]">
                                                    {Number(bay.max_volume_cbm).toLocaleString('en-PH', {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2,
                                                    })}
                                                </td>

                                                <td className="px-6 py-5 text-center">
                                                    <span className={`inline-flex min-w-10 items-center justify-center rounded-lg px-3 py-1.5 font-semibold ${
                                                        bay.occupied_shipments_count > 0
                                                            ? 'bg-[#F2F0E8] text-[#77734A] dark:bg-[#454431] dark:text-[#D6D1A0]'
                                                            : 'bg-[#EEF3EF] text-[#315B42] dark:bg-[#30483A] dark:text-[#C1D9C6]'
                                                    }`}>
                                                        {bay.occupied_shipments_count}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={`/warehouse-bays/${bay.id}`}
                                                            title="View Bay"
                                                            aria-label={`View ${bay.bay_code}`}
                                                            className="rounded-lg p-2 text-[#64736A] transition hover:bg-[#EAF1E9] hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:bg-[#30483A] dark:hover:text-[#C1D9C6]"
                                                        >
                                                            <EyeIcon className="size-4" />
                                                        </Link>

                                                        <Link
                                                            href={`/warehouse-bays/${bay.id}/edit`}
                                                            title="Edit Bay"
                                                            aria-label={`Edit ${bay.bay_code}`}
                                                            className="rounded-lg p-2 text-[#64736A] transition hover:bg-[#EAF1E9] hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:bg-[#30483A] dark:hover:text-[#C1D9C6]"
                                                        >
                                                            <PencilSquareIcon className="size-4" />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => deleteBay(bay)}
                                                            title="Delete Bay"
                                                            aria-label={`Delete ${bay.bay_code}`}
                                                            className="rounded-lg p-2 text-[#A65B50] transition hover:bg-[#F9EAE7] hover:text-red-700 dark:text-[#E5A49A] dark:hover:bg-[#49312F]"
                                                        >
                                                            <TrashIcon className="size-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col gap-4 border-t border-[#E9ECE5] px-5 py-4 dark:border-[#354139] sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <p className="text-sm text-[#849087] dark:text-[#A6B3AA]">
                                Showing {bays.data.length} records
                            </p>

                            <div className="flex flex-wrap items-center gap-2">
                                {bays.links.map((link, index) => (
                                    <Link
                                        key={`${index}-${link.label}`}
                                        href={link.url ?? '#'}
                                        preserveScroll
                                        aria-disabled={!link.url}
                                        className={`inline-flex items-center justify-center rounded-lg border px-3 py-2 text-sm font-medium transition ${
                                            link.active
                                                ? 'border-[#1B4332] bg-[#1B4332] text-white'
                                                : 'border-[#E1E6DE] bg-white text-[#526157] hover:bg-[#F2F5EF] dark:border-[#455349] dark:bg-[#202923] dark:text-[#D0D9D1] dark:hover:bg-[#304037]'
                                        } ${
                                            !link.url
                                                ? 'pointer-events-none opacity-40'
                                                : ''
                                        }`}
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>

                    <p className="pb-4 text-center text-xs text-[#98A198] dark:text-[#849087]">
                        Logistics Warehouse Cargo Receiving & Dispatch System
                    </p>
                </div>
            </main>
        </AppLayout>
    );
}
