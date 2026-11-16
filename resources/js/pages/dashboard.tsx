
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

import {
    CubeIcon,
    BuildingOfficeIcon,
    BuildingOffice2Icon,
    TagIcon,
    DocumentTextIcon,
    TruckIcon,
    ArchiveBoxIcon,
    ArrowUpRightIcon,
    Squares2X2Icon,
} from '@heroicons/react/24/outline';

type DashboardProps = {
    totalShipments: number;
    currentlyStored: number;
    dispatchedShipments: number;
    totalCompanies: number;
    totalCargoCategories: number;
    totalWarehouseBays: number;
    totalBilling: number | string;
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const quickLinks = [
    {
        title: 'Manage Shipments',
        description: 'Register, view, and update cargo shipments.',
        href: '/shipments',
        icon: CubeIcon,
        number: '01',
        accent: 'bg-[#E6F0E9] text-[#315B43] dark:bg-[#294334] dark:text-[#B6D2BF]',
        layout: 'md:col-span-2',
    },
    {
        title: 'Warehouse Bays',
        description: 'Manage bay codes and storage capacities.',
        href: '/warehouse-bays',
        icon: BuildingOfficeIcon,
        number: '02',
        accent: 'bg-[#F1EBDD] text-[#8B7144] dark:bg-[#453C2D] dark:text-[#DCC79C]',
        layout: 'md:col-span-1',
    },
    {
        title: 'Companies',
        description: 'Manage sender and receiver companies.',
        href: '/companies',
        icon: BuildingOffice2Icon,
        number: '03',
        accent: 'bg-[#E8E9EF] text-[#565F7A] dark:bg-[#35394B] dark:text-[#BFC6E0]',
        layout: 'md:col-span-1',
    },
    {
        title: 'Cargo Categories',
        description: 'Manage cargo types and daily storage rates.',
        href: '/cargo-categories',
        icon: TagIcon,
        number: '04',
        accent: 'bg-[#F3E7DF] text-[#98694F] dark:bg-[#49382F] dark:text-[#DDB9A2]',
        layout: 'md:col-span-1',
    },
    {
        title: 'Billing Statements',
        description: 'Review shipment storage and shipping costs.',
        href: '/billing-statements',
        icon: DocumentTextIcon,
        number: '05',
        accent: 'bg-[#E8EDE7] text-[#59704F] dark:bg-[#344232] dark:text-[#C0D0B7]',
        layout: 'md:col-span-1',
    },
];

export default function Dashboard({
    totalShipments,
    currentlyStored,
    dispatchedShipments,
    totalCompanies,
    totalCargoCategories,
    totalWarehouseBays,
    totalBilling,
}: DashboardProps) {
    const billingValue = Number(totalBilling).toLocaleString('en-PH', {
        style: 'currency',
        currency: 'PHP',
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="min-h-full bg-[#F7F7F2] p-4 dark:bg-[#171C19] md:p-7 lg:p-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-8">

                    {/* Editorial Header */}
                    <section className="relative overflow-hidden border-b border-[#DCE2D9] pb-7 dark:border-[#354039]">
                        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                            <div>
                                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#66816B] dark:text-[#A5BCA9]">
                                    Logistics / Operations
                                </p>

                                <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-[#24382B] dark:text-[#E7EDE7] md:text-4xl">
                                    Reliable System for your Cargo
                                </h1>

                                <p className="mt-3 max-w-xl text-sm leading-6 text-[#747E73] dark:text-[#A6B0A6]">
                                    Logistics Warehouse Cargo Receiving &amp; Dispatch System.
                                    Your central workspace for monitoring warehouse
                                    operations and shipment activity.
                                </p>
                            </div>

                            <div className="flex items-center gap-2 self-start rounded-full border border-[#D9E2D8] bg-[#EEF2EB] px-4 py-2 dark:border-[#435447] dark:bg-[#26362B] md:self-auto">
                                <span className="h-2 w-2 rounded-full bg-[#64896A]" />
                                <span className="text-xs font-semibold tracking-wide text-[#49674E] dark:text-[#BCD0BE]">
                                    SYSTEM OVERVIEW
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* Overview Heading */}
                    <section>
                        <div className="mb-4 flex items-end justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A9589] dark:text-[#87968A]">
                                    01 / Overview
                                </p>
                                <h2 className="mt-1 text-xl font-semibold text-[#283A2D] dark:text-[#E3EAE3]">
                                    Operations at a glance
                                </h2>
                            </div>
                            <Squares2X2Icon className="h-6 w-6 text-[#8A9A88] dark:text-[#718774]" />
                        </div>

                        {/* Bento Statistics */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">

                            {/* Total Shipments */}
                            <div className="relative flex min-h-[245px] flex-col justify-between overflow-hidden rounded-2xl bg-[#294B37] p-6 text-white shadow-sm md:col-span-4 md:p-8">
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B7CEBA]">
                                            Total Shipments
                                        </p>
                                        <p className="mt-5 text-5xl font-semibold tracking-tight md:text-6xl">
                                            {totalShipments.toLocaleString()}
                                        </p>
                                        <p className="mt-2 text-sm text-[#C5D6C8]">
                                            All registered shipments
                                        </p>
                                    </div>

                                    <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                                        <CubeIcon className="h-7 w-7 text-[#D3E5D5]" />
                                    </div>
                                </div>

                                <Link
                                    href="/shipments"
                                    className="relative z-10 mt-8 inline-flex w-fit items-center gap-2 border-b border-[#A8C4AD] pb-1 text-sm font-semibold text-white transition hover:gap-3"
                                >
                                    Explore shipments
                                    <ArrowUpRightIcon className="h-4 w-4" />
                                </Link>

                                <CubeIcon className="pointer-events-none absolute -bottom-12 -right-8 h-64 w-64 text-white/[0.045]" />
                            </div>

                            {/* Currently Stored */}
                            <div className="flex min-h-[245px] flex-col justify-between rounded-2xl border border-[#E8DCC0] bg-[#F0EBDD] p-6 dark:border-[#5A4E38] dark:bg-[#393528] md:col-span-2 md:p-7">
                                <div className="flex items-center justify-between">
                                    <div className="rounded-xl bg-[#E5DCC7] p-3 text-[#826B3F] dark:bg-[#514832] dark:text-[#D8C69D]">
                                        <ArchiveBoxIcon className="h-6 w-6" />
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-[#927B50] dark:text-[#D1BD91]">
                                        In storage
                                    </span>
                                </div>

                                <div>
                                    <p className="text-4xl font-semibold tracking-tight text-[#453D2D] dark:text-[#F0E7D5]">
                                        {currentlyStored.toLocaleString()}
                                    </p>
                                    <p className="mt-2 text-sm font-semibold text-[#6C6048] dark:text-[#D8CBAE]">
                                        Currently Stored
                                    </p>
                                    <p className="mt-1 text-xs leading-5 text-[#8A806C] dark:text-[#BDB196]">
                                        Shipments awaiting dispatch
                                    </p>
                                </div>
                            </div>

                            {/* Dispatched */}
                            <div className="flex min-h-[170px] flex-col justify-between rounded-2xl border border-[#D7E4D8] bg-[#E8F0E8] p-5 dark:border-[#405746] dark:bg-[#26382C] md:col-span-2">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-semibold text-[#47644C] dark:text-[#C3D6C5]">
                                        Dispatched
                                    </p>
                                    <TruckIcon className="h-6 w-6 text-[#64846A] dark:text-[#A6C1AA]" />
                                </div>
                                <div>
                                    <p className="text-3xl font-semibold text-[#294B37] dark:text-[#E0EDE1]">
                                        {dispatchedShipments.toLocaleString()}
                                    </p>
                                    <p className="mt-1 text-xs text-[#7B8D7C] dark:text-[#A1B4A3]">
                                        Already dispatched
                                    </p>
                                </div>
                            </div>

                            {/* Companies */}
                            <div className="flex min-h-[170px] flex-col justify-between rounded-2xl border border-[#DFE0E9] bg-[#ECECF1] p-5 dark:border-[#45495A] dark:bg-[#2C303C] md:col-span-2">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-semibold text-[#555D75] dark:text-[#CBD0E2]">
                                        Companies
                                    </p>
                                    <BuildingOffice2Icon className="h-6 w-6 text-[#747C99] dark:text-[#AFB8D7]" />
                                </div>
                                <div>
                                    <p className="text-3xl font-semibold text-[#343B54] dark:text-[#E4E7F2]">
                                        {totalCompanies.toLocaleString()}
                                    </p>
                                    <p className="mt-1 text-xs text-[#81869A] dark:text-[#A9AEC2]">
                                        Registered senders and receivers
                                    </p>
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="flex min-h-[170px] flex-col justify-between rounded-2xl border border-[#E9DCD2] bg-[#F2E9E2] p-5 dark:border-[#584438] dark:bg-[#392E28] md:col-span-1">
                                <TagIcon className="h-6 w-6 text-[#A4785D] dark:text-[#D4AD91]" />
                                <div>
                                    <p className="text-3xl font-semibold text-[#704E3D] dark:text-[#E8CBB7]">
                                        {totalCargoCategories.toLocaleString()}
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-[#927665] dark:text-[#C0A18C]">
                                        Categories
                                    </p>
                                </div>
                            </div>

                            {/* Warehouse Bays */}
                            <div className="flex min-h-[170px] flex-col justify-between rounded-2xl border border-[#DCE5D9] bg-[#EDF1E9] p-5 dark:border-[#435240] dark:bg-[#2D382B] md:col-span-1">
                                <BuildingOfficeIcon className="h-6 w-6 text-[#70845F] dark:text-[#B5C7A5]" />
                                <div>
                                    <p className="text-3xl font-semibold text-[#43583A] dark:text-[#DFE9D5]">
                                        {totalWarehouseBays.toLocaleString()}
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-[#7F9075] dark:text-[#B0BEA5]">
                                        Warehouse Bays
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Billing Highlight */}
                    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE4D9] bg-[#EAF0E8] p-6 dark:border-[#425342] dark:bg-[#27352A] md:col-span-2 md:flex-row md:items-center">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#70836C] dark:text-[#B1C5AD]">
                                    Financial Summary
                                </p>
                                <p className="mt-3 break-words text-3xl font-semibold tracking-tight text-[#294B37] dark:text-[#E3EEE2] md:text-4xl">
                                    {billingValue}
                                </p>
                                <p className="mt-2 text-sm text-[#758574] dark:text-[#A8B8A6]">
                                    Total Billing
                                </p>
                            </div>

                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#DCE7D9] text-[#49684B] dark:bg-[#3A4E3A] dark:text-[#C4D7BE]">
                                <DocumentTextIcon className="h-7 w-7" />
                            </div>
                        </div>

                        <Link
                            href="/billing-statements"
                            className="group flex items-center justify-between rounded-2xl bg-[#DCE6D9] p-6 transition hover:bg-[#CFDDCD] dark:bg-[#354637] dark:hover:bg-[#405542]"
                        >
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#71846E] dark:text-[#B7C9B3]">
                                    Records
                                </p>
                                <p className="mt-2 text-lg font-semibold text-[#294B37] dark:text-[#E2EDE0]">
                                    Billing Statements
                                </p>
                                <p className="mt-1 text-sm text-[#778875] dark:text-[#A9B9A5]">
                                    Review billing records
                                </p>
                            </div>

                            <ArrowUpRightIcon className="h-6 w-6 text-[#58775A] transition group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-[#C0D3BB]" />
                        </Link>
                    </section>

                    {/* Quick Access */}
                    <section>
                        <div className="mb-5 flex items-end justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A9589] dark:text-[#87968A]">
                                    02 / Navigation
                                </p>
                                <h2 className="mt-1 text-xl font-semibold text-[#283A2D] dark:text-[#E3EAE3]">
                                    Quick Access
                                </h2>
                                <p className="mt-1 text-sm text-[#7E897D] dark:text-[#A4AEA3]">
                                    Your main system modules, all in one place.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {quickLinks.map((link) => {
                                const Icon = link.icon;

                                return (
                                    <Link
                                        key={link.title}
                                        href={link.href}
                                        className={`group flex min-h-[190px] flex-col justify-between rounded-2xl border border-[#E0E3DB] bg-[#FCFCF9] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#A9B9A7] hover:shadow-md dark:border-[#3C473E] dark:bg-[#202722] dark:hover:border-[#718B73] ${link.layout}`}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${link.accent}`}>
                                                <Icon className="h-5 w-5" />
                                            </div>

                                            <span className="text-xs font-semibold tracking-widest text-[#A2A99E] dark:text-[#788477]">
                                                {link.number}
                                            </span>
                                        </div>

                                        <div className="mt-7">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="font-semibold text-[#2C4031] transition group-hover:text-[#648269] dark:text-[#E0E9DF] dark:group-hover:text-[#B5CEB6]">
                                                    {link.title}
                                                </h3>
                                                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-[#A1AA9F] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#58775A] dark:text-[#788477] dark:group-hover:text-[#B5CEB6]" />
                                            </div>

                                            <p className="mt-2 text-sm leading-6 text-[#858D82] dark:text-[#A2ADA1]">
                                                {link.description}
                                            </p>

                                            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#648269] dark:text-[#A9C4AA]">
                                                Manage Records
                                            </p>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </section>

                    {/* Getting Started */}
                    <section className="relative overflow-hidden rounded-2xl border border-[#DCE4D9] bg-[#F0F2EB] p-6 dark:border-[#414D41] dark:bg-[#242D25] md:p-7">
                        <div className="relative z-10 max-w-3xl">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#81917D] dark:text-[#A5B69F]">
                                A quick guide
                            </p>

                            <h2 className="mt-2 text-xl font-semibold text-[#294B37] dark:text-[#E0EADF]">
                                Getting Started
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-[#6F7D6D] dark:text-[#AFB9AA]">
                                Register your companies and cargo categories first.
                                Configure your warehouse bays and their storage
                                capacities, then create shipment records. Use the
                                billing module to review the costs generated for each
                                shipment.
                            </p>

                            <div className="mt-5 flex flex-wrap gap-3">
                                <Link
                                    href="/shipments/create"
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#315B43] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254833] dark:bg-[#66886C] dark:hover:bg-[#789B7E]"
                                >
                                    Register Shipment
                                    <ArrowUpRightIcon className="h-4 w-4" />
                                </Link>

                                <Link
                                    href="/companies/create"
                                    className="inline-flex items-center gap-2 rounded-lg border border-[#C7D3C4] bg-[#FAFBF7] px-4 py-2.5 text-sm font-semibold text-[#456448] transition hover:bg-[#E5ECE2] dark:border-[#526451] dark:bg-[#303B31] dark:text-[#C5D7C1] dark:hover:bg-[#3A493B]"
                                >
                                    Add Company
                                    <ArrowUpRightIcon className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Footer */}
                    <footer className="flex flex-col justify-between gap-2 border-t border-[#DCE2D9] pt-4 text-xs text-[#939C90] dark:border-[#354039] dark:text-[#879287] sm:flex-row">
                        <p>Logistics Warehouse Cargo Receiving &amp; Dispatch System</p>
                        <p>Dashboard / Overview</p>
                    </footer>

                </div>
            </div>
        </AppLayout>
    );
}
