import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
} from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import {
    LayoutDashboard,
    Building2,
    Tags,
    Warehouse,
    Truck,
    Receipt,
} from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        title: 'Companies',
        url: '/companies',
        icon: Building2,
    },
    {
        title: 'Cargo Categories',
        url: '/cargo-categories',
        icon: Tags,
    },
    {
        title: 'Warehouse Bays',
        url: '/warehouse-bays',
        icon: Warehouse,
    },
    {
        title: 'Shipments',
        url: '/shipments',
        icon: Truck,
    },
    {
        title: 'Billing Statements',
        url: '/billing-statements',
        icon: Receipt,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <AppLogo />
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
