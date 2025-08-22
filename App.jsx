import React, { useMemo } from "react";
import { motion } from "framer-motion";

const Section = ({ id, kicker, title, tag, children }) => (
  <section id={id} className="scroll-mt-24 py-16 md:py-24 border-b border-neutral-200/70">
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <div className="mb-6 md:mb-10 flex items-end gap-3">
        {kicker && (
          <span className="text-xs tracking-widest uppercase text-neutral-500">{kicker}</span>
        )}
      </div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 md:gap-6">
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-neutral-900">{title}</h2>
        {tag && (
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs md:text-sm text-neutral-600 border-neutral-300 bg-white/60 backdrop-blur">
            {tag}
          </span>
        )}
      </div>
      <div className="mt-8 md:mt-10">
        {children}
      </div>
    </div>
  </section>
);

const Placeholder = ({ label = "Image", ratio = "[--ratio:56.25%]" }) => (
  <div className={`relative w-full bg-gradient-to-b from-neutral-50 to-neutral-100 border border-dashed border-neutral-300 rounded-2xl overflow-hidden ${ratio}`} style={{"--ratio":"56.25%"}}>
    <div className="pt-[var(--ratio)]" />
    <div className="absolute inset-0 grid place-items-center">
      <div className="text-center">
        <div className="mx-auto mb-2 h-12 w-12 rounded-full border border-dashed border-neutral-300 grid place-items-center">
          <svg viewBox="0 0 24 24" className="h-6 w-6 text-neutral-400"><path fill="currentColor" d="M19 13H5v-2h14v2Z"/></svg>
        </div>
        <p className="text-neutral-500 text-sm">{label} / Drop-in Slot</p>
      </div>
    </div>
  </div>
);

const Grid = ({ children, cols = "md:grid-cols-2" }) => (
  <div className={`grid grid-cols-1 ${cols} gap-4 md:gap-6`}>{children}</div>
);

const Subhead = ({ children }) => (
  <h3 className="text-lg md:text-xl font-medium text-neutral-800 mb-3 md:mb-4">{children}</h3>
);

const Note = ({ children }) => (
  <div className="mt-4 rounded-xl border border-amber-300/50 bg-amber-50 px-4 py-3 text-amber-900 text-sm">
    <span className="font-medium mr-1">📌 Check point:</span>{children}
  </div>
);

const IndexLink = ({ href, children }) => (
  <a href={href} className="group flex items-center gap-3 p-3 rounded-xl border border-neutral-200 hover:border-neutral-900/40 hover:bg-white transition">
    <span className="h-2 w-2 rounded-full bg-neutral-300 group-hover:bg-neutral-900 transition" />
    <span className="text-sm md:text-base text-neutral-800 group-hover:text-neutral-950">{children}</span>
  </a>
);

