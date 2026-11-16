
import InputError from '@/components/input-error';
import AppLayout from '@/layouts/app-layout';
import SettingsLayout from '@/layouts/settings/layout';
import { type BreadcrumbItem } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import {
    KeyIcon,
    LockClosedIcon,
    ShieldCheckIcon,
} from '@heroicons/react/24/outline';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Password settings',
        href: '/settings/password',
    },
];

export default function Password() {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword: FormEventHandler = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current?.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    const inputClassName =
        'mt-1 block w-full rounded-xl border-[#DDE3DC] bg-[#FAFBF8] text-[#202923] shadow-none placeholder:text-[#9AA39A] focus:border-[#1B4332] focus:ring-[#1B4332]/20 dark:border-[#3B473F] dark:bg-[#171F19] dark:text-[#F2F4EF] dark:placeholder:text-[#7E8A80]';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Password settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <div className="overflow-hidden rounded-[28px] border border-[#E5E7DF] bg-white shadow-sm dark:border-[#303A33] dark:bg-[#202923]">
                        <div className="bg-[#1B4332] p-6 text-white sm:p-8">
                            <div className="flex items-start gap-4">
                                <div className="rounded-2xl bg-white/10 p-3">
                                    <KeyIcon className="h-7 w-7" />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6D9CC]">
                                        Account security
                                    </p>
                                    <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                                        Password Settings
                                    </h1>
                                    <p className="mt-2 max-w-lg text-sm leading-6 text-[#D5E2D8]">
                                        Keep your account secure by regularly updating
                                        your password.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="p-5 sm:p-7">
                            <div className="mb-7 flex items-center gap-3">
                                <div className="rounded-xl bg-[#EDF3EE] p-2.5 text-[#1B4332] dark:bg-[#2C3B31] dark:text-[#C6D9CC]">
                                    <ShieldCheckIcon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-[#202923] dark:text-[#F2F4EF]">
                                        Update your password
                                    </h2>
                                    <p className="text-sm text-[#7A827B] dark:text-[#AAB4AC]">
                                        Enter your current password and choose a new one.
                                    </p>
                                </div>
                            </div>

                            <form onSubmit={updatePassword} className="space-y-5">
                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="current_password"
                                        className="font-medium text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        Current password
                                    </Label>

                                    <Input
                                        id="current_password"
                                        ref={currentPasswordInput}
                                        value={data.current_password}
                                        onChange={(e) =>
                                            setData('current_password', e.target.value)
                                        }
                                        type="password"
                                        className={inputClassName}
                                        autoComplete="current-password"
                                        placeholder="Enter your current password"
                                    />

                                    <InputError message={errors.current_password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="password"
                                        className="font-medium text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        New password
                                    </Label>

                                    <Input
                                        id="password"
                                        ref={passwordInput}
                                        value={data.password}
                                        onChange={(e) =>
                                            setData('password', e.target.value)
                                        }
                                        type="password"
                                        className={inputClassName}
                                        autoComplete="new-password"
                                        placeholder="Enter your new password"
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label
                                        htmlFor="password_confirmation"
                                        className="font-medium text-[#37433A] dark:text-[#DCE5DD]"
                                    >
                                        Confirm new password
                                    </Label>

                                    <Input
                                        id="password_confirmation"
                                        value={data.password_confirmation}
                                        onChange={(e) =>
                                            setData(
                                                'password_confirmation',
                                                e.target.value,
                                            )
                                        }
                                        type="password"
                                        className={inputClassName}
                                        autoComplete="new-password"
                                        placeholder="Re-enter your new password"
                                    />

                                    <InputError
                                        message={errors.password_confirmation}
                                    />
                                </div>

                                <div className="flex flex-wrap items-center gap-4 border-t border-[#E9EDE7] pt-5 dark:border-[#354139]">
                                    <Button
                                        disabled={processing}
                                        className="rounded-xl bg-[#1B4332] px-6 text-white hover:bg-[#24563F] dark:bg-[#315C43] dark:hover:bg-[#3D6B50]"
                                    >
                                        <LockClosedIcon className="mr-2 h-4 w-4" />
                                        {processing ? 'Saving...' : 'Save password'}
                                    </Button>

                                    <Transition
                                        show={recentlySuccessful}
                                        enter="transition ease-in-out"
                                        enterFrom="opacity-0"
                                        leave="transition ease-in-out"
                                        leaveTo="opacity-0"
                                    >
                                        <p className="text-sm font-medium text-[#39734D] dark:text-[#A9D4B4]">
                                            Password updated successfully.
                                        </p>
                                    </Transition>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
