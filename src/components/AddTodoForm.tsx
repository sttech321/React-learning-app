import { useState } from "react";



export default function AddTodoForm({ onSubmit }: AddTodoForm) {
  const [input, setInput] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!input.trim()) return;

    onSubmit(input);
        setInput("");
    }

  return (
    <form className="w-full max-w-lg mx-auto flex" onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-grow rounded-l-md border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <button
        type="submit"
         className="w-20 rounded-r-md bg-slate-800 text-white hover:bg-slate-700"
      >
        Add
      </button>
    </form>
  );
} 