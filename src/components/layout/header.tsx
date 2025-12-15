import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/layout/user-nav";

type HeaderProps = {
    title: string;
    description?: string;
};

export function Header({ title, description }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">{title}</h1>
        {description && (
            <p className="hidden text-sm text-muted-foreground md:block">{description}</p>
        )}
      </div>
      <UserNav />
    </header>
  );
}
