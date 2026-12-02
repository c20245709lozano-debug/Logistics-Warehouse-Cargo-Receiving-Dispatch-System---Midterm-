
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    ArchiveBoxIcon,
    ArrowLeftIcon,
    CheckCircleIcon,
    ClockIcon,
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

type CargoCategory = {
    id: number;
    category_name: string;
};

type WarehouseBay = {
    id: number;
    bay_code: string;
};

type BillingStatement = {
    id: number;
    storage_fee: number | string;
    shipping_fee: number | string;
    total_cost: number | string;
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
    billing_statement: BillingStatement | null;
};

type Props = {
    shipment: Shipment;
};

type DispatchStatus = 'stored' | 'scheduled' | 'today' | 'dispatched';

function money(value: number | string | undefined): string {
    return Number(value ?? 0).toLocaleString('en-PH', {
        style: 'currency',
        currency: 'PHP',
    });
}

function getLocalDateString(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function formatDate(value: string | null | undefined): string {
    if (!value) return 'Not yet dispatched';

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
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
}

function Detail({
    label,
    value,
}: {
    label: string;
    value: string | number;
}) {
    return (
        <div className="min-w-0">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                {label}
            </dt>
            <dd className="mt-2 break-words text-base font-semibold text-[#202923] dark:text-[#F2F4EF]">
                {value}
            </dd>
        </div>
    );
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Shipments', href: '/shipments' },
    { title: 'Shipment Details', href: '#' },
];

export default function ShowShipment({ shipment }: Props) {
    const today = getLocalDateString();
    const savedDispatchDate = shipment.dispatch_date?.slice(0, 10) ?? null;

    const [dispatchDate, setDispatchDate] = useState(
        savedDispatchDate ?? today,
    );

    const [processing, setProcessing] = useState(false);

    let dispatchStatus: DispatchStatus;

    if (!savedDispatchDate) {
        dispatchStatus = 'stored';
    } else if (savedDispatchDate < today) {
        dispatchStatus = 'dispatched';
    } else if (savedDispatchDate === today) {
        dispatchStatus = 'today';
    } else {
        dispatchStatus = 'scheduled';
    }

    function dispatchShipment() {
        if (savedDispatchDate || processing) {
            return;
        }

        if (!dispatchDate) {
            window.alert('Please select a dispatch date.');
            return;
        }

        if (dispatchDate < shipment.arrival_date.slice(0, 10)) {
            window.alert(
                'Dispatch date cannot be earlier than the arrival date.',
            );
            return;
        }

        const confirmed = window.confirm(
            `Save the dispatch date for shipment #${shipment.id} as ${dispatchDate}? The billing statement will be recalculated.`,
        );

        if (!confirmed) {
            return;
        }

        setProcessing(true);

        router.put(
            `/shipments/${shipment.id}`,
            {
                sender_company_id: shipment.sender.id,
                receiver_company_id: shipment.receiver.id,
                cargo_category_id: shipment.cargo_category.id,
                warehouse_bay_id: shipment.warehouse_bay.id,
                weight_kg: shipment.weight_kg,
                volume_cbm: shipment.volume_cbm,
                arrival_date: shipment.arrival_date.slice(0, 10),
                dispatch_date: dispatchDate,
                shipping_fee:
                    shipment.billing_statement?.shipping_fee ?? 0,
            },
            {
                onFinish: () => setProcessing(false),
            },
        );
    }

    const billing = shipment.billing_statement;

    const cardClass =
        'rounded-[24px] border border-[#E5E7DF] bg-white p-5 shadow-sm dark:border-[#303A33] dark:bg-[#202923] sm:p-6';

    const formattedWeight = Number(shipment.weight_kg).toLocaleString(
        'en-PH',
    );

    const formattedVolume = Number(shipment.volume_cbm).toLocaleString(
        'en-PH',
    );

    const statusDetails = {
        stored: {
            label: 'Currently Stored',
            message: 'This shipment is still stored in the warehouse.',
        },
        scheduled: {
            label: 'Scheduled for Dispatch',
            message: `This shipment is scheduled to be dispatched on ${formatDate(savedDispatchDate)}.`,
        },
        today: {
            label: 'Dispatch Today',
            message: 'This shipment is scheduled to leave the warehouse today.',
        },
        dispatched: {
            label: 'Successfully Dispatched',
            message: `This shipment was dispatched on ${formatDate(savedDispatchDate)}.`,
        },
    }[dispatchStatus];

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Shipments', href: '/shipments' },
                {
                    title: `Shipment #${shipment.id}`,
                    href: `/shipments/${shipment.id}`,
                },
            ]}
        >
            <Head title={`Shipment #${shipment.id}`} />

            <main className="min-h-screen bg-[#F7F7F2] p-4 text-[#202923] dark:bg-[#171C19] dark:text-[#F2F4EF] sm:p-6 lg:p-8">
                <div className="mx-auto max-w-5xl space-y-6">

                    {/* Header */}
                    <header className="relative overflow-hidden rounded-[28px] bg-[#1B4332] p-6 text-white shadow-sm sm:p-8">
                        <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full border-[25px] border-white/5" />

                        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                    Shipment details
                                </p>
                                <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                                    Shipment #{shipment.id}
                                </h1>
                                <p className="mt-2 text-sm leading-6 text-[#D5E2D8]">
                                    Review cargo information, dispatch status,
                                    and billing details.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <Link
                                    href={`/shipments/${shipment.id}/edit`}
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                                >
                                    <PencilSquareIcon className="h-4 w-4" />
                                    Edit Shipment
                                </Link>

                                <Link
                                    href="/shipments"
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#F7F7F2] px-4 py-2.5 text-sm font-semibold text-[#1B4332] transition hover:bg-white"
                                >
                                    <ArrowLeftIcon className="h-4 w-4" />
                                    Back
                                </Link>
                            </div>
                        </div>

                        <div className="relative mt-6 border-t border-white/15 pt-5">
                            {dispatchStatus === 'dispatched' ? (
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#D9EBDD] px-3 py-1.5 text-xs font-bold text-[#24563F]">
                                    <CheckCircleIcon className="h-4 w-4" />
                                    Successfully Dispatched
                                </span>
                            ) : dispatchStatus === 'today' ? (
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#F4E9C9] px-3 py-1.5 text-xs font-bold text-[#795E20]">
                                    <ClockIcon className="h-4 w-4" />
                                    Dispatch Today
                                </span>
                            ) : dispatchStatus === 'scheduled' ? (
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#F4E9C9] px-3 py-1.5 text-xs font-bold text-[#795E20]">
                                    <ClockIcon className="h-4 w-4" />
                                    Scheduled for Dispatch
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-2 rounded-full bg-[#F4E9C9] px-3 py-1.5 text-xs font-bold text-[#795E20]">
                                    <ClockIcon className="h-4 w-4" />
                                    Currently Stored
                                </span>
                            )}
                        </div>
                    </header>

                    {/* Shipment Information */}
                    <section className={cardClass}>
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                <ArchiveBoxIcon className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-bold">Shipment Information</h2>
                                <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    Main details of this cargo record.
                                </p>
                            </div>
                        </div>

                        <dl className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                            <Detail
                                label="Sender Company"
                                value={shipment.sender?.company_name ?? '—'}
                            />
                            <Detail
                                label="Receiver Company"
                                value={shipment.receiver?.company_name ?? '—'}
                            />
                            <Detail
                                label="Cargo Category"
                                value={shipment.cargo_category?.category_name ?? '—'}
                            />
                            <Detail
                                label="Warehouse Bay"
                                value={shipment.warehouse_bay?.bay_code ?? '—'}
                            />
                            <Detail
                                label="Weight"
                                value={`${formattedWeight} kg`}
                            />
                            <Detail
                                label="Volume"
                                value={`${formattedVolume} CBM`}
                            />
                            <Detail
                                label="Arrival Date"
                                value={formatDate(shipment.arrival_date)}
                            />
                            <Detail
                                label="Dispatch Date"
                                value={formatDate(shipment.dispatch_date)}
                            />
                        </dl>
                    </section>

                    {/* Dispatch Management */}
                    <section className={cardClass}>
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                <TruckIcon className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-bold">Dispatch Management</h2>
                                <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    Record when this cargo leaves the warehouse.
                                </p>
                            </div>
                        </div>

                        {dispatchStatus === 'dispatched' ? (
                            <div className="rounded-2xl border border-[#CFE3D2] bg-[#EDF6EE] p-5 dark:border-[#405B45] dark:bg-[#26382A]">
                                <div className="flex items-start gap-3">
                                    <CheckCircleIcon className="mt-0.5 h-6 w-6 shrink-0 text-[#39734D] dark:text-[#A9D4B4]" />
                                    <div>
                                        <p className="font-bold text-[#24563F] dark:text-[#C6D9CC]">
                                            Shipment Successfully Dispatched
                                        </p>
                                        <p className="mt-1 text-sm leading-6 text-[#536F58] dark:text-[#B4CBB8]">
                                            This shipment was dispatched on{' '}
                                            <strong>{formatDate(savedDispatchDate)}</strong>.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : dispatchStatus === 'scheduled' ? (
                            <div className="rounded-2xl border border-[#E8DDBB] bg-[#FBF7E9] p-5 dark:border-[#625637] dark:bg-[#332F21]">
                                <div className="flex items-start gap-3">
                                    <ClockIcon className="mt-0.5 h-6 w-6 shrink-0 text-[#A47B2D] dark:text-[#D8C18A]" />
                                    <div>
                                        <p className="font-bold text-[#795E20] dark:text-[#E5D5A8]">
                                            Scheduled for Dispatch
                                        </p>
                                        <p className="mt-1 text-sm leading-6 text-[#817044] dark:text-[#C9B982]">
                                            This shipment is scheduled to be dispatched on{' '}
                                            <strong>{formatDate(savedDispatchDate)}</strong>.
                                        </p>
                                        <p className="mt-2 text-xs text-[#817044] dark:text-[#C9B982]">
                                            The shipment is still considered stored in the warehouse until its dispatch date.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : dispatchStatus === 'today' ? (
                            <div className="rounded-2xl border border-[#E8DDBB] bg-[#FBF7E9] p-5 dark:border-[#625637] dark:bg-[#332F21]">
                                <div className="flex items-start gap-3">
                                    <ClockIcon className="mt-0.5 h-6 w-6 shrink-0 text-[#A47B2D] dark:text-[#D8C18A]" />
                                    <div>
                                        <p className="font-bold text-[#795E20] dark:text-[#E5D5A8]">
                                            Dispatch Today
                                        </p>
                                        <p className="mt-1 text-sm leading-6 text-[#817044] dark:text-[#C9B982]">
                                            This shipment is scheduled to leave the warehouse today,{' '}
                                            <strong>{formatDate(savedDispatchDate)}</strong>.
                                        </p>
                                        <p className="mt-2 text-xs text-[#817044] dark:text-[#C9B982]">
                                            It will be marked as dispatched after today's date has passed.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-5">
                                <div className="rounded-2xl border border-[#E8DDBB] bg-[#FBF7E9] p-4 dark:border-[#625637] dark:bg-[#332F21]">
                                    <p className="text-sm leading-6 text-[#817044] dark:text-[#C9B982]">
                                        This shipment is still stored in the warehouse.
                                        Select its planned dispatch date.
                                    </p>
                                </div>

                                <div className="max-w-sm">
                                    <label
                                        htmlFor="dispatch_date"
                                        className="block text-sm font-semibold text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        Planned Dispatch Date
                                    </label>
                                    <input
                                        id="dispatch_date"
                                        type="date"
                                        min={shipment.arrival_date.slice(0, 10)}
                                        value={dispatchDate}
                                        onChange={(event) =>
                                            setDispatchDate(event.target.value)
                                        }
                                        disabled={processing}
                                        className="mt-1 w-full rounded-xl border border-[#DDE3DC] bg-[#FAFBF8] px-3 py-2.5 text-sm text-[#202923] outline-none focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 disabled:opacity-60 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF]"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={dispatchShipment}
                                    disabled={processing || !dispatchDate}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24563F] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <TruckIcon className="h-4 w-4" />
                                    {processing ? 'Saving...' : 'Save Dispatch Date'}
                                </button>
                            </div>
                        )}
                    </section>

                    {/* Billing Statement */}
                    <section className={cardClass}>
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-[#F1ECE7] p-2.5 text-[#936B4D] dark:bg-[#3A3029] dark:text-[#D7B89D]">
                                <CurrencyDollarIcon className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-bold">Billing Statement</h2>
                                <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    Cost breakdown for this shipment.
                                </p>
                            </div>
                        </div>

                        {billing ? (
                            <>
                                <dl className="grid gap-4 sm:grid-cols-3">
                                    <div className="rounded-2xl bg-[#F7F7F2] p-5 dark:bg-[#29342C]">
                                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                            Storage Fee
                                        </dt>
                                        <dd className="mt-3 text-xl font-bold text-[#202923] dark:text-[#F2F4EF]">
                                            {money(billing.storage_fee)}
                                        </dd>
                                    </div>

                                    <div className="rounded-2xl bg-[#F7F7F2] p-5 dark:bg-[#29342C]">
                                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                            Shipping Fee
                                        </dt>
                                        <dd className="mt-3 text-xl font-bold text-[#202923] dark:text-[#F2F4EF]">
                                            {money(billing.shipping_fee)}
                                        </dd>
                                    </div>

                                    <div className="rounded-2xl bg-[#1B4332] p-5 text-white">
                                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#C6D9CC]">
                                            Total Cost
                                        </dt>
                                        <dd className="mt-3 text-xl font-bold">
                                            {money(billing.total_cost)}
                                        </dd>
                                    </div>
                                </dl>

                                <p className="mt-5 border-t border-[#E9EDE7] pt-4 text-xs leading-5 text-[#7A827B] dark:border-[#354139] dark:text-[#AAB4AC]">
                                    Billing amounts are based on the saved shipment
                                    and its billing statement.
                                </p>
                            </>
                        ) : (
                            <div className="rounded-2xl border border-[#E8DDBB] bg-[#FBF7E9] p-4 text-sm text-[#817044] dark:border-[#625637] dark:bg-[#332F21] dark:text-[#C9B982]">
                                No billing statement is available for this shipment yet.
                            </div>
                        )}
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}
