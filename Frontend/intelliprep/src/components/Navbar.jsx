import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-zinc-900 text-white px-8 py-4 flex items-center justify-between border-b border-zinc-800">
      <h1 className="text-2xl font-bold text-cyan-400">IntelliPrep AI</h1>

      <div className="flex gap-6 text-lg">
        <Link to="/home" className="hover:text-cyan-400 transition">
          Home
        </Link>

        <Link to="/chat" className="hover:text-cyan-400 transition">
          Chat
        </Link>
        <Link to="/question" className="hover:text-cyan=400 transition">
          Questions
        </Link>

        <Link to="/quizzes" className="hover:text-cyan-400 transition">
          Quizzes
        </Link>
        <Link to="/conversation" className="hover:text-cyan-400 transition">
          Conversations
        </Link>
        <Link to="/resume" className="hover:text-cyan-400 transition">
          Resume
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
