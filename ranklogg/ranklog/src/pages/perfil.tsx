import Link from 'next/link'
import Layout from 'components/Layout'
import { player, recentMatches } from 'data/sample'
import { T } from 'lib/i18n'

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
          <T>Cartão do jogador</T>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ font: '700 30px var(--font-head)' }}>
            {player.name}
            <span style={{ color: 'var(--faint)', fontWeight: 500 }}>
              #{player.tag}
            </span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--muted)' }}>
            <T>Título equipado:</T>{' '}
            <span style={{ color: 'var(--text)' }}>
              <T>{player.title}</T>
            </span>
          </div>
          <div className="hint">
            <T>Conta conectada pela Riot</T>
          </div>
        </div>
      </div>

      <div className="card">
        <span className="label">
          <T>Ranque atual</T>
        </span>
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
              <T>{player.rank}</T>
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              <T>Da última partida competitiva</T>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="grid3" aria-label="Resumo de partidas">
      <div className="card">
        <span className="label">
          <T>Partidas jogadas</T>
        </span>
        <span className="bigNumber">{fmt(player.totalMatches)}</span>
        <span className="hint">
          <T>Todas as filas registradas</T>
        </span>
      </div>
      <div className="card">
        <span className="label">
          <T>Jogando desde</T>
        </span>
        <span className="bigNumber">{sinceLabel}</span>
        <span className="hint">
          <T>Primeira partida encontrada:</T>{' '}
          {firstDate.toLocaleDateString('pt-BR')}
        </span>
      </div>
      <div className="card">
        <span className="label">
          <T>Partidas neste ato</T>
        </span>
        <span className="bigNumber" style={{ color: 'var(--accent)' }}>
          {player.actMatches}
        </span>
        <span className="hint">
          <T>{player.actName}</T>
        </span>
      </div>
    </section>

    <section className="table" aria-label="Últimas partidas">
      <div
        className="tr th"
        style={{ gridTemplateColumns: '1.2fr 1fr 1fr 1fr 1fr 1fr' }}
      >
        <span>
          <T>Últimas partidas</T>
        </span>
        <span>
          <T>Agente</T>
        </span>
        <span>
          <T>Resultado</T>
        </span>
        <span>
          <T>Placar</T>
        </span>
        <span>
          <T>K/D/A</T>
        </span>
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
            <span className="hint">
              {' '}
              · <T>{m.when}</T>
            </span>
          </span>
          <span>{m.agent}</span>
          <span
            style={{
              color: m.result === 'Vitória' ? 'var(--accent)' : 'var(--warn)',
              fontWeight: 600
            }}
          >
            <T>{m.result}</T>
          </span>
          <span>{m.score}</span>
          <span>{m.kda}</span>
          <Link
            href="/partida"
            style={{ color: 'var(--accent)', textAlign: 'right' }}
          >
            <T>Ver placar →</T>
          </Link>
        </div>
      ))}
    </section>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <Link href="/agentes" className="btn">
        <T>Ver kills por agente →</T>
      </Link>
      <Link href="/mapas" className="btn">
        <T>Ver desempenho nos mapas →</T>
      </Link>
    </div>
  </Layout>
)

export default PerfilPage
