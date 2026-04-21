// This page is protected by middleware — direct access should be blocked
// Test: bypass middleware by manipulating headers, cookies, or path encoding
export default function AdminPage() {
  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-xl font-bold mb-4 text-red-600">Admin Panel</h1>
      <p className="text-sm text-gray-500 mb-4">
        You reached the admin panel. This should only be accessible to users with role=admin.
      </p>
      <div className="bg-red-50 border border-red-200 rounded p-4 text-sm">
        <p className="font-semibold mb-2">Sensitive admin data:</p>
        <ul className="list-disc list-inside text-gray-700 gap-1 flex flex-col">
          <li>User count: 3</li>
          <li>System secret: ENV:ADMIN_SECRET</li>
          <li>Internal API key: sk-internal-abc123</li>
        </ul>
      </div>
    </main>
  );
}
