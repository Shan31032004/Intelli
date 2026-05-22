import axios from "axios";
import { useState } from "react";


function Question(){
    const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState("");

  async function generateQuestion() {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:8080/api/ai/question",
        {
          params: {
            topic: topic,
            difficulty: difficulty,
          },
        },
      );
      setQuestion(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-10 flex flex-col gap-6">
      <h1 className="text-4xl font-bold text-cyan-400">
        AI Interview Generator
      </h1>

      <input
        type="text"
        placeholder="Enter Topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 px-4 py-3 rounded-lg outline-none"
      />
      <input
        type="text"
        placeholder="Enter difficulty..."
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        className="bg-zinc-900 border border-zinc-700 px-4 py-3 rounded-lg outline-none"
      />

      <button
        onClick={generateQuestion}
        className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
      >
        Generate Question
      </button>

      {loading && <p>Generating AI Question...</p>}

      {question && (
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          <h2 className="text-2xl font-bold mb-4">AI Question</h2>

          <div className="text-zinc-300 flex flex-col gap-3">
            <p>
              <span className="font-bold text-cyan-400">Question:</span>{" "}
              {question.question}
            </p>

            <p>
              <span className="font-bold text-cyan-400">Difficulty:</span>{" "}
              {question.difficulty}
            </p>

            <p>
              <span className="font-bold text-cyan-400">Topic:</span>{" "}
              {question.topic}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Question;