
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Gauge, Truck, Route, Wrench, FileText } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';
import { DollarSignIcon } from '../icons/DollarSignIcon';
import React from 'react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Gauge, sectionId: 'dashboard' },
  { href: '/dashboard/shipments', label: 'Shipments', icon: Truck, sectionId: 'shipments' },
  { href: '/dashboard/routes', label: 'AI Routes', icon: Route, sectionId: 'routes' },
  { href: '/dashboard/maintenance', label: 'Maintenance', icon: Wrench, sectionId: 'maintenance' },
  { href: '/dashboard/documents', label: 'Documents', icon: FileText, sectionId: 'documents' },
  { href: '/dashboard/payments', label: 'Payments', icon: DollarSignIcon, sectionId: 'payments' },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const router = useRouter();

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname.startsWith('/dashboard')) {
        const sectionId = href.split('/').pop() || 'dashboard';
        const element = document.getElementById(sectionId);
        if(element) {
            window.history.pushState(null,'',href);
            element.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        router.push(href);
    }
  };
  
  const isDashboardPage = pathname.startsWith('/dashboard');

  const checkActive = (itemPath: string) => {
    if (!isDashboardPage) return false;
    const currentSection = pathname.split('/')[2] || 'dashboard';
    const itemSection = itemPath.split('/')[2] || 'dashboard';
    return currentSection === itemSection;
  };


  return (
    <SidebarMenu>
      {navItems.map((item) => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={checkActive(item.href)}
            size="lg"
            className="text-lg py-8"
          >
            <Link href={item.href} onClick={(e) => handleNav(e, item.href)}>
              <item.icon className="h-6 w-6 text-black stroke-[2.5]" />
              <span>{t(item.label)}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
