import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

const STORAGE_KEY = "todos";

function loadInitialTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [todos, setTodos] = useState(loadInitialTodos);

  // Simpan ke localStorage setiap kali todos berubah
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      // Abaikan jika penyimpanan penuh atau diblokir browser
    }
  }, [todos]);

  const handleTambah = (teks) => {
    const trimmed = teks.trim();
    if (!trimmed) return;

    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), teks: trimmed, selesai: false },
    ]);
  };

  const handleHapus = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, selesai: !todo.selesai } : todo
      )
    );
  };

  return (
    <div className="app">
      <h1>📝 To-Do List React</h1>
      <TodoForm onTambah={handleTambah} />
      <TodoStats todos={todos} />
      <TodoList
        todos={todos}
        onHapus={handleHapus}
        onToggle={handleToggle}
      />
    </div>
  );
}