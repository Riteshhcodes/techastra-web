"use client";

import { useContext } from 'react';
import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserNav } from "@/components/layout/user-nav";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Globe }s from "lucide-react";
import { LanguageContext, languages } from '@/context/language-context';

type HeaderProps = {
    title: string;
    description?: string;
};

function LanguageSelector() {
    const { setLanguage } = useContext(LanguageContext);
  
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
            <DropdownMenuItem key={lang.code} onSelect={() => setLanguage(lang.code)}>
              {lang.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
}

export function Header({ title, description }: HeaderProps) {
  const { translations } = useContext(LanguageContext);
  const translatedTitle = translations[title] || title;

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <div className="flex-1">
        <h1 className="text-xl font-bold tracking-tight md:text-2xl text-foreground">{translatedTitle}</h1>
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
