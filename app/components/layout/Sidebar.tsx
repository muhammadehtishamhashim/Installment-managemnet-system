import { Link, useLocation } from "react-router";
import { LayoutDashboard, Smartphone, FileText, Settings, LogOut, Bell, Search, Menu } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar() {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "IMEI Tracking", href: "/imei", icon: Smartphone },
    { name: "Installments", href: "/installments", icon: FileText },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex h-full w-64 flex-col bg-card border-r border-border text-card-foreground">
      <div className="flex h-16 items-center px-6 border-b border-border bg-background/50">
        <Smartphone className="h-6 w-6 text-emerald-500 mr-3" />
        <span className="text-lg font-bold text-foreground tracking-wide">
          InstaManage
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
        <div className="mb-4 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Main Menu
        </div>
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || (item.href !== "/" && location.pathname.startsWith(item.href));
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                isActive
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon
                className={cn(
                  "mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200",
                  isActive ? "text-emerald-500 dark:text-emerald-400" : "text-muted-foreground group-hover:text-accent-foreground"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border bg-background/30">
        <button className="flex w-full items-center px-3 py-2.5 text-sm font-medium text-destructive/80 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors duration-200">
          <LogOut className="mr-3 h-5 w-5" aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
