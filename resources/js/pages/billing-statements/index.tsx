
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    BanknotesIcon,
    DocumentTextIcon,
    EyeIcon,
    TruckIcon,
} from '@heroicons/react/24/outline';

type Shipment = {
    id: number;
    sender?: { company_name: string };
    receiver?: { company_name: string };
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

type PaginatedStatements = {
    data: BillingStatement[];
    links: { url: string | null; label: string; active: boolean }[];
    total: number;
};

type Props = {
    statements: PaginatedStatements;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Billing Statements', href: '/billing-statements' },
];

function money(value: number | string) {
    return Number(value).toLocaleString('en-PH', {
        style: 'currency',
        currency: 'PHP',
    });
}

export default function BillingStatementsIndex({ statements }: Props) {
    const totalAmount = statements.data.reduce(
        (total, statement) => total + Number(statement.total_cost),
        0,
    );

    const dispatchedCount = statements.data.filter(
        (statement) => statement.shipment?.dispatch_date,
    ).length;

    const cardClass =
        'min-w-0 rounded-2xl border border-[#E5E7DF] bg-white p-4 shadow-sm dark:border-[#303A33] dark:bg-[#202923]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Billing Statements" />

            <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F7F7F2] p-3 text-[#202923] dark:bg-[#171C19] dark:text-[#F2F4EF] sm:p-5 lg:p-6">
                <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-5">

                    {/* Header */}
                    <header className="relative min-w-0 overflow-hidden rounded-[24px] bg-[#1B4332] p-5 text-white sm:p-6">
                        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />

                        <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-4">
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                    Financial records
                                </p>

                                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                    Billing Statements
                                </h1>

                                <p className="mt-2 max-w-xl text-sm text-[#D5E2D8]">
                                    Review shipment storage fees, shipping fees, and total costs.
                                </p>
                            </div>
                        </div>
                    </header>

                    {/* Summary Cards */}
                    <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        <div className={cardClass}>
                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-[#EDF3EE] p-3 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <DocumentTextIcon className="h-5 w-5" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Records
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tabular-nums">
                                {statements.total}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Total billing statements
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-[#F5F0DF] p-3 text-[#92732D] dark:bg-[#393421] dark:text-[#E4CF8B]">
                                    <BanknotesIcon className="h-5 w-5" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Current page
                                </span>
                            </div>

                            <p className="mt-4 break-words text-2xl font-bold tabular-nums">
                                {money(totalAmount)}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Combined billing amount
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-[#EAF2EB] p-3 text-[#39734D] dark:bg-[#293B2D] dark:text-[#A9D4B4]">
                                    <TruckIcon className="h-5 w-5" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Current page
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tabular-nums">
                                {dispatchedCount}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Dispatched shipments
                            </p>
                        </div>
                    </section>

                    {/* Billing Records */}
                    <section className="min-w-0 overflow-hidden rounded-[24px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9EDE7] px-4 py-4 dark:border-[#354139] sm:px-5">
                            <div>
                                <h2 className="font-bold">
                                    Billing Records
                                </h2>

                                <p className="mt-1 text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                    Shipment fees and payment summaries.
                                </p>
                            </div>

                            <span className="rounded-full bg-[#EDF3EE] px-3 py-1.5 text-xs font-semibold text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                {statements.total} total
                            </span>
                        </div>

                        {/* Desktop and tablet table */}
                        <div className="hidden w-full min-w-0 lg:block">
                            <table className="w-full table-fixed text-left text-xs">
                                <thead className="bg-[#F1F4EF] uppercase tracking-wider text-[#58665B] dark:bg-[#29342C] dark:text-[#C6D0C7]">
                                    <tr>
                                        <th className="w-[8%] px-2 py-3">Statement</th>
                                        <th className="w-[8%] px-2 py-3">Shipment</th>
                                        <th className="w-[15%] px-2 py-3">Sender</th>
                                        <th className="w-[15%] px-2 py-3">Receiver</th>
                                        <th className="w-[12%] px-2 py-3">Storage Fee</th>
                                        <th className="w-[12%] px-2 py-3">Shipping Fee</th>
                                        <th className="w-[12%] px-2 py-3">Total Cost</th>
                                        <th className="w-[10%] px-2 py-3">Status</th>
                                        <th className="w-[8%] px-2 py-3">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#E9EDE7] dark:divide-[#354139]">
                                    {statements.data.length > 0 ? (
                                        statements.data.map((statement) => (
                                            <tr
                                                key={statement.id}
                                                className="transition-colors hover:bg-[#F8F9F5] dark:hover:bg-[#263129]"
                                            >
                                                <td className="break-words px-2 py-3 font-semibold text-[#1B4332] dark:text-[#C6D9CC]">
                                                    #{statement.id}
                                                </td>

                                                <td className="break-words px-2 py-3">
                                                    #{statement.shipment_id}
                                                </td>

                                                <td className="break-words px-2 py-3">
                                                    {statement.shipment?.sender?.company_name ?? '—'}
                                                </td>

                                                <td className="break-words px-2 py-3">
                                                    {statement.shipment?.receiver?.company_name ?? '—'}
                                                </td>

                                                <td className="break-words px-2 py-3 tabular-nums">
                                                    {money(statement.storage_fee)}
                                                </td>

                                                <td className="break-words px-2 py-3 tabular-nums">
                                                    {money(statement.shipping_fee)}
                                                </td>

                                                <td className="break-words px-2 py-3 font-bold tabular-nums">
                                                    {money(statement.total_cost)}
                                                </td>

                                                <td className="px-2 py-3">
                                                    <span
                                                        className={`inline-block rounded-full px-2 py-1 text-[10px] font-semibold ${
                                                            statement.shipment?.dispatch_date
                                                                ? 'bg-[#EAF2EB] text-[#39734D] dark:bg-[#293B2D] dark:text-[#A9D4B4]'
                                                                : 'bg-[#F5F0DF] text-[#92732D] dark:bg-[#393421] dark:text-[#E4CF8B]'
                                                        }`}
                                                    >
                                                        {statement.shipment?.dispatch_date
                                                            ? 'Dispatched'
                                                            : 'In Warehouse'}
                                                    </span>
                                                </td>

                                                <td className="px-2 py-3">
                                                    <Link
                                                        href={`/billing-statements/${statement.id}`}
                                                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 font-semibold text-[#1B4332] hover:bg-[#EDF3EE] dark:text-[#C6D9CC] dark:hover:bg-[#2C3B31]"
                                                    >
                                                        <EyeIcon className="h-4 w-4" />
                                                        View
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={9} className="px-4 py-12 text-center text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                                No billing statements found. Create a shipment first.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Compact cards for smaller screens */}
                        <div className="grid min-w-0 gap-3 p-3 lg:hidden">
                            {statements.data.length > 0 ? (
                                statements.data.map((statement) => (
                                    <article
                                        key={statement.id}
                                        className="min-w-0 rounded-xl border border-[#E5E7DF] p-4 dark:border-[#354139]"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Statement #{statement.id}
                                                </p>

                                                <p className="mt-1 font-bold">
                                                    Shipment #{statement.shipment_id}
                                                </p>
                                            </div>

                                            <span
                                                className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                                                    statement.shipment?.dispatch_date
                                                        ? 'bg-[#EAF2EB] text-[#39734D] dark:bg-[#293B2D] dark:text-[#A9D4B4]'
                                                        : 'bg-[#F5F0DF] text-[#92732D] dark:bg-[#393421] dark:text-[#E4CF8B]'
                                                }`}
                                            >
                                                {statement.shipment?.dispatch_date
                                                    ? 'Dispatched'
                                                    : 'In Warehouse'}
                                            </span>
                                        </div>

                                        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                                            <div className="min-w-0">
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Sender
                                                </p>
                                                <p className="break-words font-medium">
                                                    {statement.shipment?.sender?.company_name ?? '—'}
                                                </p>
                                            </div>

                                            <div className="min-w-0">
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Receiver
                                                </p>
                                                <p className="break-words font-medium">
                                                    {statement.shipment?.receiver?.company_name ?? '—'}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Storage Fee
                                                </p>
                                                <p className="font-medium">
                                                    {money(statement.storage_fee)}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Shipping Fee
                                                </p>
                                                <p className="font-medium">
                                                    {money(statement.shipping_fee)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EDE7] pt-3 dark:border-[#354139]">
                                            <div>
                                                <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                                    Total Cost
                                                </p>
                                                <p className="font-bold text-[#1B4332] dark:text-[#C6D9CC]">
                                                    {money(statement.total_cost)}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/billing-statements/${statement.id}`}
                                                className="inline-flex items-center gap-1 rounded-lg bg-[#1B4332] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#24563F]"
                                            >
                                                <EyeIcon className="h-4 w-4" />
                                                View Statement
                                            </Link>
                                        </div>
                                    </article>
                                ))
                            ) : (
                                <p className="px-3 py-10 text-center text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                    No billing statements found. Create a shipment first.
                                </p>
                            )}
                        </div>

                        {/* Footer and Pagination */}
                        <div className="flex min-w-0 flex-col gap-3 border-t border-[#E9EDE7] px-4 py-4 dark:border-[#354139] sm:flex-row sm:items-center sm:justify-between sm:px-5">
                            <p className="text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                Total statements: {statements.total}
                            </p>

                            {statements.links.length > 1 && (
                                <nav
                                    aria-label="Billing statement pagination"
                                    className="flex flex-wrap gap-2"
                                >
                                    {statements.links.map((link, index) => (
                                        <Link
                                            key={`${index}-${link.label}`}
                                            href={link.url ?? '#'}
                                            preserveScroll
                                            className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                                                link.active
                                                    ? 'border-[#1B4332] bg-[#1B4332] text-white'
                                                    : 'border-[#DDE3DC] bg-white text-[#536057] hover:bg-[#F1F4EF] dark:border-[#3B473F] dark:bg-[#202923] dark:text-[#C6D0C7] dark:hover:bg-[#29342C]'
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
                                </nav>
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}
