import Link from "next/link";

const seasons = [
  { title: "시즌1 요약", desc: "핵심 전략과 심리 포인트 3분 컷" },
  { title: "시즌2 요약", desc: "예능철학 톤의 핵심 정리" },
  { title: "시즌3 진행중", desc: "41승~60승 업로드 예정" },
];

export default function Episodes() {
  return (
    <section className="container py-12 space-y-6">
      <h1 className="text-3xl font-bold">시즌 요약</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {seasons.map((s, i) => (
          <div className="card" key={i}>
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-sm text-gray-600 mt-2">{s.desc}</p>
            <Link href="/" className="mt-3 inline-block text-emerald-700">홈으로 →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
