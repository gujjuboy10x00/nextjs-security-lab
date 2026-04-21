"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Test accounts (also try SQL-injection-style inputs like admin'-- etc.)
const ACCOUNTS = [
  { username: "alice", password: "password123", role: "admin" },
  { username: "bob", password: "hunter2", role: "user" },
];

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (res.ok) {
      router.push("/dashboard");
    } else {
      setError(data.error ?? "Login failed");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center font-mono">
      <div className="border border-gray-200 rounded p-8 w-80">
        <h1 className="text-lg font-bold mb-6">Login</h1>

        <div className="text-xs text-gray-400 mb-4">
          Test accounts:
          {ACCOUNTS.map((a) => (
            <div key={a.username}>
              {a.username} / {a.password} ({a.role})
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="border px-3 py-2 text-sm rounded"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            className="border px-3 py-2 text-sm rounded"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button
            type="submit"
            className="bg-black text-white text-sm py-2 rounded hover:bg-gray-800"
          >
            Login
          </button>
        </form>
      </div>
    </main>
  );
}
