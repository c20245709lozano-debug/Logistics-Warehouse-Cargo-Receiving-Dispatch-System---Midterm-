import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArrowLeftIcon,
    ArrowUpRightIcon,
    BuildingOffice2Icon,
    PencilSquareIcon,
} from '@heroicons/react/24/outline';

type Company = {
    id: number;
    company_name: string;
};

type Props = {
    company: Company;
};

export default function CompanyShow({ company }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Companies', href: '/companies' },
        { title: company.company_name, href: `/companies/${company.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Company: ${company.company_name}`} />

            <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#202923] dark:bg-[#171C19] dark:text-[#F3F5F0] sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl space-y-7">

                    {/* Heading */}
                    <section>
                        <Link
                            href="/companies"
                            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#64736A] transition hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:text-[#B7D8C4]"
                        >
                            <ArrowLeftIcon className="size-4" />
                            Back to Companies
                        </Link>

                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#718176] dark:text-[#A6B3AA]">
                            LWCRDS / COMPANIES / DETAILS
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Company Details
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                            View the registered company's information.
                        </p>
                    </section>

                    {/* Company Overview */}
                    <section className="overflow-hidden rounded-2xl border border-[#E5E8DF] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                        <div className="bg-[#1B4332] px-6 py-8 text-white sm:px-8">
                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-2xl bg-white/10 p-4">
                                        <BuildingOffice2Icon className="size-9" />
                                    </div>

                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7D0BD]">
                                            Registered Company
                                        </p>

                                        <h2 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
                                            {company.company_name}
                                        </h2>
                                    </div>
                                </div>

                                <span className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-[#E1EDE3]">
                                    Company #{company.id}
                                </span>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-xl border border-[#E5E8DF] bg-[#FAFBF8] p-5 dark:border-[#455349] dark:bg-[#29342D]">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#849087] dark:text-[#A6B3AA]">
                                        Company ID
                                    </p>

                                    <p className="mt-3 text-2xl font-bold">
                                        #{company.id}
                                    </p>

                                    <p className="mt-1 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Unique company record identifier
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#E5E8DF] bg-[#FAFBF8] p-5 dark:border-[#455349] dark:bg-[#29342D]">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#849087] dark:text-[#A6B3AA]">
                                        Company Name
                                    </p>

                                    <p className="mt-3 break-words text-xl font-bold">
                                        {company.company_name}
                                    </p>

                                    <p className="mt-1 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Registered company name
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E9ECE5] pt-6 dark:border-[#354139] sm:flex-row sm:justify-end">
                                <Link
                                    href="/companies"
                                    className="rounded-xl border border-[#DDE4DC] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#F2F5EF] dark:border-[#455349] dark:hover:bg-[#304037]"
                                >
                                    Back to List
                                </Link>

                                <Link
                                    href={`/companies/${company.id}/edit`}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245640]"
                                >
                                    <PencilSquareIcon className="size-4" />
                                    Edit Company
                                    <ArrowUpRightIcon className="size-4" />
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
