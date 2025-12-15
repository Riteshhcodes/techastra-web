"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/layout/user-nav";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

type HeaderProps = {
    title: string;
    description?: string;
};

function LanguageSelector() {
    // In a real app, you'd use a state management solution
    // to handle the selected language and translations.
    const languages = [
      { code: 'en', name: 'English' },
      { code: 'hi', name: 'हिन्दी' },
      { code: 'pa', name: 'ਪੰਜਾਬੀ' },
      { code: 'ta', name: 'தமிழ்' },
      { code: 'te', name: 'తెలుగు' },
      { code: 'mr', name: 'मराठी' },
    ];
  
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <Globe className="h-5 w-5" />
            <span className="sr-only">Select language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {languages.map((lang) => (
            <DropdownMenuItem key={lang.code} onSelect={() => console.log(`Language changed to ${lang.name}`)}>
              {lang.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
}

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
      <div className="flex items-center gap-2">
        <LanguageSelector />
        <UserNav />
      </div>
    </header>
  );
}
