
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import DeleteUser from '@/components/delete-user';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';

import {
    AtSymbolIcon,
    CheckBadgeIcon,
    IdentificationIcon,
    UserCircleIcon,
} from '@heroicons/react/24/outline';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile settings',
        href: '/settings/profile',
    },
];

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<SharedData>().props;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: auth.user.name,
            email: auth.user.email,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        patch(route('profile.update'), {
            preserveScroll: true,
        });
    };

    const inputClassName =
        'mt-1 block w-full rounded-xl border-[#DDE3DC] bg-[#FAFBF8] text-[#202923] shadow-none placeholder:text-[#9AA39A] focus:border-[#1B4332] focus:ring-[#1B4332]/20 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF] dark:placeholder:text-[#7E8A80]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <div className="overflow-hidden rounded-[28px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="bg-[#1B4332] p-6 text-white sm:p-8">
                            <div className="flex items-start gap-4">
                                <div className="rounded-2xl bg-white/10 p-3">
                                    <UserCircleIcon className="h-7 w-7" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                        Account management
                                    </p>
                                    <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                        Profile Settings
                                    </h1>
                                    <p className="mt-2 max-w-lg text-sm leading-6 text-[#D5E2D8]">
                                        Manage your personal information and keep
                                        your account details up to date.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 sm:p-7">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <IdentificationIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-[#202923] dark:text-[#F2F4EF]">
                                        Personal information
                                    </h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Update the name and email linked to your account.
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="name"
                                        className="font-medium text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        Full name
                                    </Label>

                                    <div className="relative">
                                        <UserCircleIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#89958B]" />
                                        <Input
                                            id="name"
                                            className={`${inputClassName} pl-10`}
                                            value={data.name}
                                            onChange={(e) =>
                                                setData('name', e.target.value)
                                            }
                                            required
                                            autoComplete="name"
                                            placeholder="Enter your full name"
                                        />
                                    </div>

                                    <InputError
                                        className="mt-1"
                                        message={errors.name}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="email"
                                        className="font-medium text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        Email address
                                    </Label>

                                    <div className="relative">
                                        <AtSymbolIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#89958B]" />
                                        <Input
                                            id="email"
                                            type="email"
                                            className={`${inputClassName} pl-10`}
                                            value={data.email}
                                            onChange={(e) =>
                                                setData('email', e.target.value)
                                            }
                                            required
                                            autoComplete="username"
                                            placeholder="Enter your email address"
                                        />
                                    </div>

                                    <InputError
                                        className="mt-1"
                                        message={errors.email}
                                    />
                                </div>

                                {mustVerifyEmail &&
                                    auth.user.email_verified_at === null && (
                                        <div className="rounded-2xl border border-[#E8DDBB] bg-[#FBF7E9] p-4 dark:border-[#625637] dark:bg-[#332F21]">
                                            <div className="flex items-start gap-3">
                                                <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#9B7930]" />

                                                <div>
                                                    <p className="font-semibold text-[#6D5728] dark:text-[#E7D49A]">
                                                        Email verification required
                                                    </p>
                                                    <p className="mt-1 text-sm leading-6 text-[#817044] dark:text-[#C9B982]">
                                                        Your email address is not yet
                                                        verified. You can request a new
                                                        verification link below.
                                                    </p>

                                                    <Link
                                                        href={route('verification.send')}
                                                        method="post"
                                                        as="button"
                                                        className="mt-2 text-sm font-semibold text-[#6D5728] underline underline-offset-4 hover:text-[#1B4332] dark:text-[#E7D49A] dark:hover:text-white"
                                                    >
                                                        Resend verification email
                                                    </Link>

                                                    {status ===
                                                        'verification-link-sent' && (
                                                        <p className="mt-2 text-sm font-medium text-[#39734D] dark:text-[#A9D4B4]">
                                                            A new verification link
                                                            has been sent to your
                                                            email address.
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                <div className="flex flex-wrap items-center gap-4 border-t border-[#E9EDE7] pt-5 dark:border-[#354139]">
                                    <Button
                                        disabled={processing}
                                        className="rounded-xl bg-[#1B4332] px-6 text-white hover:bg-[#24563F] dark:bg-[#315C43] dark:hover:bg-[#3D6B50]"
                                    >
                                        {processing ? 'Saving...' : 'Save changes'}
                                    </Button>

                                    <Transition
                                        show={recentlySuccessful}
                                        enter="transition ease-in-out"
                                        enterFrom="opacity-0"
                                        leave="transition ease-in-out"
                                        leaveTo="opacity-0"
                                    >
                                        <p className="text-sm font-medium text-[#39734D] dark:text-[#A9D4B4]">
                                            Profile updated successfully.
                                        </p>
                                    </Transition>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-[28px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="border-b border-[#E9EDE7] px-5 py-5 dark:border-[#354139] sm:px-7">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B55]">
                                Account protection
                            </p>
                            <h2 className="mt-1 text-lg font-bold text-[#202923] dark:text-[#F2F4EF]">
                                Delete account
                            </h2>
                            <p className="mt-1 text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                Review the account deletion option below.
                            </p>
                        </div>

                        <div className="p-5 sm:p-7">
                            <DeleteUser />
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
