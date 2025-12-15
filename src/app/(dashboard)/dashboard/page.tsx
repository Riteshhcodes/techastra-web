
'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import DashboardContent from './_components/dashboard-content';
import ShipmentsSection from './shipments/_components/shipments-section';
import RouteOptimizationSection from './routes/_components/route-optimization-section';
import PredictiveMaintenanceSection from './maintenance/_components/maintenance-section';
import DocumentsSection from './documents/_components/documents-section';
import PaymentsSection from './payments/_components/payments-section';

const sections = [
  'dashboard',
  'shipments',
  'routes',
  'maintenance',
  'documents',
  'payments',
];

export default function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            const newPath = `/dashboard/${sectionId === 'dashboard' ? '' : sectionId}`;
            if (pathname !== newPath) {
              window.history.replaceState(null, '', newPath);
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0,
      }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    let section = pathname.split('/')[2] || 'dashboard';
    if (!sections.includes(section)) {
      section = 'dashboard';
    }

    const element = document.getElementById(section);
    if (element) {
        isScrollingRef.current = true;
        if(scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);

        element.scrollIntoView({ behavior: 'smooth' });

        scrollTimeoutRef.current = setTimeout(() => {
            isScrollingRef.current = false;
        }, 1000);
    }
  }, [pathname]);

  return (
    <div className="flex flex-col">
        <div id="dashboard" ref={(el) => (sectionRefs.current['dashboard'] = el)}>
            <DashboardContent />
        </div>
        <div id="shipments" ref={(el) => (sectionRefs.current['shipments'] = el)}>
            <ShipmentsSection />
        </div>
        <div id="routes" ref={(el) => (sectionRefs.current['routes'] = el)}>
            <RouteOptimizationSection />
        </div>
        <div id="maintenance" ref={(el) => (sectionRefs.current['maintenance'] = el)}>
            <PredictiveMaintenanceSection />
        </div>
        <div id="documents" ref={(el) => (sectionRefs.current['documents'] = el)}>
            <DocumentsSection />
        </div>
        <div id="payments" ref={(el) => (sectionRefs.current['payments'] = el)}>
            <PaymentsSection />
        </div>
    </div>
  );
}
