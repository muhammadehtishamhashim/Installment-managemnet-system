import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ThemeProvider } from "./ThemeProvider";

export default function Layout() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <div className="flex h-screen overflow-hidden bg-background text-foreground font-sans selection:bg-emerald-500/30">
        <div className="hidden xl:flex xl:w-64 xl:flex-col xl:fixed xl:inset-y-0 z-50">
          <Sidebar />
        </div>
        
        <div className="flex flex-col flex-1 xl:pl-64 h-full">
          <Topbar />
          
          <main className="flex-1 overflow-y-auto overflow-x-hidden bg-background">
            <div className="py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto h-full">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}
