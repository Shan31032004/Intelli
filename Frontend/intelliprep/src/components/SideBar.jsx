export default function Sidebar() {

  const chats = [
    "React Interview Questions",
    "Spring AI Project",
    "DSA Practice",
    "Build Chat App",
    "Tailwind CSS Design",
  ];

  return (
    <aside className="w-64 bg-[#171717] h-full border-r border-[#2f2f2f] flex flex-col justify-between">

      <div>

        <div className="p-3">
          <button className="w-full flex items-center gap-3 rounded-xl border border-[#333] hover:bg-[#2b2b2b] px-4 py-3">
            <span>+</span>
            <span>New chat</span>
          </button>
        </div>

        <div className="px-2 space-y-1">
          {chats.map((chat, index) => (
            <button
              key={index}
              className="w-full text-left px-3 py-3 rounded-lg hover:bg-[#2a2a2a] text-sm text-gray-300 truncate"
            >
              {chat}
            </button>
          ))}
        </div>

      </div>

      <div className="border-t border-[#2f2f2f] p-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center">
            S
          </div>

          <div>
            <p className="text-sm">Sushant</p>
            <p className="text-xs text-gray-400">Free Plan</p>
          </div>
        </div>
      </div>

    </aside>
  );
}