import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="text-2xl font-bold md:text-3xl">About</h1>
      <p className="mt-3 text-sm leading-relaxed text-white/70 md:text-base">
        이 페이지는 홈 화면의 “소개 보기” 버튼이 가리키는 곳입니다.
        와이어프레임에 맞춰 내용을 자유롭게 채워주세요.
      </p>

      <div className="mt-8">
        <Link
          href="/"
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 transition-all duration-300 hover:border-purple-400/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-purple-500/20 via-fuchsia-500/10 to-transparent" />
          <span className="relative z-10">홈으로 돌아가기</span>
        </Link>
      </div>
    </div>
  );
}

