import axios from "axios";
import { useState } from "react";

function Conversation() {
  const [loading, setLoading] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(false);

  async function evaluateAnswer() {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/ai/evaluate",
        {
          question: question,
          answer: answer,
        },
      );
      setResult(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-10 flex flex-col gap-6">
      <h1 className="text-4xl font-bold text-cayan-400">Ai Answer Checking</h1>

      <input
        type="text"
        placeholder="Enter question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 px-4 py-3 rounded-lg outline-none"
      />
      <input
        type="text"
        placeholder="Enter question"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 px-4 py-3 rounded-lg outline-none"
      />

      <button
        onClick={evaluateAnswer}
        className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
      >
        Evaluate
      </button>

      {loading && <p>Evaluating answer</p>}

      {result && (
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 flex flex-col gap-4">
          <div>
            <h2 className="text-cyan-400 font-bold text-xl">Feedback</h2>

            <p className="text-zinc-300">{result.feedback}</p>
          </div>

          <div>
            <h2 className="text-cyan-400 font-bold text-xl">Score</h2>

            <p className="text-zinc-300">{result.score}</p>
          </div>

          <div>
            <h2 className="text-cyan-400 font-bold text-xl">Ideal Answer</h2>

            <p className="text-zinc-300">{result.idalAnswer}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Conversation;
