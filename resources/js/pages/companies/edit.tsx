import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import {
    ArrowLeftIcon,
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

export default function CompanyEdit({ company }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        company_name: company.company_name,
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Companies', href: '/companies' },
        { title: company.company_name, href: `/companies/${company.id}` },
        { title: 'Edit', href: `/companies/${company.id}/edit` },
    ];

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        put(`/companies/${company.id}`);
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${company.company_name}`} />

            <main className="min-h-screen bg-[#F7F7F2] px-4 py-6 text-[#202923] dark:bg-[#171C19] dark:text-[#F3F5F0] sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl space-y-7">

                    <section>
                        <Link
                            href={`/companies/${company.id}`}
                            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#64736A] transition hover:text-[#1B4332] dark:text-[#A6B3AA] dark:hover:text-[#B7D8C4]"
                        >
                            <ArrowLeftIcon className="size-4" />
                            Back to Company Details
                        </Link>

                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#718176] dark:text-[#A6B3AA]">
                            LWCRDS / COMPANIES / EDIT
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            Edit Company
                        </h1>

                        <p className="mt-2 text-sm leading-6 text-[#718078] dark:text-[#A6B3AA]">
                            Update the registered company's information.
                        </p>
                    </section>

                    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">

                        {/* Edit Form */}
                        <section className="rounded-2xl border border-[#E5E8DF] bg-white p-6 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-8">
                            <div className="mb-7 flex items-center gap-3 border-b border-[#E9ECE5] pb-5 dark:border-[#354139]">
                                <div className="rounded-xl bg-[#EAF1E9] p-3 text-[#1B4332] dark:bg-[#30483A] dark:text-[#C1D9C6]">
                                    <PencilSquareIcon className="size-6" />
                                </div>

                                <div>
                                    <h2 className="font-bold">
                                        Update Company Information
                                    </h2>
                                    <p className="mt-1 text-xs text-[#849087] dark:text-[#A6B3AA]">
                                        Company ID: #{company.id}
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
                                        required
                                        maxLength={255}
                                        className="w-full rounded-xl border border-[#DDE4DC] bg-[#FAFBF8] px-4 py-3 text-sm outline-none transition focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#455349] dark:bg-[#29342D] dark:text-white dark:focus:border-[#8DB59A]"
                                    />

                                    {errors.company_name && (
                                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                            {errors.company_name}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#E9ECE5] pt-6 dark:border-[#354139] sm:flex-row sm:justify-end">
                                    <Link
                                        href={`/companies/${company.id}`}
                                        className="rounded-xl border border-[#DDE4DC] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#F2F5EF] dark:border-[#455349] dark:hover:bg-[#304037]"
                                    >
                                        Cancel
                                    </Link>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245640] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <PencilSquareIcon className="size-4" />
                                        {processing ? 'Saving...' : 'Save Changes'}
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
                                Editing Record
                            </p>

                            <h3 className="mt-3 break-words text-xl font-bold">
                                {company.company_name}
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-[#D0DED3]">
                                Make sure the updated company information is
                                accurate before saving your changes.
                            </p>

                            <div className="mt-6 border-t border-white/15 pt-5">
                                <p className="text-xs text-[#B7D0BD]">
                                    COMPANY ID
                                </p>
                                <p className="mt-2 text-2xl font-bold">
                                    #{company.id}
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}
