import Layout from 'components/Layout'
import { matchDetail } from 'data/sample'
import { T } from 'lib/i18n'

// Placar DEPOIS da partida.
// Ranque e estatísticas só aparecem para quem usa o RankLog e não bloqueou.
// Os outros aparecem só com o agente.

type Player = (typeof matchDetail.ally)[number]

const cols = '2.2fr 1.4fr 1.2fr 0.8fr'

function Row({ p }: { p: Player }) {
  const visible = p.linked && !p.blocked
  return (
    <div className="tr" style={{ gridTemplateColumns: cols }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          className="placeholder"
          style={{ width: 36, height: 36 }}
          aria-hidden="true"
        >
          {p.agent.charAt(0)}
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>
            {visible ? (
              <>
                {p.name}
                <span style={{ color: 'var(--faint)', fontWeight: 400 }}>
                  #{p.tag}
                </span>
              </>
            ) : (
              <span style={{ color: 'var(--muted)' }}>
                <T>{p.blocked ? 'Perfil bloqueado' : 'Não usa o RankLog'}</T>
              </span>
            )}
          </div>
          <div style={{ fontSize: 12, color: 'var(--faint)' }}>{p.agent}</div>
        </div>
      </div>
      <span>{visible ? p.rank : '—'}</span>
      <span>{visible ? p.kda : '—'}</span>
      <span>{visible ? `${p.hs}%` : '—'}</span>
    </div>
  )
}

function Team({ title, players }: { title: string; players: Player[] }) {
  return (
    <section className="table" aria-label={title}>
      <div className="tr th" style={{ gridTemplateColumns: cols }}>
        <span>
          <T>{title}</T>
        </span>
        <span>
          <T>Ranque</T>
        </span>
        <span>
          <T>K/D/A</T>
        </span>
        <span>
          <T>HS</T>
        </span>
      </div>
      {players.map((p, i) => (
        <Row key={i} p={p} />
      ))}
    </section>
  )
}

const PartidaPage = () => {
  const m = matchDetail
  const won = m.score.ally > m.score.enemy
  return (
    <Layout title={m.map} subtitle="Placar da partida que já terminou.">
      <div
        className="card"
        style={{ alignItems: 'center', textAlign: 'center' }}
      >
        <span className="label">
          <T>{won ? 'Vitória' : 'Derrota'}</T>
        </span>
        <span className="bigNumber">
          <span style={{ color: won ? 'var(--accent)' : 'var(--warn)' }}>
            {m.score.ally}
          </span>
          <span style={{ color: 'var(--faint)' }}> – </span>
          {m.score.enemy}
        </span>
      </div>

      <Team title="Seu time" players={m.ally} />
      <Team title="Time inimigo" players={m.enemy} />

      <p className="hint">
        <T>
          Ranque e estatísticas aparecem só para quem conectou a conta no
          RankLog e não bloqueou o perfil. Nada é mostrado durante a partida.
        </T>
      </p>
    </Layout>
  )
}

export default PartidaPage
