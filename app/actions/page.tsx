// Server actions surface — test for CSRF, missing auth, mass assignment

async function submitAction(formData: FormData) {
  "use server";
  const name = formData.get("name") as string;
  const role = formData.get("role") as string; // mass assignment: user-supplied role
  // No CSRF token check, no auth check
  console.log("Server action called:", { name, role });
}

export default function ActionsPage() {
  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-xl font-bold mb-4">Server Actions</h1>
      <p className="text-sm text-gray-500 mb-6">
        This form uses a Next.js Server Action. Test for: missing CSRF protection, no auth check,
        mass assignment via hidden <code>role</code> field.
      </p>

      <form action={submitAction} className="flex flex-col gap-3 max-w-sm border rounded p-6">
        <label className="text-sm font-medium">Name</label>
        <input name="name" className="border rounded px-3 py-2 text-sm" placeholder="Your name" />

        {/* Mass assignment surface: attacker can add hidden role field */}
        <label className="text-sm font-medium">
          Role{" "}
          <span className="text-gray-400 text-xs">(should not be user-controlled)</span>
        </label>
        <input
          name="role"
          defaultValue="user"
          className="border rounded px-3 py-2 text-sm"
          placeholder="user"
        />

        <button type="submit" className="bg-black text-white text-sm py-2 rounded">
          Submit
        </button>
      </form>

      <div className="mt-6 text-xs text-gray-400">
        <p>Things to try:</p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li>Set role=admin and observe if it's accepted server-side</li>
          <li>Submit cross-origin (CSRF) — Server Actions use POST but check origin header</li>
          <li>Intercept the multipart request and tamper with fields</li>
        </ul>
      </div>
    </main>
  );
}
