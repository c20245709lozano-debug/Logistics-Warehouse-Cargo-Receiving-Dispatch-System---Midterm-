import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArrowLeftIcon,
    BuildingOffice2Icon,
    PlusIcon,
} from '@heroicons/react/24/outline';

type CompanyForm = {
    company_name: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Companies', href: '/companies' },
    { title: 'Add Company', href: '/companies/create' },
];

export default function CreateCompany() {
    const { data, setData, post, processing, errors } =
        useForm<CompanyForm>({
            company_name: '',
        });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post('/companies');
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Company" />

            <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#202923] dark:bg-[#171C19] dark:text-[#F3F5F0] sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl space-y-7">

                    <section>
                        <Link
                            href="/companies"
                            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#64736A] transition hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:text-[#B7D8C4]"
                        >
                            <ArrowLeftIcon className="size-4" />
                            Back to Companies
                        </Link>

                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#718176] dark:text-[#A6B3AA]">
                            LWCRDS / COMPANIES
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Add New Company
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                            Register a company that can send or receive cargo
                            within the warehouse.
                        </p>
                    </section>

                    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">

                        {/* Form */}
                        <section className="rounded-2xl border border-[#E5E8DF] bg-white p-6 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-8">
                            <div className="mb-7 flex items-center gap-3 border-b border-[#E9ECE5] pb-5 dark:border-[#354139]">
                                <div className="rounded-xl bg-[#EAF1E9] p-3 text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                    <BuildingOffice2Icon className="size-6" />
                                </div>

                                <div>
                                    <h2 className="font-bold">
                                        Company Information
                                    </h2>
                                    <p className="mt-1 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Enter the company's registered name.
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={submit}>
                                <div>
                                    <label
                                        htmlFor="company_name"
                                        className="mb-2 block text-sm font-semibold"
                                    >
                                        Company Name
                                        <span className="ml-1 text-red-500">*</span>
                                    </label>

                                    <input
                                        id="company_name"
                                        type="text"
                                        value={data.company_name}
                                        onChange={(event) =>
                                            setData('company_name', event.target.value)
                                        }
                                        maxLength={255}
                                        required
                                        autoFocus
                                        placeholder="Enter company name"
                                        className="w-full rounded-xl border border-[#DDE4DC] bg-[#FAFBF8] px-4 py-3 text-sm outline-none transition placeholder:text-[#A0AAA1] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#455349] dark:bg-[#29342D] dark:text-white dark:placeholder:text-[#849087] dark:focus:border-[#8DB59A]"
                                    />

                                    {errors.company_name && (
                                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                            {errors.company_name}
                                        </p>
                                    )}

                                    <p className="mt-2 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Company names will be standardized when saved.
                                    </p>
                                </div>

                                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E9ECE5] pt-6 dark:border-[#354139] sm:flex-row sm:justify-end">
                                    <Link
                                        href="/companies"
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
                                        {processing ? 'Saving...' : 'Save Company'}
                                    </button>
                                </div>
                            </form>
                        </section>

                        {/* Information Panel */}
                        <aside className="h-fit rounded-2xl bg-[#1B4332] p-6 text-white shadow-sm">
                            <div className="mb-5 inline-flex rounded-xl bg-white/10 p-3">
                                <BuildingOffice2Icon className="size-7" />
                            </div>

                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7D0BD]">
                                Company Management
                            </p>

                            <h3 className="mt-3 text-xl font-bold">
                                Keep your records organized.
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-[#D0DED3]">
                                Registered companies can be assigned as
                                senders or receivers in shipment records.
                            </p>

                            <div className="mt-6 border-t border-white/15 pt-5">
                                <p className="text-xs text-[#B7D0BD]">
                                    REMINDER
                                </p>
                                <p className="mt-2 text-sm leading-6 text-white">
                                    Check the company name before saving to
                                    maintain accurate records.
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