export default function App() {
  const sections = useMemo(
    () => [
      { id: "tableware-highlight", label: "Tableware Highlight Cut" },
      { id: "lifestyle-kv", label: "Lifestyle Key Visual" },
      { id: "color-variation", label: "Color Variation Set" },
      { id: "gallery-style", label: "Gallery Style Retouch" },
      { id: "beauty-female", label: "Beauty Retouch (Female)" },
      { id: "beauty-male", label: "Beauty Retouch (Male)" },
      { id: "food-drink", label: "Food / Drink Retouch" },
      { id: "metal-glossy", label: "Metal / Glossy Product Retouch" },
      { id: "object-removal", label: "Object Removal & Correction" },
      { id: "campaign-tone", label: "Campaign Tone Consistency" },
      { id: "special-composite", label: "Special Composite Ad" },
    ],
    []
  );

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top Nav */}
      <div className="sticky top-0 z-40 backdrop-blur bg-neutral-50/70 border-b border-neutral-200">
        <nav className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight">Studio MINJANG Retouch</a>
          <div className="hidden md:flex items-center gap-6 text-sm text-neutral-600">
            <a href="#index" className="hover:text-neutral-900">Index</a>
            <a href="#contact" className="hover:text-neutral-900">Contact</a>
          </div>
        </nav>
      </div>

      {/* Hero / Cover */}
      <header id="top" className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-[1.2fr,0.8fr] gap-8 md:gap-12 items-end">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-6xl font-semibold tracking-tight"
              >
                Studio MINJANG Retouch Portfolio 2025
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="mt-4 md:mt-6 text-base md:text-xl text-neutral-700 max-w-2xl"
              >
                From Clay to Pixel — Mastering Texture & Light
              </motion.p>
              <div className="mt-8 md:mt-12 flex flex-wrap items-center gap-3 text-xs md:text-sm">
                <span className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-3 py-1">Product</span>
                <span className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-3 py-1">Beauty</span>
                <span className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-3 py-1">Lifestyle</span>
                <span className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-3 py-1">Composite</span>
              </div>
            </div>
            <div className="md:translate-y-6">
              <Placeholder label="Cover Visual / Logo" ratio="[--ratio:66%]" />
            </div>
          </div>
        </div>
      </header>

      {/* Index */}
      <section id="index" className="py-12 md:py-20 border-t border-neutral-200/70 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-semibold">Index / 目次</h2>
            <a href="#tableware-highlight" className="text-sm text-neutral-600 hover:text-neutral-900">Start →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {sections.map((s) => (
              <IndexLink key={s.id} href={`#${s.id}`}>{s.label}</IndexLink>
            ))}
          </div>
        </div>
      </section>

      {/* Case 01 — Tableware Highlight Cut */}
      <Section id="tableware-highlight" kicker="Case 01" title="Tableware Highlight Cut" tag="陶器・白背景">
        <Grid>
          <div>
            <Subhead>Before (도예 작품 / Original)</Subhead>
            <Placeholder label="Before" />
          </div>
          <div>
            <Subhead>After (흰배경 / 먼지·핀홀 제거 / 그림자 정리)</Subhead>
            <Placeholder label="After" />
          </div>
        </Grid>
        <div className="mt-6">
          <Subhead>100% Crop 비교 (결 / 유광 / 엣지)</Subhead>
          <div className="grid grid-cols-3 gap-3">
            <Placeholder label="Crop 1" ratio="[--ratio:100%]" />
            <Placeholder label="Crop 2" ratio="[--ratio:100%]" />
            <Placeholder label="Crop 3" ratio="[--ratio:100%]" />
          </div>
          <Note>제품의 질감은 그대로 살리면서 “광고용 클린함” 확보</Note>
        </div>
      </Section>

      {/* Case 02 — Lifestyle Key Visual */}
      <Section id="lifestyle-kv" kicker="Case 02" title="Lifestyle Key Visual" tag="合成 / Key Visual">
        <Grid>
          <div>
            <Subhead>Before: 작품 원본 / Background 이미지</Subhead>
            <Grid cols="md:grid-cols-2">
              <Placeholder label="Original Pottery" />
              <Placeholder label="Background" />
            </Grid>
          </div>
          <div>
            <Subhead>After: 광고 느낌 합성본 (더미 로고 & 카피)</Subhead>
            <Placeholder label="Composite KV" />
          </div>
        </Grid>
        <Note>색온도 일치 / 조명 방향 통일 / 브랜드 광고 무드</Note>
      </Section>

      {/* Case 03 — Color Variation Set */}
      <Section id="color-variation" kicker="Case 03" title="Color Variation Set" tag="Colorway">
        <Grid>
          <div>
            <Subhead>원본 컵 1개 (Before)</Subhead>
            <Placeholder label="Base Cup" />
          </div>
          <div>
            <Subhead>색상 변환 5종 (Blue / Red / Green / Black / White)</Subhead>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {["Blue","Red","Green","Black","White"].map((c)=> (
                <Placeholder key={c} label={c} ratio="[--ratio:100%]" />
              ))}
            </div>
            <div className="mt-6">
              <Subhead>웹/카탈로그 그리드 레이아웃</Subhead>
              <Placeholder label="Catalog Grid Mock" ratio="[--ratio:40%]" />
            </div>
          </div>
        </Grid>
        <Note>반사광/질감 그대로 유지 + 색만 교체</Note>
      </Section>

      {/* Case 04 — Gallery Style Retouch */}
      <Section id="gallery-style" kicker="Case 04" title="Gallery Style Retouch" tag="Print-Ready">
        <Grid>
          <div>
            <Subhead>Before : 갤러리 조명 안 맞는 원본 컷</Subhead>
            <Placeholder label="Gallery Before" />
          </div>
          <div>
            <Subhead>After : 하이엔드 톤보정 / 미드톤 대비 강화 / 흑백 버전 추가</Subhead>
            <Grid cols="md:grid-cols-2">
              <Placeholder label="After (Color)" />
              <Placeholder label="After (B&W)" />
            </Grid>
          </div>
        </Grid>
        <Note>작품집에 들어가는 듯한 “정제된 인쇄용 퀄리티”</Note>
      </Section>

      {/* Case 05 — Beauty Retouch (Female) */}
      <Section id="beauty-female" kicker="Case 05" title="Beauty Retouch (Female)" tag="Beauty">
        <Grid>
          <div>
            <Subhead>Before : 원본 모델 사진</Subhead>
            <Placeholder label="Before (Female)" />
          </div>
          <div>
            <Subhead>After : 피부 보정 / 헤어 정리 / 메이크업 강화 / 컬러그레이딩</Subhead>
            <Placeholder label="After (Female)" />
            <div className="mt-6 grid grid-cols-3 gap-3">
              <Placeholder label="100% Skin" ratio="[--ratio:100%]" />
              <Placeholder label="Hair Detail" ratio="[--ratio:100%]" />
              <Placeholder label="Makeup Detail" ratio="[--ratio:100%]" />
            </div>
          </div>
        </Grid>
        <Note>인형처럼 만들지 말고 잡지 커버 레벨로</Note>
      </Section>

      {/* Case 06 — Beauty Retouch (Male) */}
      <Section id="beauty-male" kicker="Case 06" title="Beauty Retouch (Male)" tag="Beauty">
        <Grid>
          <Placeholder label="Before (Male)" />
          <Placeholder label="After (Male)" />
        </Grid>
        <Note>남성 모델 특유의 결 살리기 / 과한 보정 금지</Note>
      </Section>

      {/* Case 07 — Food / Drink Retouch */}
      <Section id="food-drink" kicker="Case 07" title="Food / Drink Retouch" tag="Food">
        <Grid>
          <div>
            <Subhead>Before : 맥주 / 아이스크림 / 커피 컷</Subhead>
            <div className="grid grid-cols-3 gap-3">
              <Placeholder label="Beer (Before)" ratio="[--ratio:100%]" />
              <Placeholder label="Ice Cream (Before)" ratio="[--ratio:100%]" />
              <Placeholder label="Coffee (Before)" ratio="[--ratio:100%]" />
            </div>
          </div>
          <div>
            <Subhead>After : 하이라이트 강조, 거품·김 합성, 식욕 자극 톤</Subhead>
            <div className="grid grid-cols-3 gap-3">
              <Placeholder label="Beer (After)" ratio="[--ratio:100%]" />
              <Placeholder label="Ice Cream (After)" ratio="[--ratio:100%]" />
              <Placeholder label="Coffee (After)" ratio="[--ratio:100%]" />
            </div>
            <div className="mt-6">
              <Subhead>SNS 배너 변환 (1:1 / 4:5 / 9:16)</Subhead>
              <div className="grid grid-cols-3 gap-3">
                <Placeholder label="1:1" ratio="[--ratio:100%]" />
                <Placeholder label="4:5" ratio="[--ratio:125%]" />
                <Placeholder label="9:16" ratio="[--ratio:177.7%]" />
              </div>
            </div>
          </div>
        </Grid>
        <Note>배너 사이즈 줄여도 임팩트 유지</Note>
      </Section>

      {/* Case 08 — Metal / Glossy Product Retouch */}
      <Section id="metal-glossy" kicker="Case 08" title="Metal / Glossy Product Retouch" tag="Specular">
        <Grid>
          <Placeholder label="Before (Metal/Glossy)" />
          <Placeholder label="After (Metal/Glossy)" />
        </Grid>
        <Note>고급 시계/주얼리 광고 같은 느낌</Note>
      </Section>

      {/* Case 09 — Object Removal & Correction */}
      <Section id="object-removal" kicker="Case 09" title="Object Removal & Correction" tag="Cleanup">
        <Grid>
          <Placeholder label="Before (불필요 요소 有)" />
          <Placeholder label="After (완벽 제거)" />
        </Grid>
        <Note>“합성 티” 흔적 0%</Note>
      </Section>

      {/* Case 10 — Campaign Tone Consistency */}
      <Section id="campaign-tone" kicker="Case 10" title="Campaign Tone Consistency" tag="Art Direction">
        <Grid>
          <div>
            <Subhead>원본 사진 3컷 (제품 / 라이프 / 디테일)</Subhead>
            <div className="grid grid-cols-3 gap-3">
              <Placeholder label="Product" ratio="[--ratio:100%]" />
              <Placeholder label="Lifestyle" ratio="[--ratio:100%]" />
              <Placeholder label="Detail" ratio="[--ratio:100%]" />
            </div>
          </div>
          <div>
            <Subhead>After: 동일 톤/컬러 룩으로 세트화</Subhead>
            <Placeholder label="Set / Series Output" />
          </div>
        </Grid>
        <Note>브랜드 캠페인 아트디렉션 감각 보여주기</Note>
      </Section>

      {/* Case 11 — Special Composite Ad */}
      <Section id="special-composite" kicker="Case 11" title="Special Composite Ad" tag="Hero Ad">
        <Grid>
          <div>
            <Subhead>Before : 제품 + 배경 + 오브젝트</Subhead>
            <div className="grid grid-cols-3 gap-3">
              <Placeholder label="Product" ratio="[--ratio:100%]" />
              <Placeholder label="Background" ratio="[--ratio:100%]" />
              <Placeholder label="Object" ratio="[--ratio:100%]" />
            </div>
          </div>
          <div>
            <Subhead>After : 초현실적 합성 (물줄기/빛 등)</Subhead>
            <Placeholder label="Surreal Composite Ad" />
          </div>
        </Grid>
        <Note>시선 멈추는 광고 한 장 만들기</Note>
      </Section>

      {/* Back Cover / Contact */}
      <section id="contact" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">Thanks for viewing</h2>
              <p className="mt-3 text-neutral-700">“도예 전공에서 얻은 ‘재질감 감각’을 광고 레터칭으로 확장합니다.”</p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                <div className="rounded-xl border p-4">
                  <p className="text-neutral-500">Name</p>
                  <p className="font-medium">Jimin Lee (MINJANG)</p>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="text-neutral-500">Contact</p>
                  <p className="font-medium">hello@example.com · +81-90-0000-0000</p>
                </div>
                <div className="rounded-xl border p-4">
                  <p className="text-neutral-500">Portfolio</p>
                  <p className="font-medium">minjang.studio / @minjang</p>
                </div>
              </div>
            </div>
            <div className="md:pl-6 border-t md:border-t-0 md:border-l border-neutral-200">
              <h3 className="font-medium mb-3">Insert / Replace Assets</h3>
              <ol className="list-decimal pl-5 text-sm text-neutral-700 space-y-2">
                <li>각 섹션의 회색 박스(Placeholder)를 클릭하고 이미지로 교체.</li>
                <li>섹션 제목/설명은 직접 텍스트 수정.</li>
                <li>로고/표지 시각을 Hero 영역의 Slot에 배치.</li>
              </ol>
              <p className="mt-4 text-xs text-neutral-500">Tip: 섹션 이미지는 2400px 이상을 권장 (Retina 대응).</p>
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-neutral-500">© 2025 Studio MINJANG Retouch</p>
        </div>
      </section>
    </main>
  );
}
