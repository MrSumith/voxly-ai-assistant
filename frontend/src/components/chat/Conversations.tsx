
import { MessageCircle, Search, Plus, MoreHorizontal } from "lucide-react";
import { mockConversations } from "../../data/mockdata";

export default function Conversations() {
  const conversation = mockConversations[0];

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="mb-7">
        <h2 className="text-3xl font-bold text-[#25233a]">
          Conversations
        </h2>
        <p className="mt-2 text-[#89869b]">
          Continue your conversations with Voxly.
        </p>
      </div>

      <div className="grid min-h-[650px] grid-cols-1 overflow-hidden rounded-3xl border border-[#eeebf5] bg-white shadow-sm lg:grid-cols-[300px_1fr]">
        <aside className="border-b border-[#eeebf5] p-5 lg:border-b-0 lg:border-r">
          <button className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#7655e8] px-4 py-3 text-sm font-semibold text-white hover:bg-[#6240d5]">
            <Plus size={18} />
            New conversation
          </button>

          <div className="mb-5 flex items-center gap-2 rounded-xl bg-[#f8f7fc] px-3 py-3">
            <Search size={17} className="text-[#9894a7]" />
            <input
              placeholder="Search conversations"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#aaa6b8]"
            />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#aaa6b8]">
            Recent chats
          </p>

          <div className="space-y-2">
            {mockConversations.map((item, index) => (
              <button
                key={item.id}
                className={`w-full rounded-xl p-3 text-left transition ${
                  index === 0
                    ? "bg-[#f0ecff]"
                    : "hover:bg-[#f8f7fc]"
                }`}
              >
                <p className="truncate text-sm font-medium text-[#39364d]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#9894a7]">
                  {item.updatedAt}
                </p>
              </button>
            ))}
          </div>
        </aside>

        <section className="flex min-w-0 flex-col">
          <header className="flex items-center justify-between border-b border-[#eeebf5] px-6 py-5">
            <div>
              <h3 className="font-semibold text-[#25233a]">
                {conversation.title}
              </h3>
              <p className="mt-1 text-xs text-[#9894a7]">
                Conversation with Voxly
              </p>
            </div>
            <button
              aria-label="Conversation options"
              className="rounded-lg p-2 text-[#89869b] hover:bg-[#f8f7fc]"
            >
              <MoreHorizontal size={21} />
            </button>
          </header>

          <div className="flex-1 space-y-6 overflow-y-auto p-6 md:p-8">
            {conversation.messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7655e8] text-white">
                      <MessageCircle size={19} />
                    </div>
                  )}

                  <div
                    className={`max-w-[75%] rounded-2xl px-5 py-4 ${
                      isUser
                        ? "rounded-tr-sm bg-[#e8f8f4] text-[#286e64]"
                        : "rounded-tl-sm bg-[#f0ecff] text-[#39364d]"
                    }`}
                  >
                    <p className="text-sm leading-7">
                      {message.content}
                    </p>
                    <p className="mt-2 text-right text-[11px] opacity-60">
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-[#eeebf5] p-5">
            <div className="flex items-center gap-3 rounded-2xl border border-[#e9e5f0] bg-white p-2 focus-within:border-[#7655e8]">
              <input
                placeholder="Type your message..."
                disabled
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-[#aaa6b8]"
              />
              <button
                disabled
                aria-label="Send message"
                className="rounded-xl bg-[#7655e8] p-3 text-white opacity-50"
              >
                <Plus size={18} />
              </button>
            </div>
            <p className="mt-2 text-center text-xs text-[#aaa6b8]">
              Messaging and voice interactions will be connected in upcoming milestones.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
