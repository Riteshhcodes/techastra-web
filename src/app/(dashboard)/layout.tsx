

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons/Logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { LanguageProvider } from "@/context/language-context";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <SidebarProvider>
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-[auto_1fr] bg-cover bg-center bg-no-repeat">
          <Sidebar className="lg:border-r bg-background/80 backdrop-blur-sm" side="left" collapsible="icon">
            <SidebarHeader className="flex items-center gap-2 border-b p-4">
              <Logo className="h-8 w-8" />
              <h2 className="text-xl font-bold tracking-tight text-primary">
                TechAstra
              </h2>
            </SidebarHeader>
            <SidebarContent className="p-2">
              <SidebarNav />
            </SidebarContent>
            <SidebarFooter className="p-4 border-t">
              {/* Can add footer content here */}
            </SidebarFooter>
          </Sidebar>
          <main className="flex flex-col bg-background/60">
              {children}
          </main>
        </div>
      </SidebarProvider>
    </LanguageProvider>
  );
}
