
'use client';

import { usePathname } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Gauge, Truck, Route, Wrench, FileText } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { DollarSignIcon } from '../icons/DollarSignIcon';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Gauge },
  { href: '/dashboard/shipments', label: 'Shipments', icon: Truck },
  { href: '/dashboard/routes', label: 'AI Routes', icon: Route },
  { href: '/dashboard/maintenance', label: 'Maintenance', icon: Wrench },
  { href: '/dashboard/documents', label: 'Documents', icon: FileText },
  { href: '/dashboard/payments', label: 'Payments', icon: DollarSignIcon },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === item.href}
            size="lg"
            className="text-lg py-8"
          >
            <Link href={item.href}>
              <item.icon className="h-6 w-6 text-black stroke-[2.5]" />
              <span>{t(item.label)}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
