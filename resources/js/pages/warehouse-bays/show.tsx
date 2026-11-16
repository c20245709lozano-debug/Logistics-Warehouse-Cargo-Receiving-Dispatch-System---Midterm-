
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArchiveBoxIcon,
    ArrowLeftIcon,
    PencilSquareIcon,
    ScaleIcon,
    CubeIcon,
} from '@heroicons/react/24/outline';

type Bay = {
    id: number;
    bay_code: string;
    max_weight_kg: string | number;
    max_volume_cbm: string | number;
};

type Props = {
    bay: Bay;
};

export default function Show({ bay }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Warehouse Bays', href: '/warehouse-bays' },
        { title: bay.bay_code, href: `/warehouse-bays/${bay.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Warehouse Bay: ${bay.bay_code}`} />

            <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#202923] dark:bg-[#171C19] dark:text-[#F3F5F0] sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl space-y-7">
                    <section>
                        <Link
                            href="/warehouse-bays"
                            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#64736A] transition hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:text-[#B7D8C4]"
                        >
                            <ArrowLeftIcon className="size-4" />
                            Back to Warehouse Bays
                        </Link>

                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#718176] dark:text-[#A6B3AA]">
                            LWCRDS / WAREHOUSE MANAGEMENT / DETAILS
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Warehouse Bay Details
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                            View the storage location and its registered capacity.
                        </p>
                    </section>

                    <section className="overflow-hidden rounded-2xl border border-[#E5E8DF] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                        <div className="bg-[#1B4332] px-6 py-8 text-white sm:px-8">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <ArchiveBoxIcon className="size-9" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7D0BD]">
                                            Registered Warehouse Bay
                                        </p>
                                        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                                            {bay.bay_code}
                                        </h2>
                                    </div>
                                </div>

                                <span className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#E1EDE3]">
                                    Bay #{bay.id}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="mb-6">
                                <h3 className="text-lg font-bold">
                                    Storage Capacity Overview
                                </h3>
                                <p className="mt-1 text-sm text-[#849087] dark:text-[#A6B3AA]">
                                    Registered maximum limits for this warehouse bay.
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-[#E5E8DF] bg-[#FAFBF8] p-5 dark:border-[#455349] dark:bg-[#29342D]">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#849087] dark:text-[#A6B3AA]">
                                            Maximum Weight
                                        </p>
                                        <ScaleIcon className="size-5 text-[#1B4332] dark:text-[#C1D9C6]" />
                                    </div>
                                    <p className="mt-4 text-3xl font-bold tracking-tight">
                                        {Number(bay.max_weight_kg).toLocaleString('en-PH', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </p>
                                    <p className="mt-1 text-sm text-[#849087] dark:text-[#A6B3AA]">
                                        Kilograms (kg)
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#E5E8DF] bg-[#FAFBF8] p-5 dark:border-[#455349] dark:bg-[#29342D]">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#849087] dark:text-[#A6B3AA]">
                                            Maximum Volume
                                        </p>
                                        <CubeIcon className="size-5 text-[#77734A] dark:text-[#D6D1A0]" />
                                    </div>
                                    <p className="mt-4 text-3xl font-bold tracking-tight">
                                        {Number(bay.max_volume_cbm).toLocaleString('en-PH', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </p>
                                    <p className="mt-1 text-sm text-[#849087] dark:text-[#A6B3AA]">
                                        Cubic Meters (CBM)
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E9ECE5] pt-6 dark:border-[#354139] sm:flex-row sm:justify-end">
                                <Link
                                    href="/warehouse-bays"
                                    className="rounded-xl border border-[#DDE4DC] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#F2F5EF] dark:border-[#455349] dark:hover:bg-[#304037]"
                                >
                                    Back to List
                                </Link>

                                <Link
                                    href={`/warehouse-bays/${bay.id}/edit`}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245640]"
                                >
                                    <PencilSquareIcon className="size-4" />
                                    Edit Warehouse Bay
                                </Link>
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
