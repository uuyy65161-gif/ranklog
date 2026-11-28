import Link from 'next/link'
import Layout from 'components/Layout'
import { aim } from 'data/sample'
import { T } from 'lib/i18n'

// As dicas mudam conforme os números do jogador.
function getTips() {
  const tips: { title: string; text: string; vars?: Record<string, number> }[] =
    []
  if (aim.body >= 60) {
    tips.push({
      title: 'Mira mais alta',
      text: '{n}% dos seus tiros vão no peito. Deixe a mira na altura da cabeça enquanto anda, pra não precisar subir na hora do tiro.',
      vars: { n: aim.body }
    })
  }
  if (aim.legs >= 8) {
    tips.push({
      title: 'Menos tiro no pé',
      text: '{n}% nas pernas costuma vir de spray longo. De longe, atire em toques ou rajadas curtas.',
      vars: { n: aim.legs }
    })
  }
  tips.push({
    title: 'Sua meta: {n}% de HS',
    text: 'O app acompanha sua evolução partida a partida.',
    vars: { n: aim.hsTarget }
  })
  return tips
}

const MiraPage = () => (
  <Layout
    title="Mira"
    subtitle="Onde seus tiros acertam, nas últimas 20 partidas."
  >
    <section className="row">
      <div
        className="card"
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28
        }}
      >
        <svg
          width="130"
          height="250"
          viewBox="0 0 130 250"
          role="img"
          aria-label={`Cabeça ${aim.head}%, peito ${aim.body}%, pernas ${aim.legs}%`}
        >
          <circle cx="65" cy="30" r="24" fill="var(--accent)" />
          <rect x="30" y="62" width="70" height="92" rx="14" fill="#5C6B78" />
          <rect x="10" y="66" width="16" height="80" rx="8" fill="#5C6B78" />
          <rect x="104" y="66" width="16" height="80" rx="8" fill="#5C6B78" />
          <rect
            x="34"
            y="160"
            width="27"
            height="86"
            rx="10"
            fill="var(--warn)"
          />
          <rect
            x="69"
            y="160"
            width="27"
            height="86"
            rx="10"
            fill="var(--warn)"
          />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Stat label="Cabeça" value={aim.head} color="var(--accent)" />
          <Stat label="Peito" value={aim.body} />
          <Stat label="Pernas" value={aim.legs} color="var(--warn)" />
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          flex: '2 1 420px'
        }}
      >
        <div className="card">
          <span className="label">
            <T>Taxa de HS por partida</T>
          </span>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 6,
              height: 110
            }}
          >
            {aim.lastMatchesHs.map((v, i) => (
              <div
                key={i}
                title={`${v}% de HS`}
                style={{
                  flex: '1 1 0',
                  height: `${Math.round((v / 25) * 100)}%`,
                  borderRadius: '4px 4px 0 0',
                  background: v >= 18 ? 'var(--accent)' : 'var(--border-strong)'
                }}
              />
            ))}
          </div>
          <div
            className="hint"
            style={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <span>
              <T>20 partidas atrás</T>
            </span>
            <span>
              <T>Última partida</T>
            </span>
          </div>
        </div>

        <div className="card" style={{ gap: 16 }}>
          <span className="label">
            <T>O que melhorar</T>
          </span>
          {getTips().map((tip, i) => (
            <div key={tip.title} style={{ display: 'flex', gap: 14 }}>
              <span
                style={{
                  flex: '0 0 auto',
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'var(--surface-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 13,
                  color: 'var(--accent)'
                }}
              >
                {i + 1}
              </span>
              <div>
                <div style={{ fontWeight: 600 }}>
                  <T vars={tip.vars}>{tip.title}</T>
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: 'var(--muted)',
                    lineHeight: 1.5,
                    marginTop: 4
                  }}
                >
                  <T vars={tip.vars}>{tip.text}</T>
                </div>
              </div>
            </div>
          ))}
          <Link
            href="/treino"
            className="btn primary"
            style={{ alignSelf: 'flex-start' }}
          >
            <T>Treinar mira agora →</T>
          </Link>
        </div>
      </div>
    </section>
  </Layout>
)

function Stat({
  label,
  value,
  color
}: {
  label: string
  value: number
  color?: string
}) {
  return (
    <div>
      <div className="label">{label}</div>
      <div style={{ font: '700 34px var(--font-head)', color }}>{value}%</div>
    </div>
  )
}

export default MiraPage
