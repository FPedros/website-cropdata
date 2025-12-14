import { useEffect, useMemo, useState } from 'react'

const heroImage = '/banner.jpeg'
const satelliteTexture =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80'
const comparisonShot =
  'https://images.unsplash.com/photo-1529333166433-98c1cdeb8871?auto=format&fit=crop&w=1400&q=80'

const comparisonData = [
  {
    title: 'Safra 22/23',
    color: 'from-brand-green/15 to-brand-green/0',
    items: [
      { location: 'São Desidério/BA', delta: '-5,2%' },
      { location: 'Diamantino/MT', delta: '-16,1%' },
      { location: 'Rio Verde/GO', delta: '-7,8%' },
    ],
  },
  {
    title: 'Safra 23/24',
    color: 'from-brand-teal/20 to-brand-teal/0',
    items: [
      { location: 'Nova Mutum/MT', delta: '+9,7%' },
      { location: 'Maracaju/MS', delta: '+11,5%' },
      { location: 'Querência/MT', delta: '+7,8%' },
    ],
  },
  {
    title: 'Safra 24/25',
    color: 'from-brand-blue/20 to-brand-blue/0',
    items: [
      { location: 'São Desidério/BA', delta: '+7,2%' },
      { location: 'Diamantino/MT', delta: '-5,5%' },
      { location: 'Sapezal/MT', delta: '-4,8%' },
    ],
  },
]

const soyArea = [
  { year: '22/23', ibge: 44423, conab: 44514, agro: 45046 },
  { year: '23/24', ibge: 46208, conab: 46095, agro: 46798 },
  { year: '24/25', conab: 47346, agro: 47792 },
]

const features = [
  {
    title: 'Sensoriamento remoto',
    desc: 'Imagens de satélite calibradas por talhão e corrigidas em tempo quase real.',
  },
  {
    title: 'Machine Learning e IA',
    desc: 'Classificação automática de culturas com modelos treinados em histórico nacional.',
  },
  {
    title: 'Análise de especialistas',
    desc: 'Validação Agrosconsult + Rally da Safra para garantir aderência à realidade do campo.',
  },
  {
    title: 'Precisão por município',
    desc: 'Mapeamentos granulares que antecipam tendências e divergências oficiais.',
  },
]

const benefits = [
  'Planejar com exatidão logística e distribuição.',
  'Direcionar estratégias de venda por microrregião.',
  'Avaliar potenciais de mercado com dados atualizados.',
  'Antecipar expansão ou retração agrícola com confiança.',
]

const badgeIcons = [
  'M7 12l5-5m0 0l5 5m-5-5v12',
  'M4 6h16M4 12h10M4 18h16',
  'M4 8l8 8l8-8',
  'M12 20V8m0 0L7 13m5-5l5 5',
]

