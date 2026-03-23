import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-white/10 px-6 py-4 grid grid-cols-3 items-center">
      <span className="font-bold text-xl tracking-tight">
        MyReadme
      </span>

      <div className="flex gap-6 justify-center">
        <Link
          href="/"
          className="text-sm text-white/80 hover:text-white transition-colors"
        >
          메인
        </Link>
        <Link
          href="/posts"
          className="text-sm text-white/80 hover:text-white transition-colors"
        >
          목록
        </Link>
      </div>

      <div className="flex justify-end">
        <button
          className="group relative inline-flex items-center justify-center rounded-xl border border-white/10 px-4 py-1.5 text-sm text-white/80 transition"
        >
          <span className="relative z-10">로그인</span>
          <span className="pointer-events-none absolute inset-0 rounded-xl bg-white/5 opacity-0 transition-opacity group-hover:opacity-100" />
        </button>
      </div>
    </nav>
  );
}