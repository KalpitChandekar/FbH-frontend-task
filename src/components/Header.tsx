"use client";

import * as React from "react";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, LogOut, ChevronDown, Ghost } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  const navigationItems = [
    {
      label: "About",
      sub: ["Our Mission & Vision", "Meet The Team", "FAQs"],
    },
    {
      label: "How it works",
      sub: ["Process", "Keystone Projects", "Project Archetypes"],
    },
    {
      label: "Projects",
      sub: ["All Projects", "Featured", "Completed"],
    },
    {
      label: "Species",
      sub: ["Tree Species", "Plant Database"],
    },
    {
      label: "Get involved",
      sub: ["Volunteer", "Partner With Us", "Events"],
    },
    {
      label: "Plant for a cause",
      sub: ["Donate", "Corporate Gifting"],
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-20 px-4 sm:px-8">
        {/* Logo */}
        <Image
          src="/images/logo3.png"
          alt="logo"
          width={57}
          height={46}
          priority
        />

        {/* Desktop Nav */}
        <div className="hidden sm:flex items-center gap-14">
          <NavigationMenu>
            <NavigationMenuList>
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuTrigger className="uppercase text-xs font-bold rounded-none">
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-2 p-4 w-[200px]">
                      {item.sub.map((sub) => (
                        <li key={sub}>
                          <NavigationMenuLink
                            className="block px-2 py-1 text-sm rounded-md hover:bg-gray-100"
                            href="#"
                          >
                            {sub}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
              <NavigationMenuItem>
                <NavigationMenuLink
                  href="#"
                  className="uppercase text-xs font-bold px-3 py-2 hover:bg-gray-100 rounded-md"
                >
                  Contact us
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-2 items-center justify-center px-2 py-1 border border-[#E4E4E4] rounded-sm hover:bg-gray-100 cursor-pointer transition">
              <Image src="/images/flag.png" alt="dots" width={24} height={24} />
              <ChevronDown />
            </div>

            <Button className="uppercase text-xs font-bold text-black hover:shadow-xl">
              login
            </Button>
          </div>
        </div>

        {/* Mobile Nav (Sheet) */}
        <div className="sm:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className="p-2">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[250px] p-4">
              <Image
                src="/images/logo.png"
                alt="logo"
                width={40}
                height={32}
                className="mb-6"
              />
              <nav className="flex flex-col gap-2">
                {navigationItems.map((item) => (
                  <div key={item.label}>
                    <p className="font-semibold mb-1">{item.label}</p>
                    <ul className="pl-4 space-y-1">
                      {item.sub.map((sub) => (
                        <li key={sub}>
                          <a
                            href="#"
                            className="block text-sm text-gray-600 hover:text-gray-900"
                          >
                            {sub}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <a
                  href="#"
                  className="mt-4 block px-2 py-2 text-sm font-medium hover:bg-gray-100 rounded-md"
                >
                  Contact us
                </a>
              </nav>

              <div className="border-t mt-4 pt-4">
                <button className="w-full flex items-center gap-2 text-red-600 hover:bg-red-50 px-2 py-2 rounded-md">
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
