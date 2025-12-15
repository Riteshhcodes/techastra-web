import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/icons/Logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen lg:grid lg:grid-cols-[auto_1fr] bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://images.unsplash.com/photo-1593902642139-3a89073c681a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')"}}>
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
        <main className="flex flex-col">
            {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
