import Layout from 'components/Layout'
import { maps } from 'data/sample'
import { T } from 'lib/i18n'

const cols = 'minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 2.4fr) minmax(0, 2fr)'

const MapasPage = () => {
  const sorted = [...maps].sort((a, b) => b.winRate - a.winRate)
  const best = sorted[0]
  const worst = sorted[sorted.length - 1]

  return (
    <Layout
      title="Mapas"
      subtitle="Taxa de vitória em cada mapa e o agente com que você menos ganha nele."
    >
      <section className="row">
        <div className="card">
          <span className="label">
            <T>Mapa em que você mais ganha</T>
          </span>
          <span style={{ font: '700 34px var(--font-head)' }}>{best.name}</span>
          <span style={{ color: 'var(--text-2)' }}>
            <b style={{ color: 'var(--accent)' }}>{best.winRate}%</b>{' '}
            <T>de vitória</T> · {best.matches} <T>partidas</T>
          </span>
        </div>
        <div className="card">
          <span className="label">
            <T>Mapa em que você menos ganha</T>
          </span>
          <span style={{ font: '700 34px var(--font-head)' }}>
            {worst.name}
          </span>
          <span style={{ color: 'var(--text-2)' }}>
            <b style={{ color: 'var(--warn)' }}>{worst.winRate}%</b>{' '}
            <T>de vitória</T> · {worst.matches} <T>partidas</T>
          </span>
        </div>
      </section>

      <section className="table">
        <div className="tr th" style={{ gridTemplateColumns: cols }}>
          <span>
            <T>Mapa</T>
          </span>
          <span>
            <T>Partidas</T>
          </span>
          <span>
            <T>Taxa de vitória</T>
          </span>
          <span>
            <T>Pior agente no mapa</T>
          </span>
        </div>
        {sorted.map(m => (
          <div
            key={m.name}
            className="tr"
            style={{ gridTemplateColumns: cols }}
          >
            <span style={{ fontWeight: 600 }}>{m.name}</span>
            <span style={{ fontSize: 14, color: 'var(--text-2)' }}>
              {m.matches}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="bar" style={{ flex: '1 1 auto' }}>
                <div
                  style={{
                    width: `${m.winRate}%`,
                    background:
                      m.winRate >= 50 ? 'var(--accent)' : 'var(--warn)'
                  }}
                />
              </div>
              <span
                style={{
                  width: 44,
                  textAlign: 'right',
                  font: '700 15px var(--font-head)'
                }}
              >
                {m.winRate}%
              </span>
            </div>
            <span style={{ fontSize: 14 }}>
              {m.worst.agent}{' '}
              <b style={{ color: 'var(--warn)' }}>{m.worst.winRate}%</b>{' '}
              <span style={{ color: 'var(--faint)' }}>
                ({m.worst.matches} <T>partidas</T>)
              </span>
            </span>
          </div>
        ))}
      </section>

      <p className="hint">
        <T>Pior agente: só entram agentes com pelo menos 3 partidas no mapa.</T>
      </p>
    </Layout>
  )
}

export default MapasPage
