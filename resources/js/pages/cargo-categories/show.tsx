import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

type Category = {
    id: number;
    category_name: string;
    daily_storage_rate: string | number;
};

type Props = {
    category: Category;
};

function money(value: number | string) {
    return Number(value).toLocaleString('en-PH', {
        style: 'currency',
        currency: 'PHP',
    });
}

export default function CargoCategoryShow({ category }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Cargo Categories', href: '/cargo-categories' },
        {
            title: category.category_name,
            href: `/cargo-categories/${category.id}`,
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Category: ${category.category_name}`} />

            <main className="min-h-screen min-w-0 overflow-x-hidden bg-[#F7F7F2] px-4 py-6 text-[#171C19] dark:bg-[#171C19] dark:text-[#F7F7F2] sm:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-5xl">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6C806F] dark:text-[#A2B3A3]">
                                Cargo Management
                            </p>
                            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                Category Details
                            </h1>
                            <p className="mt-2 text-sm text-[#69736B] dark:text-[#AAB4AA]">
                                View the information for this cargo category.
                            </p>
                        </div>

                        <Link
                            href="/cargo-categories"
                            className="rounded-xl border border-[#D9DED7] px-4 py-2.5 text-sm font-semibold text-[#35483A] transition hover:bg-[#EAEDE6] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                        >
                            ← Back to Categories
                        </Link>
                    </div>

                    <div className="grid min-w-0 gap-5 lg:grid-cols-[1.3fr_0.7fr]">
                        <section className="overflow-hidden rounded-2xl border border-[#E1E5DE] bg-white shadow-sm dark:border-[#354139] dark:bg-[#202923]">
                            <div className="bg-[#1B4332] p-6 text-white sm:p-8">
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C5D7C7]">
                                    Cargo Category · #{category.id}
                                </p>
                                <h2 className="mt-3 break-words text-2xl font-bold sm:text-3xl">
                                    {category.category_name}
                                </h2>
                                <p className="mt-2 text-sm text-[#D6E2D6]">
                                    Category information and storage pricing.
                                </p>
                            </div>

                            <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
                                <div className="rounded-xl border border-[#E6EAE3] bg-[#F7F7F2] p-5 dark:border-[#39443D] dark:bg-[#26332A]">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#778178] dark:text-[#AAB4AA]">
                                        Category ID
                                    </p>
                                    <p className="mt-2 text-2xl font-bold tabular-nums">
                                        #{category.id}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#E6EAE3] bg-[#F7F7F2] p-5 dark:border-[#39443D] dark:bg-[#26332A]">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-[#778178] dark:text-[#AAB4AA]">
                                        Daily Storage Rate
                                    </p>
                                    <p className="mt-2 break-words text-2xl font-bold tabular-nums text-[#1B4332] dark:text-[#B8D2BB]">
                                        {money(category.daily_storage_rate)}
                                    </p>
                                    <p className="mt-1 text-xs text-[#778178] dark:text-[#AAB4AA]">
                                        Per day
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 border-t border-[#E8EBE5] p-6 dark:border-[#39443D] sm:flex-row sm:justify-end sm:p-8">
                                <Link
                                    href="/cargo-categories"
                                    className="rounded-xl border border-[#D9DED7] px-5 py-3 text-center text-sm font-semibold text-[#35483A] transition hover:bg-[#F2F4EF] dark:border-[#39443D] dark:text-[#DCE5DB] dark:hover:bg-[#26332A]"
                                >
                                    Back to List
                                </Link>

                                <Link
                                    href={`/cargo-categories/${category.id}/edit`}
                                    className="rounded-xl bg-[#1B4332] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#24563F]"
                                >
                                    Edit Category
                                </Link>
                            </div>
                        </section>

                        <aside className="h-fit rounded-2xl border border-[#E1E5DE] bg-white p-6 shadow-sm dark:border-[#354139] dark:bg-[#202923] sm:p-7">
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6C806F] dark:text-[#A2B3A3]">
                                Rate Information
                            </p>
                            <h3 className="mt-3 text-lg font-bold">
                                Storage Pricing
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-[#69736B] dark:text-[#AAB4AA]">
                                This rate represents the daily storage charge
                                assigned to shipments under this cargo category.
                            </p>

                            <div className="mt-6 rounded-xl bg-[#EEF2EB] p-5 dark:bg-[#26332A]">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#6C806F] dark:text-[#A2B3A3]">
                                    Current Daily Rate
                                </p>
                                <p className="mt-2 text-2xl font-bold text-[#1B4332] dark:text-[#B8D2BB]">
                                    {money(category.daily_storage_rate)}
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>
        </AppLayout>
    );
}