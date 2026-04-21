export default function Home() {
  return (
    <main className="min-h-screen p-10 font-mono">
      <h1 className="text-2xl font-bold mb-2">Next.js Security Test Lab</h1>
      <p className="text-sm text-gray-500 mb-8">Authorized security testing surface. Each route targets a different attack area.</p>

      <div className="grid grid-cols-1 gap-4 max-w-2xl">
        <Section title="Auth & Sessions">
          <NavLink href="/login">Login — JWT + cookie auth</NavLink>
          <NavLink href="/dashboard">Dashboard — protected route</NavLink>
          <NavLink href="/api/me">/api/me — server-side auth check</NavLink>
        </Section>

        <Section title="API Routes">
          <NavLink href="/api/users">/api/users — IDOR surface</NavLink>
          <NavLink href="/api/search?q=test">/api/search — injection surface</NavLink>
          <NavLink href="/api/redirect?url=https://example.com">/api/redirect — open redirect</NavLink>
          <NavLink href="/api/fetch?url=https://httpbin.org/get">/api/fetch — SSRF surface</NavLink>
          <NavLink href="/api/file?name=readme.txt">/api/file — path traversal</NavLink>
          <NavLink href="/api/headers">/api/headers — reflect request headers</NavLink>
        </Section>

        <Section title="Server Actions">
          <NavLink href="/actions">Server Actions — CSRF / input validation</NavLink>
        </Section>

        <Section title="Dynamic Routes">
          <NavLink href="/profile/1">/profile/[id] — IDOR via URL param</NavLink>
          <NavLink href="/admin">/admin — middleware-guarded route</NavLink>
        </Section>

        <Section title="XSS Surfaces">
          <NavLink href="/xss?input=hello">/xss — reflected input rendering</NavLink>
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-gray-200 rounded p-4">
      <h2 className="font-semibold text-xs text-gray-400 uppercase tracking-wider mb-3">{title}</h2>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="text-blue-600 hover:underline text-sm">
      {children}
    </a>
  );
}
