"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodosPage({ session }) {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState("all"); // all, active, completed
  const [isLoading, setIsLoading] = useState(true);

  // Fetch todos
  useEffect(() => {
    setIsLoading(true);
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  }, []);

  // Add todo
  const addTodo = async () => {
    if (!text.trim()) return;

    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const newTodo = await res.json();
    setTodos((prev) => [...prev, newTodo]);
    setText("");
  };

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && text.trim()) {
      addTodo();
    }
  };

  // Toggle complete
  const toggleComplete = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });

    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  // Save edited todo
  const saveEdit = async (id) => {
    if (!editingText.trim()) return;

    const res = await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: editingText }),
    });

    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));

    setEditingId(null);
    setEditingText("");
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // Clear completed
  const clearCompleted = async () => {
    const completedIds = todos.filter((t) => t.completed).map((t) => t.id);
    await Promise.all(
      completedIds.map((id) => fetch(`/api/todos/${id}`, { method: "DELETE" }))
    );
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  // Stats
  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-zinc-100 text-zinc-900 dark:from-black dark:to-zinc-950 dark:text-zinc-50">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 dark:bg-white">
              <span className="text-white dark:text-black">✓</span>
            </div>
            <span className="text-lg font-bold tracking-tight">TodoWeb</span>
          </div>

          <nav className="flex items-center gap-3 text-sm">
            <Link
              className="rounded-full px-4 py-2 transition hover:bg-zinc-100 dark:hover:bg-white/10"
              href="/"
            >
              Home
            </Link>

            <form action="/api/auth/signout" method="POST">
              <button className="rounded-full bg-zinc-900 px-4 py-2 font-medium text-white transition hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">Your Tasks</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Welcome back, {session?.user?.email?.split("@")[0] || "user"}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="text-3xl font-bold text-zinc-900 dark:text-white">
              {todos.length}
            </div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Total Tasks
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {activeCount}
            </div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Active
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {completedCount}
            </div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Completed
            </div>
          </div>
        </div>

        {/* Add Todo */}
        <div className="mb-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-950">
          <label className="mb-3 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Add New Task
          </label>
          <div className="flex gap-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="What needs to be done?"
              className="flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm transition focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-white/20 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/10"
            />
            <button
              onClick={addTodo}
              disabled={!text.trim()}
              className="rounded-xl bg-zinc-900 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex items-center justify-between">
          <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-zinc-950">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === "all"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              All ({todos.length})
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === "active"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              Active ({activeCount})
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                filter === "completed"
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>

          {completedCount > 0 && (
            <button
              onClick={clearCompleted}
              className="text-sm font-medium text-red-600 transition hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
            >
              Clear Completed
            </button>
          )}
        </div>

        {/* Todos List */}
        <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-white/10 dark:bg-zinc-950">
          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-900 dark:border-zinc-800 dark:border-t-white"></div>
            </div>
          ) : filteredTodos.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <div className="text-6xl opacity-20">📝</div>
              <p className="mt-4 text-lg font-medium text-zinc-900 dark:text-white">
                {filter === "completed"
                  ? "No completed tasks"
                  : filter === "active"
                  ? "No active tasks"
                  : "No tasks yet"}
              </p>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {filter === "all" && "Create your first task to get started"}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200 dark:divide-white/10">
              {filteredTodos.map((todo) => (
                <li
                  key={todo.id}
                  className="group flex items-center justify-between px-6 py-4 transition hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                >
                  <div className="flex flex-1 items-center gap-4">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleComplete(todo.id)}
                      disabled={editingId === todo.id}
                      className="h-5 w-5 cursor-pointer rounded border-zinc-300 text-zinc-900 transition focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 disabled:cursor-not-allowed dark:border-white/20 dark:text-white dark:focus:ring-white"
                    />

                    {editingId === todo.id ? (
                      <input
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEdit(todo.id);
                          if (e.key === "Escape") {
                            setEditingId(null);
                            setEditingText("");
                          }
                        }}
                        autoFocus
                        className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-white/20 dark:bg-zinc-900 dark:focus:border-white dark:focus:ring-white/10"
                      />
                    ) : (
                      <span
                        className={`flex-1 text-base transition ${
                          todo.completed
                            ? "text-zinc-400 line-through dark:text-zinc-600"
                            : "text-zinc-900 dark:text-white"
                        }`}
                      >
                        {todo.text}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 opacity-0 transition group-hover:opacity-100">
                    {editingId === todo.id ? (
                      <>
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-emerald-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditingText("");
                          }}
                          className="rounded-lg bg-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(todo.id);
                            setEditingText(todo.text);
                          }}
                          className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Info */}
        {filteredTodos.length > 0 && (
          <div className="mt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Showing {filteredTodos.length} of {todos.length} tasks
          </div>
        )}
      </main>
    </div>
  );
}