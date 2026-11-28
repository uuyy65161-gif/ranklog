import { useState } from 'react'
import Layout from 'components/Layout'
import { leaderboard, leaderboardActs } from 'data/sample'
import { T, useT } from 'lib/i18n'

// Ranking oficial da Riot (val-ranked-v1). Não precisa de opt-in.
// Só inclui jogadores Imortal e Radiante.

const RankingPage = () => {
  const t = useT()
  const [act, setAct] = useState(leaderboardActs[0])

  return (
    <Layout
      title="Ranking oficial"
      subtitle="Os melhores jogadores da região (Imortal e Radiante), direto da Riot."
    >
      <section
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
        aria-label="Escolher ato"
      >
        {leaderboardActs.map(a => (
          <button
            key={a}
            type="button"
            className={`btn${a === act ? ' primary' : ''}`}
            aria-pressed={a === act}
            onClick={() => setAct(a)}
          >
            <T>{a}</T>
          </button>
        ))}
      </section>

      <section className="table" aria-label={`Ranking · ${act}`}>
        <div
          className="tr th"
          style={{ gridTemplateColumns: '60px 2fr 1.2fr 1fr 1fr' }}
        >
          <span>#</span>
          <span>
            <T>Jogador</T>
          </span>
          <span>
            <T>Ranque</T>
          </span>
          <span>
            <T>RR</T>
          </span>
          <span>
            <T>Vitórias</T>
          </span>
        </div>
        {leaderboard.map(p => (
          <div
            key={p.pos}
            className="tr"
            style={{ gridTemplateColumns: '60px 2fr 1.2fr 1fr 1fr' }}
          >
            <span
              style={{
                font: '700 18px var(--font-head)',
                color: p.pos <= 3 ? 'var(--accent)' : 'var(--muted)'
              }}
            >
              {p.pos}
            </span>
            <span style={{ fontWeight: 600 }}>
              {p.name}
              <span style={{ color: 'var(--faint)', fontWeight: 400 }}>
                #{p.tag}
              </span>
            </span>
            <span>{p.tier}</span>
            <span>{p.rr}</span>
            <span>{p.wins}</span>
          </div>
        ))}
      </section>

      <p className="hint">
        {t(
          'Dados de exemplo para “{act}”. No app final, vêm do ranking oficial da Riot.',
          { act: t(act) }
        )}
      </p>
    </Layout>
  )
}

export default RankingPage
