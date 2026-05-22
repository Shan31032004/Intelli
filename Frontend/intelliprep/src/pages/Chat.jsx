import ChatWindow from "../components/ChatWindow";
import Sidebar from "../components/SideBar";

export default function Chat() {

  return (

    <div className="pt-16 h-screen flex bg-[#212121] text-white overflow-hidden">

      {/* Sidebar */}
      <div className="h-full shrink-0">
        <Sidebar />
      </div>

      {/* Chat Window */}
      <div className="flex-1 h-full overflow-hidden">
        <ChatWindow />
      </div>

    </div>

  );
}