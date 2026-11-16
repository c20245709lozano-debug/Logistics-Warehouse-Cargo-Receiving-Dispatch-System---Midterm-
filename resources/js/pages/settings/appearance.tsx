
import { Head } from '@inertiajs/react';
import {
    SwatchIcon,
    SunIcon,
} from '@heroicons/react/24/outline';

import AppearanceTabs from '@/components/appearance-tabs';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Appearance settings',
        href: '/settings/appearance',
    },
];

export default function Appearance() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appearance settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <div className="overflow-hidden rounded-[28px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="relative overflow-hidden bg-[#1B4332] p-6 text-white sm:p-8">
                            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[25px] border-white/5" />
                            <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-white/5" />

                            <div className="relative flex items-start gap-4">
                                <div className="rounded-2xl bg-white/10 p-3">
                                    <SwatchIcon className="h-7 w-7" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                        Personalization
                                    </p>
                                    <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                        Appearance Settings
                                    </h1>
                                    <p className="mt-2 max-w-lg text-sm leading-6 text-[#D5E2D8]">
                                        Customize how your workspace looks and choose the
                                        appearance that feels comfortable for you.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 sm:p-7">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <SunIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-[#202923] dark:text-[#F2F4EF]">
                                        Display preferences
                                    </h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Select your preferred color theme.
                                    </p>
                                </div>
                            </div>

                            <AppearanceTabs />
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
