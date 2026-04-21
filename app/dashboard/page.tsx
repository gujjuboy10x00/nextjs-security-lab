import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const user = token ? verifyToken(token) : null;

  if (!user) redirect("/login");

  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-xl font-bold mb-4">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-6">Authenticated as:</p>
      <pre className="bg-gray-50 border rounded p-4 text-sm">{JSON.stringify(user, null, 2)}</pre>

      <div className="mt-6 flex gap-4">
        <a href="/api/me" className="text-blue-600 text-sm hover:underline">
          GET /api/me
        </a>
        <a href="/api/users" className="text-blue-600 text-sm hover:underline">
          GET /api/users (IDOR)
        </a>
        <form action="/api/auth/logout" method="POST">
          <button type="submit" className="text-red-500 text-sm hover:underline">
            Logout
          </button>
        </form>
      </div>
    </main>
  );
}
