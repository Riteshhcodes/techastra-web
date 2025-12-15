'use client';

import { usePathname } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { GaugeIcon } from '@/components/icons/GaugeIcon';
import { TruckIcon } from '@/components/icons/TruckIcon';
import { RouteIcon } from '@/components/icons/RouteIcon';
import { WrenchIcon } from '@/components/icons/WrenchIcon';
import { FileTextIcon } from '@/components/icons/FileTextIcon';
import { DollarSignIcon } from '@/components/icons/DollarSignIcon';
import Link from 'next/link';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: GaugeIcon },
  { href: '/dashboard/shipments', label: 'Shipments', icon: TruckIcon },
  { href: '/dashboard/routes', label: 'AI Routes', icon: RouteIcon },
  { href: '/dashboard/maintenance', label: 'Maintenance', icon: WrenchIcon },
  { href: '/dashboard/documents', label: 'Documents', icon: FileTextIcon },
  { href: '/dashboard/payments', label: 'Payments', icon: DollarSignIcon },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <Link href={item.href} passHref legacyBehavior>
            <SidebarMenuButton
              isActive={pathname === item.href}
              className="text-base"
              asChild
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
