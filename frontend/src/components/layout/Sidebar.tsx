
import {
  AudioLines,
  BarChart3,
  LayoutDashboard,
  MessageCircle,
  Puzzle,
  Settings,
  Sparkles,
} from "lucide-react";

export type Page = "dashboard" | "conversations";

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const navigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    page: "dashboard" as Page,
  },
  {
    label: "Conversations",
    icon: MessageCircle,
    page: "conversations" as Page,
  },
];

const secondaryNavigation = [
  { label: "Voice Models", icon: AudioLines },
  { label: "Settings", icon: Settings },
  { label: "Integrations", icon: Puzzle },
  { label: "Analytics", icon: BarChart3 },
];

export default function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="flex h-screen w-64 shrink-0 flex-col border-r border-[#eeebf5] bg-white px-5 py-7">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#9278f5] to-[#6848df] text-white shadow-md">
          <AudioLines size={26} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-[#25233a]">Voxly</h1>
          <p className="text-xs text-[#89869b]">AI Voice Assistant</p>
        </div>
      </div>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[#aaa6b8]">
        Workspace
      </p>

      <nav className="space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.page;

          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.page)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-[#f0ecff] text-[#7655e8]"
                  : "text-[#777489] hover:bg-[#f8f7fc] hover:text-[#25233a]"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <p className="mb-3 mt-9 px-3 text-xs font-semibold uppercase tracking-wider text-[#aaa6b8]">
        Manage
      </p>

      <nav className="space-y-2">
        {secondaryNavigation.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#777489] transition hover:bg-[#f8f7fc] hover:text-[#25233a]"
            >
              <Icon size={19} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-[#e4f4f0] bg-[#effaf7] p-4">
        <div className="mb-3 flex items-center gap-2 text-[#36a994]">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">Voxly Pro</span>
        </div>

        <p className="text-xs leading-5 text-[#6d8290]">
          Your personal voice assistant workspace.
        </p>
      </div>
    </aside>
  );
}
