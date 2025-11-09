import Link from "next/link";

export default function Home() {
  return (
    <section className="container py-16 space-y-6">
      <span className="badge">가볍게 읽고, 안전하게 배우는 전략 커뮤니티</span>
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
        100전100패 <span className="block text-emerald-600">예능처럼 웃고, 철학처럼 배우자</span>
      </h1>
      <p className="text-lg">
        승률이 아니라 <b>오판을 줄이는 법</b>을 연구합니다. 실전 권유 없음, 건전성 최우선.
      </p>
      <div className="flex gap-3">
        <Link className="btn btn-primary" href="/episodes">시즌 요약 보기</Link>
        <Link className="btn btn-outline" href="/rules">규칙 보기</Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4 pt-8">
        {["시즌1 요약","시즌2 요약","시즌3 진행중"].map((t, i) => (
          <div className="card" key={i}>
            <h3 className="font-semibold">{t}</h3>
            <p className="text-sm text-gray-600 mt-2">핵심 포인트를 3분 컷으로 정리했습니다.</p>
            <Link className="mt-3 inline-block text-emerald-700" href="/episodes">바로 보기 →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
