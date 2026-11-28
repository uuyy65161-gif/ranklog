import { useCallback, useEffect, useRef, useState } from 'react'
import Layout from 'components/Layout'
import { T } from 'lib/i18n'

// Treino de mira próprio do RankLog.
// Alvos aparecem em lugares aleatórios; o jogador clica o mais rápido possível.
// Mede acertos, erros, precisão e tempo médio de reação, e salva o histórico.

type Mode = {
  id: string
  name: string
  size: number
  seconds: number
  description: string
}

const MODES: Mode[] = [
  {
    id: 'flick',
    name: 'Flick',
    size: 56,
    seconds: 30,
    description: 'Alvos médios. Treina a mira rápida de um ponto a outro.'
  },
  {
    id: 'precisao',
    name: 'Precisão',
    size: 30,
    seconds: 30,
    description:
      'Alvos pequenos, como a cabeça de longe. Treina o tiro certeiro.'
  },
  {
    id: 'aquecimento',
    name: 'Aquecimento',
    size: 70,
    seconds: 20,
    description: 'Alvos grandes e partida curta, pra antes de jogar.'
  }
]

type Result = {
  mode: string
  hits: number
  misses: number
  accuracy: number
  reaction: number
  date: string
}

const STORAGE_KEY = 'ranklog:training'

function loadHistory(): Result[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

function saveHistory(list: Result[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 30)))
  } catch {}
}

