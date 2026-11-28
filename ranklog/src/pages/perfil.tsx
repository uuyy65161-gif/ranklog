import Link from 'next/link'
import Layout from 'components/Layout'
import { player, recentMatches } from 'data/sample'

const fmt = (n: number) => n.toLocaleString('pt-BR')
const firstDate = new Date(player.firstMatch + 'T12:00:00')
const sinceLabel = firstDate.toLocaleDateString('pt-BR', {
  month: 'short',
  year: 'numeric'
})

const PerfilPage = () => (
  <Layout title="Perfil">
    <section className="row">
      <div
        className="card"
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 20,
          flex: '2 1 420px'
        }}
      >
        <div
          className="placeholder"
          style={{ width: 96, height: 96, fontSize: 11 }}
        >
          Cartão do jogador
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ font: '700 30px var(--font-head)' }}>
            {player.name}
            <span style={{ color: 'var(--faint)', fontWeight: 500 }}>
              #{player.tag}
            </span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--muted)' }}>
            Título equipado:{' '}
            <span style={{ color: 'var(--text)' }}>{player.title}</span>
          </div>
          <div className="hint">Conta conectada pela Riot</div>
        </div>
      </div>

      <div className="card">
        <span className="label">Ranque atual</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            className="placeholder"
            style={{ width: 56, height: 56 }}
            aria-label="Ícone do ranque"
          >
            ◆
          </div>
          <div>
            <div style={{ font: '700 26px var(--font-head)' }}>
              {player.rank}
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              Da última partida competitiva
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="grid3" aria-label="Resumo de partidas">
      <div className="card">
        <span className="label">Partidas jogadas</span>
        <span className="bigNumber">{fmt(player.totalMatches)}</span>
        <span className="hint">Todas as filas registradas</span>
      </div>
      <div className="card">
        <span className="label">Jogando desde</span>
        <span className="bigNumber">{sinceLabel}</span>
        <span className="hint">
          Primeira partida encontrada: {firstDate.toLocaleDateString('pt-BR')}
        </span>
      </div>
      <div className="card">
        <span className="label">Partidas neste ato</span>
        <span className="bigNumber" style={{ color: 'var(--accent)' }}>
          {player.actMatches}
        </span>
        <span className="hint">{player.actName}</span>
      </div>
    </section>

    <section className="table" aria-label="Últimas partidas">
      <div
        className="tr th"
        style={{ gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1fr 1fr' }}
      >
        <span>Últimas partidas</span>
        <span>Agente</span>
        <span>Resultado</span>
        <span>Placar</span>
        <span>K/D/A</span>
        <span />
      </div>
      {recentMatches.map(m => (
        <div
          key={m.id}
          className="tr"
          style={{ gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1fr 1fr' }}
        >
          <span>
            <b>{m.map}</b>
            <span className="hint"> · {m.when}</span>
          </span>
          <span>{m.agent}</span>
          <span
            style={{
              color: m.result === 'Vitória' ? 'var(--accent)' : 'var(--warn)',
              fontWeight: 600
            }}
          >
            {m.result}
          </span>
          <span>{m.score}</span>
          <span>{m.kda}</span>
          <Link
            href="/partida"
            style={{ color: 'var(--accent)', textAlign: 'right' }}
          >
            Ver placar →
          </Link>
        </div>
      ))}
    </section>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <Link href="/agentes" className="btn">
        Ver kills por agente →
      </Link>
      <Link href="/mapas" className="btn">
        Ver desempenho nos mapas →
      </Link>
    </div>
  </Layout>
)

export default PerfilPage
