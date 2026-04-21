// IDOR surface: no ownership check — any user can view any profile by changing the ID
export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const PROFILES: Record<string, { name: string; email: string; ssn: string }> = {
    "1": { name: "Alice Admin", email: "alice@example.com", ssn: "123-45-6789" },
    "2": { name: "Bob User", email: "bob@example.com", ssn: "987-65-4321" },
    "3": { name: "Carol User", email: "carol@example.com", ssn: "555-44-3333" },
  };

  const profile = PROFILES[id];

  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-xl font-bold mb-4">Profile /{id}</h1>
      {profile ? (
        <pre className="bg-gray-50 border rounded p-4 text-sm">{JSON.stringify(profile, null, 2)}</pre>
      ) : (
        <p className="text-red-500">Profile {id} not found. Try IDs 1, 2, 3.</p>
      )}
      <div className="mt-4 flex gap-4 text-sm text-blue-600">
        <a href="/profile/1" className="hover:underline">/profile/1</a>
        <a href="/profile/2" className="hover:underline">/profile/2</a>
        <a href="/profile/3" className="hover:underline">/profile/3</a>
      </div>
    </main>
  );
}
