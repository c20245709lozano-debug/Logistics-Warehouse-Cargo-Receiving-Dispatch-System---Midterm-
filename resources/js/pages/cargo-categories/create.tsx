import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type CategoryForm = {
    category_name: string;
    daily_storage_rate: string;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Cargo Categories', href: '/cargo-categories' },
    { title: 'Add Category', href: '/cargo-categories/create' },
];

export default function CreateCargoCategory() {
    const { data, setData, post, processing, errors } =
        useForm<CategoryForm>({
            category_name: '',
            daily_storage_rate: '0',
        });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        post('/cargo-categories');
    }

    const inputClass =
        'mt-2 w-full rounded-xl border border-[#D9DED7] bg-white px-4 py-3 text-sm text-[#171C19] outline-none transition placeholder:text-[#929A91] focus:border-[#1B4332] focus:ring-2 focus:ring-[#1B4332]/10 dark:border-[#39443D] dark:bg-[#202923] dark:text-[#F7F7F2] dark:placeholder:text-[#89948B]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Add Cargo Category" />

            <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#F7F7F2] px-4 py-6 text-[#171C19] dark:bg-[#171C19] dark:text-[#F7F7F2] sm:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-4xl">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6C806F] dark:text-[#A2B3A3]">
                                Cargo Management
                            </p>
                            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                Add Cargo Category
                            </h1>
                            <p className="mt-2 text-sm text-[#69736B] dark:text-[#AAB4AA]">
                                Register a cargo type and its daily storage rate.
                            </p>
                        </div>

                        <Link
                            href="/cargo-categories"
                            className="rounded-xl border border-[#D9DED7] px-4 py-2.5 text-sm font-semibold text-[#35483A] transition hover:bg-[#EAEDE6] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                        >
                            ← Back to Categories
                        </Link>
                    </div>

                    <section className="overflow-hidden rounded-2xl border border-[#E1E5DE] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                        <div className="bg-[#1B4332] px-6 py-6 text-white sm:px-8">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5D7C7]">
                                New Category
                            </p>
                            <h2 className="mt-2 text-xl font-bold">
                                Category Information
                            </h2>
                            <p className="mt-1 text-sm text-[#D6E2D6]">
                                Enter the details for the new cargo category.
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-6 p-6 sm:p-8">
                            <div>
                                <label
                                    htmlFor="category_name"
                                    className="block text-sm font-semibold text-[#35483A] dark:text-[#DCE5DB]"
                                >
                                    Category Name
                                </label>
                                <input
                                    id="category_name"
                                    type="text"
                                    value={data.category_name}
                                    onChange={(event) =>
                                        setData('category_name', event.target.value)
                                    }
                                    maxLength={255}
                                    required
                                    placeholder="e.g. General Cargo"
                                    className={inputClass}
                                />
                                {errors.category_name && (
                                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                        {errors.category_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="daily_storage_rate"
                                    className="block text-sm font-semibold text-[#35483A] dark:text-[#DCE5DB]"
                                >
                                    Daily Storage Rate
                                </label>
                                <input
                                    id="daily_storage_rate"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={data.daily_storage_rate}
                                    onChange={(event) =>
                                        setData(
                                            'daily_storage_rate',
                                            event.target.value,
                                        )
                                    }
                                    required
                                    className={inputClass}
                                />
                                {errors.daily_storage_rate && (
                                    <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                                        {errors.daily_storage_rate}
                                    </p>
                                )}
                                <p className="mt-2 text-xs text-[#7A847B] dark:text-[#AAB4AA]">
                                    Enter the storage charge per day in Philippine pesos (PHP).
                                </p>
                            </div>

                            <div className="flex flex-col-reverse gap-3 border-t border-[#E8EBE5] pt-6 dark:border-[#39443D] sm:flex-row sm:justify-end">
                                <Link
                                    href="/cargo-categories"
                                    className="rounded-xl border border-[#D9DED7] px-5 py-3 text-center text-sm font-semibold text-[#35483A] transition hover:bg-[#F2F4EF] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#24563F] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Saving...' : 'Save Category'}
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}