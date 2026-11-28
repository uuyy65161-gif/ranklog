import { useEffect, useState } from 'react'
import Layout from 'components/Layout'
import { agents } from 'data/sample'
import { fetchAgentIcons } from 'lib/content'

const cols = '48px minmax(0, 2fr) minmax(0, 1fr) minmax(0, 3fr) 96px'

const AgentesPage = () => {
  const [icons, setIcons] = useState<Record<string, string>>({})

  useEffect(() => {
    fetchAgentIcons().then(setIcons)
  }, [])

  const sorted = [...agents].sort((a, b) => b.kills - a.kills)
  const max = sorted[0]?.kills ?? 1

  return (
    <Layout
      title="Kills por agente"
      subtitle="Somando todas as partidas registradas, do maior pro menor."
    >
      <section className="table">
        <div className="tr th" style={{ gridTemplateColumns: cols }}>
          <span>#</span>
          <span>Agente</span>
          <span>Partidas</span>
          <span>Kills</span>
          <span style={{ textAlign: 'right' }}>Total</span>
        </div>

        {sorted.map((a, i) => (
          <div
            key={a.name}
            className="tr"
            style={{ gridTemplateColumns: cols }}
          >
            <span
              style={{ font: '16px var(--font-head)', color: 'var(--muted)' }}
            >
              {i + 1}
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                minWidth: 0
              }}
            >
              {icons[a.name] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={icons[a.name]}
                  alt=""
                  width={40}
                  height={40}
                  style={{ borderRadius: 10 }}
                />
              ) : (
                <div
                  className="placeholder"
                  style={{ width: 40, height: 40 }}
                  aria-hidden="true"
                >
                  {a.name.charAt(0)}
                </div>
              )}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{a.name}</span>
                <span style={{ fontSize: 12, color: 'var(--faint)' }}>
                  {a.role}
                </span>
              </div>
            </div>
            <span style={{ fontSize: 14, color: 'var(--text-2)' }}>
              {a.matches}
            </span>
            <div className="bar">
              <div style={{ width: `${Math.round((a.kills / max) * 100)}%` }} />
            </div>
            <span
              style={{ textAlign: 'right', font: '700 18px var(--font-head)' }}
            >
              {a.kills.toLocaleString('pt-BR')}
            </span>
          </div>
        ))}
      </section>
    </Layout>
  )
}

export default AgentesPage
