
import type { ReactNode } from "react";
import { Bell, UserRound } from "lucide-react";
import Sidebar, { type Page } from "./Sidebar";

interface MainLayoutProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
}

export default function MainLayout({
  activePage,
  onNavigate,
  children,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#f8f7fc]">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
      />

      <main className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-end gap-5 border-b border-[#eeebf5] bg-white/80 px-8">
          <button
            aria-label="Notifications"
            className="rounded-full p-2 text-[#777489] hover:bg-[#f0ecff]"
          >
            <Bell size={21} />
          </button>

          <button
            aria-label="User profile"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#9278f5] to-[#6848df] text-white"
          >
            <UserRound size={19} />
          </button>
        </header>

        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
