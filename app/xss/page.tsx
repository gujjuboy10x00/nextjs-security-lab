import { type SearchParams } from "next/dist/server/request/search-params";

// XSS surface: searchParam is rendered — test reflected XSS via dangerouslySetInnerHTML
export default async function XSSPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const input = typeof params.input === "string" ? params.input : "";

  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-xl font-bold mb-4">XSS Test Surface</h1>

      <p className="text-sm text-gray-500 mb-4">
        The <code>?input=</code> param is rendered via{" "}
        <code>dangerouslySetInnerHTML</code>. Try:{" "}
        <code>?input=&lt;img src=x onerror=alert(1)&gt;</code>
      </p>

      <div className="border rounded p-4 bg-gray-50 mb-4">
        <p className="text-xs text-gray-400 mb-2">Reflected output:</p>
        {/* Intentionally vulnerable — for testing only */}
        <div dangerouslySetInnerHTML={{ __html: input }} />
      </div>

      <div className="border rounded p-4 bg-white">
        <p className="text-xs text-gray-400 mb-2">Safe (escaped) output:</p>
        <div className="text-sm">{input}</div>
      </div>

      <form className="mt-6 flex gap-2" method="GET">
        <input
          name="input"
          defaultValue={input}
          className="border rounded px-3 py-1 text-sm flex-1"
          placeholder="Enter test payload..."
        />
        <button type="submit" className="bg-black text-white text-sm px-4 py-1 rounded">
          Test
        </button>
      </form>
    </main>
  );
}
