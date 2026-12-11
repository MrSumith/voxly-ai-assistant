
import {
  Activity,
  Clock3,
  MessageCircle,
  Play,
  Smile,
  MoreVertical,
  Mic,
} from "lucide-react";

const sessions = [
  { id: 1, title: "Morning conversation", duration: "01:32", date: "Today, 10:30 AM", color: "purple" },
  { id: 2, title: "Learning session", duration: "02:08", date: "Yesterday, 09:15 AM", color: "blue" },
  { id: 3, title: "Quick question", duration: "00:45", date: "Dec 9, 04:42 PM", color: "teal" },
];

const stats = [
  { label: "Conversations", value: "128", icon: MessageCircle, color: "purple" },
  { label: "Talk Time", value: "2.4h", icon: Clock3, color: "teal" },
  { label: "Satisfaction", value: "98%", icon: Smile, color: "blue" },
];

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-[1500px]">
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#25233a]">
          AI Voice Assistant
        </h2>
        <p className="mt-2 text-[#89869b]">
          Natural conversations, endless possibilities.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.65fr_1fr]">
        <div className="space-y-6">
          <section className="overflow-hidden rounded-3xl border border-[#eeebf5] bg-white shadow-sm">
            <div className="flex items-center justify-between px-7 pt-6">
              <h3 className="font-semibold text-[#25233a]">
                Live Voice Output
              </h3>
              <span className="flex items-center gap-2 rounded-full bg-[#effaf7] px-3 py-1.5 text-xs font-medium text-[#299e8a]">
                <span className="h-2 w-2 rounded-full bg-[#39b9a5]" />
                Ready
              </span>
            </div>

            <div className="relative flex h-64 items-center justify-center overflow-hidden px-8">
              <div className="absolute inset-x-8 top-1/2 h-px bg-[#eeebf5]" />

              <div className="flex items-center justify-center gap-1.5">
                {Array.from({ length: 39 }).map((_, index) => {
                  const height =
                    12 + Math.abs(Math.sin(index * 0.65)) * 72;

                  return (
                    <span
                      key={index}
                      className="w-1.5 rounded-full bg-gradient-to-b from-[#9a83f4] to-[#6d50df]"
                      style={{ height: `${height}px` }}
                    />
                  );
                })}
              </div>

              <button
                aria-label="Microphone - voice interaction will be enabled in a later milestone"
                disabled
                className="absolute z-10 flex h-24 w-24 cursor-not-allowed items-center justify-center rounded-full border-[10px] border-[#f0ecff] bg-[#7655e8] text-white shadow-xl"
              >
                <Mic size={34} />
              </button>
            </div>

            <div className="grid grid-cols-3 border-t border-[#f0edf5] px-5 py-5">
              {stats.map((stat) => {
                const Icon = stat.icon;

                const iconStyle = {
                  purple: "bg-[#f0ecff] text-[#7655e8]",
                  teal: "bg-[#e8f8f4] text-[#39a994]",
                  blue: "bg-[#eaf3ff] text-[#5b9bd8]",
                }[stat.color];

                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-center gap-3 border-r border-[#f0edf5] last:border-0"
                  >
                    <div className={`hidden rounded-xl p-3 sm:block ${iconStyle}`}>
                      <Icon size={21} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-[#25233a]">
                        {stat.value}
                      </p>
                      <p className="text-xs text-[#89869b]">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-[#eeebf5] bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-[#25233a]">
                Recent Voice Sessions
              </h3>
              <button className="text-sm font-medium text-[#7655e8] hover:underline">
                View all
              </button>
            </div>

            <div className="divide-y divide-[#f0edf5]">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center gap-4 py-4"
                >
                  <button
                    aria-label={`Play ${session.title}`}
                    className="rounded-full bg-[#f0ecff] p-3 text-[#7655e8]"
                  >
                    <Play size={16} fill="currentColor" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#39364d]">
                      {session.title}
                    </p>
                    <p className="mt-1 text-xs text-[#9894a7]">
                      {session.date}
                    </p>
                  </div>

                  <span className="hidden text-sm text-[#89869b] sm:block">
                    {session.duration}
                  </span>

                  <button
                    aria-label="More session options"
                    className="rounded-lg p-2 text-[#89869b] hover:bg-[#f8f7fc]"
                  >
                    <MoreVertical size={18} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-3xl border border-[#eeebf5] bg-white p-6 shadow-sm">
            <h3 className="mb-5 font-semibold text-[#25233a]">
              Language
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {[
                ["🇺🇸", "English"],
                ["🇪🇸", "Español"],
                ["🇫🇷", "Français"],
                ["🇯🇵", "日本語"],
              ].map(([flag, language], index) => (
                <button
                  key={language}
                  disabled
                  className={`flex items-center gap-2 rounded-xl border p-4 text-sm ${
                    index === 0
                      ? "border-[#7655e8] bg-[#f8f6ff] text-[#7655e8]"
                      : "border-[#eeebf5] text-[#777489]"
                  }`}
                >
                  <span className="text-xl">{flag}</span>
                  <span>{language}</span>
                  {index === 0 && (
                    <span className="ml-auto text-xs">✓</span>
                  )}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#9894a7]">
              Language selection will be enabled in a later phase.
            </p>
          </section>

          <section className="rounded-3xl border border-[#eeebf5] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-[#25233a]">
                Conversation preview
              </h3>
              <Activity size={18} className="text-[#39b9a5]" />
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7655e8] text-white">
                  <Activity size={17} />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-[#f0ecff] p-4 text-sm leading-6 text-[#39364d]">
                  Hello! How can I help you today?
                </div>
              </div>

              <div className="ml-8 rounded-2xl rounded-tr-sm bg-[#e8f8f4] p-4 text-sm leading-6 text-[#286e64]">
                Can you help me plan a trip?
              </div>

              <div className="flex gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7655e8] text-white">
                  <Activity size={17} />
                </div>
                <div className="rounded-2xl rounded-tl-sm bg-[#f0ecff] p-4 text-sm leading-6 text-[#39364d]">
                  Absolutely! Let's plan something memorable.
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