function App() {
  const [scanOffset, setScanOffset] = useState(0)

  const glints = useMemo(
    () =>
      Array.from({ length: 18 }, (_, idx) => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: `${idx * 0.4}s`,
      })),
    [],
  )

  useEffect(() => {
    const id = setInterval(() => setScanOffset((prev) => (prev + 10) % 180), 90)
    return () => clearInterval(id)
  }, [])

  const maxArea = Math.max(
    ...soyArea.flatMap((item) => [item.ibge, item.conab, item.agro].filter(Boolean)),
  )

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-70">
          <img
            src={heroImage}
            alt="Mosaico de áreas agrícolas visto por satélite"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-brand-blue/70 to-black" />
          <div className="absolute inset-0 bg-grid-light bg-[size:60px_60px] opacity-25 mix-blend-soft-light" />
          <div
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-300/20 to-transparent blur-2xl"
            style={{ transform: `translateX(${scanOffset}%)` }}
          />
          {glints.map((dot, idx) => (
            <span
              key={idx}
              className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-emerald-300/80 blur-[0.5px] animate-pulseLine"
              style={{
                left: dot.left,
                top: dot.top,
                animationDelay: dot.delay,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-brand-lime shadow-glow">
                Ferramenta de inteligência territorial
              </div>
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-lime">
                  Agro 100% conectado
                </p>
                <h1 className="text-3xl font-semibold leading-tight sm:text-5xl sm:leading-tight">
                  Transforme dados de satélite em vantagem competitiva para a sua safra
                </h1>
                <p className="text-base text-slate-200 sm:text-lg">
                  O CropData cruza sensoriamento remoto, machine learning e validação em campo
                  para revelar áreas plantadas, divergências com dados oficiais e tendências por
                  município — tudo antes do mercado.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button className="inline-flex items-center justify-center rounded-full bg-brand-green px-6 py-3 text-base font-semibold text-slate-950 shadow-glow transition hover:translate-y-[-1px] hover:shadow-xl">
                  Agendar demonstração
                </button>
                <button className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white/90 transition hover:border-brand-lime hover:text-brand-lime">
                  Ver metodologia
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {['Satélite + IA', 'Validação Agroconsult', 'Precisão por município', 'Alertas cedo'].map(
                  (pill, idx) => (
                    <div
                      key={pill}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-semibold text-white/90 shadow-inner backdrop-blur"
                    >
                      <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
                      {pill}
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-5 shadow-2xl backdrop-blur">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 via-transparent to-brand-blue/20" />
              <div className="relative space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-2xl font-bold text-brand-lime">
                      C
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/60">Dashboard</p>
                      <p className="text-xl font-semibold">CropData Pulse</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-brand-green/20 px-3 py-1 text-xs font-semibold text-brand-lime">
                    Tempo real
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-900/80 p-4 shadow-inner">
                  <p className="text-sm text-white/70">Alertas precoces (var. vs IBGE)</p>
                  <div className="mt-3 space-y-3">
                    {comparisonData[2].items.map((item, idx) => (
                      <div key={item.location} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
                          {item.location}
                        </div>
                        <span
                          className={`text-sm font-semibold ${
                            item.delta.includes('-') ? 'text-amber-200' : 'text-emerald-300'
                          }`}
                        >
                          {item.delta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-brand-green/20 via-slate-900 to-brand-blue/30 p-4 shadow-inner">
                  <div className="flex items-center justify-between text-sm text-white/70">
                    <span>Precisão atual</span>
                    <span className="text-brand-lime">+11,5% ante IBGE</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-[78%] rounded-full bg-brand-lime shadow-glow" />
                  </div>
                  <p className="mt-3 text-xs text-white/60">
                    Variações calculadas a partir de talhões monitorados e dados oficiais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-16 px-6 py-14">
        <section className="rounded-3xl border border-white/5 bg-slate-900/70 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-lime">
                Comparativo com dados oficiais
              </p>
              <h2 className="text-2xl font-semibold text-white">
                Diferenças em milhares de hectares detectadas com mais exatidão
              </h2>
              <p className="text-sm text-white/70">
                A leitura CropData antecipa tendências para o mercado ao cruzar satélite, IA e
                validação em campo, destacando divergências antes da divulgação oficial.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-brand-green/15 text-brand-lime ring-1 ring-brand-green/30" />
              <p className="text-sm text-white/80">Variação % (CropData vs IBGE)</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {comparisonData.map((block) => (
              <div
                key={block.title}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 shadow-inner"
              >
                <div className={`absolute inset-0 bg-gradient-to-b ${block.color}`} />
                <div className="relative space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
                      {block.title}
                    </p>
                    <span className="h-2 w-8 rounded-full bg-brand-lime/70" />
                  </div>
                  <div className="space-y-3">
                    {block.items.map((item, idx) => (
                      <div key={item.location} className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-white/90">
                          <span className="grid h-8 w-8 place-items-center rounded-xl bg-black/30 text-xs font-bold text-brand-lime">
                            {idx + 1}
                          </span>
                          {item.location}
                        </div>
                        <span
                          className={`text-sm font-semibold ${
                            item.delta.includes('-') ? 'text-amber-200' : 'text-emerald-300'
                          }`}
                        >
                          {item.delta}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-slate-950/60 p-5 shadow-inner">
            <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
              <strong className="text-white">Evolução da área de soja</strong>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide">
                IBGE x Conab x Agroconsult
              </span>
            </div>
            <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              {soyArea.map((item) => (
                <div key={item.year} className="flex-1">
                  <div className="flex items-end gap-2">
                    {[
                      { value: item.ibge, color: 'bg-slate-200 text-slate-900', label: 'IBGE/PAM' },
                      { value: item.conab, color: 'bg-brand-green text-slate-950', label: 'Conab' },
                      { value: item.agro, color: 'bg-brand-blue text-white', label: 'Agroconsult' },
                    ].map(
                      (serie) =>
                        serie.value && (
                          <div key={serie.label} className="flex flex-col items-center">
                            <div
                              className={`relative flex w-20 items-end justify-center overflow-hidden rounded-xl ${serie.color}`}
                              style={{
                                height: `${(serie.value / maxArea) * 220}px`,
                              }}
                            >
                              <span className="absolute top-2 text-[11px] font-semibold opacity-80">
                                {serie.value.toLocaleString('pt-BR')}
                              </span>
                              <div className="h-full w-full opacity-30 bg-white/10" />
                            </div>
                            <p className="mt-2 text-[11px] text-white/70">{serie.label}</p>
                          </div>
                        ),
                    )}
                  </div>
                  <p className="mt-3 text-center text-sm font-semibold text-white">{item.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/40 via-transparent to-brand-green/10" />
            <div className="relative space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-lime">
                Satélite + especialistas
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Mapeie e classifique culturas talhão por talhão
              </h3>
              <p className="text-sm text-white/70">
                Utilizando imagens de satélite, machine learning e inteligência artificial, o
                CropData revela áreas plantadas com precisão em todo o Brasil. Os dados são
                analisados por especialistas da Agroconsult e validados em campo, garantindo
                aderência com o Rally da Safra.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-inner"
                  >
                    <p className="text-sm font-semibold text-white">{feature.title}</p>
                    <p className="mt-2 text-sm text-white/70">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 shadow-2xl">
            <div className="absolute inset-0">
              <img
                src={satelliteTexture}
                alt="Textura de satélite sobre talhões agrícolas"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-brand-blue/50" />
              <div className="absolute inset-0 bg-grid-light bg-[size:50px_50px] opacity-20" />
              <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-brand-green/20 to-transparent" />
            </div>
            <div className="relative flex h-full flex-col justify-between p-7 text-white">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-900/70 text-lg font-bold text-brand-lime">
                  IA
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">Modo Satélite</p>
                  <p className="text-lg font-semibold">Detecção automática</p>
                </div>
              </div>
              <div className="rounded-2xl bg-slate-900/80 p-4 backdrop-blur">
                <div className="flex items-center justify-between text-sm text-white/70">
                  <span>Talhões analisados</span>
                  <span className="text-brand-lime">+12.300</span>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-white/10">
                  <div className="h-1.5 w-[78%] rounded-full bg-brand-lime shadow-glow" />
                </div>
                <p className="mt-2 text-xs text-white/60">
                  Imagem de satélite em composição colorida para ressaltar os aspectos das culturas.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Sensoriamento remoto', 'IA + validação', 'Precisão por município', 'Alertas precoce'].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/20 bg-black/30 px-3 py-2 text-xs font-semibold text-white/80 backdrop-blur"
                    >
                      {pill}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-lime">
                Por que o CropData é essencial
              </p>
              <h3 className="text-2xl font-semibold text-white">
                Decisões estratégicas exigem dados confiáveis e atualizados
              </h3>
              <p className="text-sm text-white/70">
                O CropData entrega uma visão atualizada e precisa da expansão agrícola por
                microrregiões e municípios do Brasil, reduzindo risco e antecipando movimentos do
                mercado.
              </p>
            </div>
            <div className="flex gap-3 text-sm">
              {badgeIcons.map((path, idx) => (
                <div
                  key={idx}
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-white/5 text-brand-lime"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-6 w-6">
                    <path d={path} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 shadow-inner"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-green/10 via-transparent to-brand-blue/20 opacity-0 transition group-hover:opacity-100" />
                <div className="relative space-y-2">
                  <span className="inline-flex rounded-full bg-brand-lime/20 px-2 py-1 text-[11px] font-semibold text-brand-lime">
                    Benefício
                  </span>
                  <p className="text-sm font-semibold text-white">{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-3xl border border-brand-green/20 bg-gradient-to-br from-brand-blue/40 via-slate-950 to-brand-green/30 p-10 shadow-2xl">
          <div className="absolute inset-0 opacity-30">
            <img src={comparisonShot} alt="" className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-950 to-transparent" />
          </div>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-lime">
                Pronto para testar?
              </p>
              <h3 className="text-3xl font-semibold leading-tight text-white">
                Antecipe safras e reduza riscos com dados confiáveis
              </h3>
              <p className="text-sm text-white/75">
                Ative alertas de divergência, compare múltiplas fontes oficiais e mantenha sua
                operação sempre um passo à frente. Peça uma prova de conceito e veja a acurácia do
                CropData no seu território.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button className="rounded-full bg-brand-lime px-6 py-3 text-base font-semibold text-brand-navy shadow-glow transition hover:-translate-y-[1px]">
                Falar com especialista
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white/90 transition hover:border-brand-lime hover:text-brand-lime">
                Baixar one-pager
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
