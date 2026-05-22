import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Quizzes from "./pages/Quizzes";
import Conversation from "./pages/Conversation";
import Question from "./pages/Question";

import Navbar from "./components/Navbar";
import Resume from "./pages/Resume";


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-white">
        
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full h-16 z-50">
          <Navbar />
        </nav>

        {/* Pages */}
        <Routes>
          <Route path="/resume" element={<Resume/>}/>
          <Route path="/home" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/question" element={<Question />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/conversation" element={<Conversation />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;