
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    ArchiveBoxIcon,
    CurrencyDollarIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
    EyeIcon,
} from '@heroicons/react/24/outline';

type Category = {
    id: number;
    category_name: string;
    daily_storage_rate: string | number;
};

type PageLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type PaginatedCategories = {
    data: Category[];
    links: PageLink[];
    total: number;
    current_page: number;
    last_page: number;
};

type Props = {
    categories: PaginatedCategories;
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Cargo Categories', href: '/cargo-categories' },
];

export default function CargoCategoriesIndex({ categories }: Props) {
    function deleteCategory(category: Category) {
        if (
            window.confirm(
                `Delete "${category.category_name}"? This cannot be undone.`,
            )
        ) {
            router.delete(`/cargo-categories/${category.id}`, {
                preserveScroll: true,
            });
        }
    }

    const cardClass =
        'min-w-0 rounded-2xl border border-[#E5E7DF] bg-white p-4 shadow-sm dark:border-[#303A33] dark:bg-[#202923]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cargo Categories" />

            <main className="min-h-screen w-full min-w-0 overflow-x-hidden bg-[#F7F7F2] p-3 text-[#202923] dark:bg-[#171C19] dark:text-[#F2F4EF] sm:p-5 lg:p-6">
                <div className="mx-auto w-full min-w-0 max-w-[1600px] space-y-5">

                    {/* Header */}
                    <header className="relative min-w-0 overflow-hidden rounded-[24px] bg-[#1B4332] p-5 text-white sm:p-6">
                        <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/5" />

                        <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-4">
                            <div className="min-w-0">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                    Inventory management
                                </p>

                                <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                    Cargo Categories
                                </h1>

                                <p className="mt-2 text-sm text-[#D5E2D8]">
                                    Manage cargo types and daily storage rates.
                                </p>
                            </div>

                            <Link
                                href="/cargo-categories/create"
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F7F7F2] px-4 py-2.5 text-sm font-bold text-[#1B4332] transition hover:bg-white"
                            >
                                <PlusIcon className="h-4 w-4" />
                                Add Category
                            </Link>
                        </div>
                    </header>

                    {/* Summary */}
                    <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className={cardClass}>
                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-[#EDF3EE] p-3 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <ArchiveBoxIcon className="h-5 w-5" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Records
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tabular-nums">
                                {categories.total}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Total cargo categories
                            </p>
                        </div>

                        <div className={cardClass}>
                            <div className="flex items-center justify-between">
                                <div className="rounded-xl bg-[#F5F0DF] p-3 text-[#92732D] dark:bg-[#393421] dark:text-[#E4CF8B]">
                                    <CurrencyDollarIcon className="h-5 w-5" />
                                </div>

                                <span className="text-xs font-semibold uppercase tracking-wider text-[#89958B]">
                                    Storage
                                </span>
                            </div>

                            <p className="mt-4 text-3xl font-bold tabular-nums">
                                {categories.data.length}
                            </p>

                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Categories on this page
                            </p>
                        </div>
                    </section>

                    {/* Category Table */}
                    <section className="min-w-0 overflow-hidden rounded-[24px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E9EDE7] px-4 py-4 dark:border-[#354139] sm:px-5">
                            <div>
                                <h2 className="font-bold">
                                    Category Records
                                </h2>

                                <p className="mt-1 text-xs text-[#7A827B] dark:text-[#AAB4AC]">
                                    Manage your registered cargo types.
                                </p>
                            </div>

                            <span className="rounded-full bg-[#EDF3EE] px-3 py-1.5 text-xs font-semibold text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                {categories.total} total
                            </span>
                        </div>

                        <div className="w-full min-w-0">
                            <table className="w-full table-fixed text-left text-xs sm:text-sm">
                                <thead className="bg-[#F1F4EF] text-xs uppercase tracking-wider text-[#58665B] dark:bg-[#29342C] dark:text-[#C6D0C7]">
                                    <tr>
                                        <th className="w-[12%] px-2 py-3 sm:px-4">ID</th>
                                        <th className="w-[38%] px-2 py-3 sm:px-4">Category Name</th>
                                        <th className="w-[27%] px-2 py-3 sm:px-4">Daily Rate</th>
                                        <th className="w-[23%] px-2 py-3 sm:px-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-[#E9EDE7] dark:divide-[#354139]">
                                    {categories.data.length === 0 ? (
                                        <tr>
                                            <td
                                                colSpan={4}
                                                className="px-4 py-12 text-center text-sm text-[#7A827B] dark:text-[#AAB4AC]"
                                            >
                                                No categories yet. Click Add Category to create one.
                                            </td>
                                        </tr>
                                    ) : (
                                        categories.data.map((category) => (
                                            <tr
                                                key={category.id}
                                                className="transition-colors hover:bg-[#F8F9F5] dark:hover:bg-[#263129]"
                                            >
                                                <td className="break-words px-2 py-3 font-semibold text-[#1B4332] dark:text-[#C6D9CC] sm:px-4">
                                                    #{category.id}
                                                </td>

                                                <td className="break-words px-2 py-3 font-semibold sm:px-4">
                                                    {category.category_name}
                                                </td>

                                                <td className="break-words px-2 py-3 tabular-nums sm:px-4">
                                                    ₱{Number(category.daily_storage_rate).toFixed(2)}
                                                </td>

                                                <td className="px-2 py-3 sm:px-4">
                                                    <div className="flex flex-wrap items-center gap-1">
                                                        <Link
                                                            href={`/cargo-categories/${category.id}`}
                                                            title="View category"
                                                            className="rounded-lg p-1.5 text-[#1B4332] transition hover:bg-[#EDF3EE] dark:text-[#C6D9CC] dark:hover:bg-[#2C3B31]"
                                                        >
                                                            <EyeIcon className="h-4 w-4" />
                                                        </Link>

                                                        <Link
                                                            href={`/cargo-categories/${category.id}/edit`}
                                                            title="Edit category"
                                                            className="rounded-lg p-1.5 text-[#39734D] transition hover:bg-[#EAF2EB] dark:text-[#A9D4B4] dark:hover:bg-[#293B2D]"
                                                        >
                                                            <PencilSquareIcon className="h-4 w-4" />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => deleteCategory(category)}
                                                            title="Delete category"
                                                            className="rounded-lg p-1.5 text-[#A34D45] transition hover:bg-[#F8EDEA] dark:text-[#E6A49C] dark:hover:bg-[#3B2927]"
                                                        >
                                                            <TrashIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {categories.last_page > 1 && (
                            <nav
                                aria-label="Category pagination"
                                className="flex flex-wrap gap-2 border-t border-[#E9EDE7] px-4 py-4 dark:border-[#354139] sm:px-5"
                            >
                                {categories.links.map((link, index) => (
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
                    </section>
                </div>
            </main>
        </AppLayout>
    );
}
