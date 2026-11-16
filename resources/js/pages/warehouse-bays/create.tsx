
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArchiveBoxIcon,
    ArrowLeftIcon,
    PlusIcon,
    ScaleIcon,
    CubeIcon,
} from '@heroicons/react/24/outline';

type WarehouseBayForm = {
    bay_code: string;
    max_weight_kg: string;
    max_volume_cbm: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Warehouse Bays', href: '/warehouse-bays' },
    { title: 'Add Warehouse Bay', href: '/warehouse-bays/create' },
];

export default function Create() {
    const { data, setData, post, processing, errors } =
        useForm<WarehouseBayForm>({
            bay_code: '',
            max_weight_kg: '',
            max_volume_cbm: '',
        });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post('/warehouse-bays');
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Warehouse Bay" />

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
                            LWCRDS / WAREHOUSE MANAGEMENT
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Add Warehouse Bay
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                            Register a storage location and define its maximum
                            weight and volume capacity.
                        </p>
                    </section>

                    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
                        <section className="rounded-2xl border border-[#E5E8DF] bg-white p-6 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-8">
                            <div className="mb-7 flex items-center gap-3 border-b border-[#E9ECE5] pb-5 dark:border-[#354139]">
                                <div className="rounded-xl bg-[#EAF1E9] p-3 text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                    <ArchiveBoxIcon className="size-6" />
                                </div>
                                <div>
                                    <h2 className="font-bold">Warehouse Bay Information</h2>
                                    <p className="mt-1 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Complete all required storage details.
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <label htmlFor="bay_code" className="mb-2 block text-sm font-semibold">
                                        Bay Code <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        id="bay_code"
                                        type="text"
                                        value={data.bay_code}
                                        onChange={(event) => setData('bay_code', event.target.value)}
                                        placeholder="Example: BAY-001"
                                        required
                                        maxLength={50}
                                        className="w-full rounded-xl border border-[#DDE4DC] bg-[#FAFBF8] px-4 py-3 text-sm outline-none transition placeholder:text-[#A0AAA1] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#455349] dark:bg-[#29342D] dark:text-white dark:placeholder:text-[#849087] dark:focus:border-[#8DB59A]"
                                    />
                                    {errors.bay_code && (
                                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                            {errors.bay_code}
                                        </p>
                                    )}
                                    <p className="mt-2 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Bay codes are automatically converted to uppercase when saved.
                                    </p>
                                </div>

                                <div>
                                    <label htmlFor="max_weight_kg" className="mb-2 block text-sm font-semibold">
                                        Maximum Weight (kg) <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <ScaleIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#849087]" />
                                        <input
                                            id="max_weight_kg"
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={data.max_weight_kg}
                                            onChange={(event) => setData('max_weight_kg', event.target.value)}
                                            placeholder="Example: 5000.00"
                                            required
                                            className="w-full rounded-xl border border-[#DDE4DC] bg-[#FAFBF8] py-3 pl-12 pr-4 text-sm outline-none transition placeholder:text-[#A0AAA1] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#455349] dark:bg-[#29342D] dark:text-white dark:placeholder:text-[#849087] dark:focus:border-[#8DB59A]"
                                        />
                                    </div>
                                    {errors.max_weight_kg && (
                                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                            {errors.max_weight_kg}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="max_volume_cbm" className="mb-2 block text-sm font-semibold">
                                        Maximum Volume (CBM) <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <CubeIcon className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#849087]" />
                                        <input
                                            id="max_volume_cbm"
                                            type="number"
                                            min="0.01"
                                            step="0.01"
                                            value={data.max_volume_cbm}
                                            onChange={(event) => setData('max_volume_cbm', event.target.value)}
                                            placeholder="Example: 250.00"
                                            required
                                            className="w-full rounded-xl border border-[#DDE4DC] bg-[#FAFBF8] py-3 pl-12 pr-4 text-sm outline-none transition placeholder:text-[#A0AAA1] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#455349] dark:bg-[#29342D] dark:text-white dark:placeholder:text-[#849087] dark:focus:border-[#8DB59A]"
                                        />
                                    </div>
                                    {errors.max_volume_cbm && (
                                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                            {errors.max_volume_cbm}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-col-reverse gap-3 border-t border-[#E9ECE5] pt-6 dark:border-[#354139] sm:flex-row sm:justify-end">
                                    <Link
                                        href="/warehouse-bays"
                                        className="rounded-xl border border-[#DDE4DC] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#F2F5EF] dark:border-[#455349] dark:hover:bg-[#304037]"
                                    >
                                        Cancel
                                    </Link>
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245640] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <PlusIcon className="size-4" />
                                        {processing ? 'Saving...' : 'Save Warehouse Bay'}
                                    </button>
                                </div>
                            </form>
                        </section>

                        <aside className="h-fit rounded-2xl bg-[#1B4332] p-6 text-white shadow-sm">
                            <div className="mb-5 inline-flex rounded-xl bg-white/10 p-3">
                                <ArchiveBoxIcon className="size-7" />
                            </div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7D0BD]">
                                Storage Management
                            </p>
                            <h3 className="mt-3 text-xl font-bold">
                                Define your storage capacity.
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-[#D0DED3]">
                                Each warehouse bay has a code and maximum
                                weight and volume limits for storing cargo.
                            </p>

                            <div className="mt-6 space-y-4 border-t border-white/15 pt-5">
                                <div className="flex items-center gap-3">
                                    <ScaleIcon className="size-5 text-[#C1D9C6]" />
                                    <div>
                                        <p className="text-sm font-semibold">Weight</p>
                                        <p className="text-xs text-[#D0DED3]">Measured in kilograms (kg)</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <CubeIcon className="size-5 text-[#C1D9C6]" />
                                    <div>
                                        <p className="text-sm font-semibold">Volume</p>
                                        <p className="text-xs text-[#D0DED3]">Measured in cubic meters (CBM)</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
