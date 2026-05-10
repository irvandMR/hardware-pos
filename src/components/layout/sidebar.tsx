"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Package, Receipt, ShoppingCart, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  { name: "New Sale", href: "/dashboard/pos", icon: ShoppingCart },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Inventory", href: "/dashboard/inventory", icon: Package },
  { name: "Sales History", href: "/dashboard/sales", icon: Receipt },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-border-custom bg-surface p-4">
      <div className="mb-8 flex h-16 items-center border-b border-border-custom px-2">
        <h1 className="text-xl font-bold tracking-tight text-text-main">HardwarePOS</h1>
      </div>

      <nav className="flex flex-1 flex-col space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary-50 text-primary-700"
                  : "text-text-sec hover:bg-surface-raised hover:text-text-main"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-[18px] w-[18px] flex-shrink-0 transition-colors",
                  isActive ? "text-primary-600" : "text-text-mut group-hover:text-text-main"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col space-y-2 border-t border-border-custom pt-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="group flex w-full items-center rounded-md px-3 py-2 text-sm font-medium text-text-sec transition-colors hover:bg-surface-raised hover:text-text-main"
        >
          {theme === "dark" ? (
            <Sun className="mr-3 h-[18px] w-[18px] text-text-mut group-hover:text-text-main" />
          ) : (
            <Moon className="mr-3 h-[18px] w-[18px] text-text-mut group-hover:text-text-main" />
          )}
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
        <div className="flex items-center rounded-md px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
            OP
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-text-main">Owner</p>
          </div>
          <button className="ml-auto text-text-mut hover:text-text-main">
            <LogOut className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
