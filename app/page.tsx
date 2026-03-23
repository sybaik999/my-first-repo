import Link from "next/link";

function ArrowRightIcon(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={props.className}
    >
      <path
        d="M5 12h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPosts(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={props.className}
    >
      <path
        d="M7 3h10l2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 12h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 16h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSpark(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={props.className}
    >
      <path
        d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5L12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20 14l.8 3.2L24 18l-3.2.8L20 22l-.8-3.2L16 18l3.2-.8L20 14Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconGrid(props: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={props.className}
    >
      <path
        d="M4 4h7v7H4V4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M13 4h7v7h-7V4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 13h7v7H4v-7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M13 13h7v7h-7v-7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero 섹션 */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
          <div className="absolute top-24 -right-24 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-black to-transparent" />
        </div>

        <div className="mx-auto max-w-6xl px-6 pt-14 pb-10 md:pt-20 md:pb-14">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur">
              <span className="inline-flex h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_20px_rgba(167,139,250,0.7)]" />
              보라+검정 톤의 스마트 UI
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl md:text-6xl">
              기록은 깔끔하게,
              <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                성장은 더 빠르게.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              `Next.js + Tailwind`로 만든 기본 템플릿을, 보라색 글로우와 미세 애니메이션이 있는
              “스마트한” 디자인으로 확장해보세요. 버튼과 카드에 커서 호버 애니메이션이 적용됩니다.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
              <Link
                href="/posts"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-[0_0_0_1px_rgba(167,139,250,0.35)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(167,139,250,0.7),0_24px_60px_rgba(147,51,234,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="absolute inset-0 translate-x-[-120%] transition-transform duration-700 group-hover:translate-x-[120%] bg-[linear-gradient(110deg,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.28)_45%,rgba(255,255,255,0.0)_85%)] blur-[2px]" />
                </span>
                <span className="relative z-10 inline-flex items-center gap-2">
                  시작하기
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/about"
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/85 transition-all duration-300 hover:border-purple-400/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-purple-500/20 via-fuchsia-500/10 to-transparent" />
                <span className="relative z-10 inline-flex items-center gap-2">
                  소개 보기
                  <ArrowRightIcon className="h-4 w-4 text-purple-200 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </div>

            {/* 간단한 “스마트” 마이크로 카피 */}
            <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { label: "Hover Glow", value: "선명한 인터랙션" },
                { label: "Dark UI", value: "눈 편한 대비" },
                { label: "Purple Accent", value: "깔끔한 포인트" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left"
                >
                  <div className="text-xs font-semibold text-purple-200">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm text-white/70">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 카드 영역 */}
      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">
              기능 카드
            </h2>
            <p className="mt-2 text-sm text-white/70">
              화면 구성은 간단하게, 인터랙션은 “스마트”하게.
            </p>
          </div>
          <div className="text-xs text-white/60">
            카드/버튼 모두 `group-hover` 애니메이션이 포함됩니다.
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/posts"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40"
          >
            <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-purple-500/25 blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <IconPosts className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">Posts</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  목록에서 빠르게 글을 찾고, 상세 페이지로 이어지는 구조예요.
                </p>
                <div className="mt-5 inline-flex items-center text-sm font-semibold text-purple-200">
                  자세히 보기
                  <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>

          <Link
            href="/about"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/40"
          >
            <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-fuchsia-500/20 blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/10 text-fuchsia-200 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <IconSpark className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">About</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  프로젝트의 방향, 목표, 사용 팁을 깔끔하게 정리하는 공간이에요.
                </p>
                <div className="mt-5 inline-flex items-center text-sm font-semibold text-fuchsia-200">
                  소개 보기
                  <ArrowRightIcon className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>

          <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40">
            <div className="absolute -left-14 -bottom-14 h-44 w-44 rounded-full bg-indigo-500/20 blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                <IconGrid className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">Smart Layout</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  그리드/카드/버튼의 간격과 대비를 “읽기 쉬움” 중심으로 조절했어요.
                </p>
                <div className="mt-5 flex items-center gap-2">
                  <Link
                    href="/posts"
                    className="group relative inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/85 transition-all duration-300 hover:border-purple-400/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300"
                  >
                    <span className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-r from-purple-500/15 via-fuchsia-500/10 to-transparent rounded-xl" />
                    <span className="relative z-10 inline-flex items-center gap-2">
                      애니메이션 테스트
                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 CTA */}
        <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="absolute inset-0 opacity-50">
            <div className="absolute -left-16 top-0 h-52 w-52 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-fuchsia-500/15 blur-3xl" />
          </div>

          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-semibold text-white/85">
                이제, 더 “스마트하게” 채워보세요.
              </div>
              <div className="mt-1 text-sm text-white/70">
                와이어프레임의 느낌대로 텍스트/카드 내용을 바꿔도 전체 톤은 그대로 유지됩니다.
              </div>
            </div>

            <Link
              href="/posts"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-[0_0_0_1px_rgba(167,139,250,0.35)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="absolute inset-0 translate-x-[-120%] transition-transform duration-700 group-hover:translate-x-[120%] bg-[linear-gradient(110deg,rgba(255,255,255,0.0)_0%,rgba(255,255,255,0.28)_40%,rgba(255,255,255,0.0)_80%)]" />
              </span>
              <span className="relative z-10 inline-flex items-center gap-2">
                카드로 이동
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}