const TreinoPage = () => {
  const [mode, setMode] = useState<Mode>(MODES[0])
  const [running, setRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(MODES[0].seconds)
  const [target, setTarget] = useState({ x: 50, y: 50 })
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [reactions, setReactions] = useState<number[]>([])
  const [last, setLast] = useState<Result | null>(null)
  const [history, setHistory] = useState<Result[]>([])
  const spawnedAt = useRef(0)
  const arenaRef = useRef<HTMLDivElement>(null)

  useEffect(() => setHistory(loadHistory()), [])

  const spawn = useCallback(() => {
    // Posição em % dentro da arena, com margem para o alvo não sair da borda.
    setTarget({ x: 8 + Math.random() * 84, y: 10 + Math.random() * 80 })
    spawnedAt.current = performance.now()
  }, [])

  const start = () => {
    setHits(0)
    setMisses(0)
    setReactions([])
    setLast(null)
    setTimeLeft(mode.seconds)
    setRunning(true)
    spawn()
  }

  // Cronômetro
  useEffect(() => {
    if (!running) return
    if (timeLeft <= 0) {
      setRunning(false)
      return
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [running, timeLeft])

  // Quando acaba, salva o resultado
  useEffect(() => {
    if (running || timeLeft > 0 || hits + misses === 0) return
    const total = hits + misses
    const result: Result = {
      mode: mode.name,
      hits,
      misses,
      accuracy: Math.round((hits / total) * 100),
      reaction: reactions.length
        ? Math.round(reactions.reduce((a, b) => a + b, 0) / reactions.length)
        : 0,
      date: new Date().toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
    setLast(result)
    setHistory(prev => {
      const next = [result, ...prev]
      saveHistory(next)
      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const hitTarget = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!running) return
    setHits(h => h + 1)
    setReactions(r => [...r, performance.now() - spawnedAt.current])
    spawn()
  }

  const miss = () => {
    if (running) setMisses(m => m + 1)
  }

  const accuracy =
    hits + misses > 0 ? Math.round((hits / (hits + misses)) * 100) : 0
  const avgReaction = reactions.length
    ? Math.round(reactions.reduce((a, b) => a + b, 0) / reactions.length)
    : 0
  const best = history
    .filter(h => h.mode === mode.name)
    .sort((a, b) => b.hits - a.hits)[0]

  return (
    <Layout
      title="Treino de mira"
      subtitle="Clique nos alvos o mais rápido que conseguir. Errar o clique conta como erro."
      actions={
        <span className="pill">
          <T>Funciona sem a API da Riot</T>
        </span>
      }
    >
      <section
        style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}
        aria-label="Modos de treino"
      >
        {MODES.map(m => (
          <button
            key={m.id}
            type="button"
            className={`btn${m.id === mode.id ? ' primary' : ''}`}
            disabled={running}
            aria-pressed={m.id === mode.id}
            onClick={() => {
              setMode(m)
              setTimeLeft(m.seconds)
              setLast(null)
            }}
          >
            <T>{m.name}</T> · {m.seconds}s
          </button>
        ))}
      </section>
      <p className="hint" style={{ marginTop: -12 }}>
        <T>{mode.description}</T>
      </p>

      <section className="grid3" aria-label="Placar do treino">
        <div className="card">
          <span className="label">
            <T>Tempo</T>
          </span>
          <span className="bigNumber">{timeLeft}s</span>
        </div>
        <div className="card">
          <span className="label">
            <T>Acertos / erros</T>
          </span>
          <span className="bigNumber">
            <span style={{ color: 'var(--accent)' }}>{hits}</span>
            <span style={{ color: 'var(--faint)', fontSize: 28 }}>
              {' '}
              / {misses}
            </span>
          </span>
        </div>
        <div className="card">
          <span className="label">
            <T>Precisão · reação média</T>
          </span>
          <span className="bigNumber">
            {accuracy}%
            <span style={{ color: 'var(--faint)', fontSize: 24 }}>
              {' '}
              · {avgReaction} ms
            </span>
          </span>
        </div>
      </section>

      <div
        ref={arenaRef}
        onMouseDown={miss}
        style={{
          position: 'relative',
          height: 420,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          cursor: running ? 'crosshair' : 'default',
          userSelect: 'none'
        }}
      >
        {running ? (
          <button
            type="button"
            aria-label="Alvo"
            onMouseDown={hitTarget}
            style={{
              position: 'absolute',
              left: `${target.x}%`,
              top: `${target.y}%`,
              width: mode.size,
              height: mode.size,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, #fff 0 18%, var(--accent) 19% 55%, #0f1418 56% 62%, var(--accent) 63%)',
              cursor: 'crosshair'
            }}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              textAlign: 'center',
              padding: 24
            }}
          >
            {last ? (
              <>
                <div className="label">
                  <T>Resultado</T> · <T>{last.mode}</T>
                </div>
                <div style={{ font: '700 34px var(--font-head)' }}>
                  {last.hits} acertos · {last.accuracy}% · {last.reaction} ms
                </div>
                {best && best.hits === last.hits && (
                  <div style={{ color: 'var(--accent)' }}>
                    <T>Novo recorde nesse modo!</T>
                  </div>
                )}
              </>
            ) : (
              <div style={{ color: 'var(--muted)' }}>
                <T>Escolha um modo e aperte começar.</T>
              </div>
            )}
            <button type="button" className="btn primary" onClick={start}>
              {last ? 'Jogar de novo' : 'Começar'}
            </button>
          </div>
        )}
      </div>

      <section className="table" aria-label="Histórico de treinos">
        <div
          className="tr th"
          style={{ gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr 1fr' }}
        >
          <span>
            <T>Data</T>
          </span>
          <span>
            <T>Modo</T>
          </span>
          <span>
            <T>Acertos</T>
          </span>
          <span>
            <T>Erros</T>
          </span>
          <span>
            <T>Precisão</T>
          </span>
          <span>
            <T>Reação</T>
          </span>
        </div>
        {history.length === 0 && (
          <div
            className="tr"
            style={{ gridTemplateColumns: '1fr', color: 'var(--muted)' }}
          >
            <T>Nenhum treino ainda. Seus resultados ficam salvos aqui.</T>
          </div>
        )}
        {history.slice(0, 10).map((h, i) => (
          <div
            key={i}
            className="tr"
            style={{ gridTemplateColumns: '1.4fr 1fr 1fr 1fr 1fr 1fr' }}
          >
            <span style={{ color: 'var(--muted)' }}>{h.date}</span>
            <span>
              <T>{h.mode}</T>
            </span>
            <span>{h.hits}</span>
            <span>{h.misses}</span>
            <span>{h.accuracy}%</span>
            <span>{h.reaction} ms</span>
          </div>
        ))}
      </section>
    </Layout>
  )
}

export default TreinoPage
