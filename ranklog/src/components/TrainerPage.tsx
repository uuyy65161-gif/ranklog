import { useCallback, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Layout from 'components/Layout'
import { T, useT } from 'lib/i18n'
import type {
  Difficulty,
  LiveStats,
  ModeId,
  TrainerResult,
  WeaponId
} from 'components/AimTrainer3D'

// Página de treino 3D, usada por "Treino bolinhas" e "Treino robôs".

const AimTrainer3D = dynamic(() => import('components/AimTrainer3D'), {
  ssr: false,
  loading: () => (
    <div className="card">
      <T>Carregando o treino 3D…</T>
    </div>
  )
})

const TEXT: Record<
  ModeId,
  { title: string; subtitle: string; levels: Record<Difficulty, string> }
> = {
  bolinhas: {
    title: 'Treino bolinhas',
    subtitle: 'Uma bolinha por vez, pulando pela parede. Se demorar, ela some.',
    levels: {
      facil:
        'Bolinha grande. Fica 3 s na tela e demora um pouco pra reaparecer.',
      medio: 'Bolinha média. Fica 1,9 s na tela.',
      dificil:
        'Bolinha pequena (ou do tamanho que você escolher). Fica menos de 1 s e reaparece na hora.'
    }
  },
  robos: {
    title: 'Treino robôs',
    subtitle: 'Robôs andando de um lado pro outro. Cabeça mata com 1 tiro.',
    levels: {
      facil: '2 robôs andando devagar. Corpo: 2 tiros.',
      medio: '3 robôs em velocidade média. Corpo: 2 tiros.',
      dificil: '3 robôs rápidos que mudam de direção do nada. Corpo: 3 tiros.'
    }
  }
}

const LEVELS: { id: Difficulty; name: string }[] = [
  { id: 'facil', name: 'Fácil' },
  { id: 'medio', name: 'Médio' },
  { id: 'dificil', name: 'Difícil' }
]

const WEAPON_LIST: { id: WeaponId; name: string; key: string }[] = [
  { id: 'rifle', name: 'Rifle', key: '1' },
  { id: 'pistola', name: 'Pistola', key: '2' },
  { id: 'revolver', name: 'Revólver', key: '3' }
]

const SECONDS = 30
export const ACCENT = '#FF7A45'
const EMPTY: LiveStats = {
  timeLeft: SECONDS,
  hits: 0,
  misses: 0,
  expired: 0,
  kills: 0,
  shots: 0
}

export type SavedTraining = TrainerResult & { date: string; ts: number }
export const HISTORY_KEY = 'ranklog:training3d:v3'

function loadSettings(): Record<string, unknown> {
  try {
    const raw = localStorage.getItem('ranklog:settings')
    if (raw) return JSON.parse(raw)
  } catch {}
  return {}
}

function Pills<K extends string>(props: {
  label: string
  items: { id: K; name: string; key?: string }[]
  value: K
  onChange: (v: K) => void
}) {
  const t = useT()
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 10
      }}
      role="group"
      aria-label={t(props.label)}
    >
      <span className="label" style={{ minWidth: 110 }}>
        {t(props.label)}
      </span>
      {props.items.map(it => (
        <button
          key={it.id}
          type="button"
          className={`btn${it.id === props.value ? ' primary' : ''}`}
          aria-pressed={it.id === props.value}
          onClick={() => props.onChange(it.id)}
          style={{ borderRadius: 999 }}
        >
          {it.key && <span style={{ opacity: 0.6 }}>{it.key}</span>}{' '}
          {t(it.name)}
        </button>
      ))}
    </div>
  )
}

function Stat({
  label,
  value,
  color
}: {
  label: string
  value: string | number
  color?: string
}) {
  const t = useT()
  return (
    <div className="card" style={{ borderRadius: 20, gap: 6 }}>
      <span className="label">{t(label)}</span>
      <span style={{ font: '700 34px var(--font-head)', color }}>{value}</span>
    </div>
  )
}

export default function TrainerPage({ mode }: { mode: ModeId }) {
  const text = TEXT[mode]
  const t = useT()
  const [difficulty, setDifficulty] = useState<Difficulty>('medio')
  const [weapon, setWeapon] = useState<WeaponId>('pistola')
  const [volume, setVolume] = useState(0.6)
  const [sens, setSens] = useState('0.35')
  const [ballSize, setBallSize] = useState(0.15)
  const [round, setRound] = useState(0)
  const [live, setLive] = useState<LiveStats>(EMPTY)
  const [result, setResult] = useState<SavedTraining | null>(null)
  const [history, setHistory] = useState<SavedTraining[]>([])

  useEffect(() => {
    const st = loadSettings()
    if (st.sens) setSens(String(st.sens))
    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      if (raw) setHistory(JSON.parse(raw))
      const v = localStorage.getItem('ranklog:volume')
      if (v !== null) setVolume(Number(v))
      const b = localStorage.getItem('ranklog:ballSize')
      if (b !== null) setBallSize(Number(b))
    } catch {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('ranklog:volume', String(volume))
      localStorage.setItem('ranklog:ballSize', String(ballSize))
    } catch {}
  }, [volume, ballSize])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const w = WEAPON_LIST.find(x => x.key === e.key)
      if (w) setWeapon(w.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const sensNum = parseFloat(sens.replace(',', '.')) || 0.35

  // Salva a sensibilidade junto com as Configurações do jogo
  const saveSens = (v: string) => {
    setSens(v)
    try {
      const st = loadSettings()
      localStorage.setItem(
        'ranklog:settings',
        JSON.stringify({ ...st, sens: v })
      )
    } catch {}
  }

  const onTick = useCallback((s: LiveStats) => setLive(s), [])
  const onEnd = useCallback((r: TrainerResult) => {
    const saved: SavedTraining = {
      ...r,
      ts: Date.now(),
      date: new Date().toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    }
    setResult(saved)
    setHistory(prev => {
      const all = [saved, ...prev].slice(0, 60)
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(all))
      } catch {}
      return all
    })
  }, [])

  const restart = () => {
    setResult(null)
    setLive(EMPTY)
    setRound(r => r + 1)
  }

  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)
  const nameOf = (list: { id: string; name: string }[], id: string) =>
    list.find(x => x.id === id)?.name ?? id
  const mine = history.filter(h => h.mode === mode)
  const customSize = mode === 'bolinhas' && difficulty === 'dificil'

  return (
    <Layout
      title={text.title}
      subtitle={text.subtitle}
      actions={
        <span className="pill">
          {t('Sensibilidade')}: {sensNum}
        </span>
      }
    >
      <section className="card" style={{ borderRadius: 20, gap: 14 }}>
        <Pills
          label="Dificuldade"
          items={LEVELS}
          value={difficulty}
          onChange={d => {
            setDifficulty(d)
            restart()
          }}
        />
        <Pills
          label="Arma"
          items={WEAPON_LIST}
          value={weapon}
          onChange={setWeapon}
        />

        {customSize && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 10
            }}
          >
            <label htmlFor="size" className="label" style={{ minWidth: 110 }}>
              {t('Tamanho da bolinha')}
            </label>
            <input
              id="size"
              type="range"
              min={0.06}
              max={0.4}
              step={0.01}
              value={ballSize}
              onChange={e => setBallSize(Number(e.target.value))}
              onMouseUp={restart}
              onTouchEnd={restart}
              onKeyUp={restart}
              style={{ width: 220, accentColor: 'var(--accent)' }}
            />
            <span
              aria-hidden="true"
              style={{
                width: Math.max(6, ballSize * 90),
                height: Math.max(6, ballSize * 90),
                borderRadius: '50%',
                background: ACCENT
              }}
            />
            <span className="hint">{Math.round(ballSize * 200)} cm</span>
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10
          }}
        >
          <label htmlFor="sens" className="label" style={{ minWidth: 110 }}>
            {t('Sensibilidade')}
          </label>
          <input
            id="sens"
            type="number"
            step="0.001"
            min="0.01"
            inputMode="decimal"
            value={sens}
            onChange={e => saveSens(e.target.value)}
            onBlur={restart}
            style={{
              width: 110,
              minHeight: 40,
              background: 'var(--surface-2)',
              color: 'var(--text)',
              border: '1px solid var(--border-strong)',
              borderRadius: 8,
              padding: '0 10px',
              fontSize: 15
            }}
          />
          <span className="hint">
            {t('Coloque a mesma sensibilidade que você usa no VALORANT.')}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10
          }}
        >
          <label htmlFor="vol" className="label" style={{ minWidth: 110 }}>
            {t('Volume')}
          </label>
          <input
            id="vol"
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
            style={{ width: 220, accentColor: 'var(--accent)' }}
          />
          <span className="hint">{Math.round(volume * 100)}%</span>
        </div>

        <p className="hint">{t(text.levels[difficulty])}</p>
      </section>

      <section
        aria-label={t('Placar')}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 16
        }}
      >
        <Stat label="Tempo" value={`${live.timeLeft}s`} />
        <Stat label="Acertos" value={live.hits} color="var(--accent)" />
        <Stat label="Erros" value={live.misses} color="#ffb199" />
        {mode === 'bolinhas' ? (
          <Stat label="Perdidas" value={live.expired} color="#ff8a8a" />
        ) : (
          <Stat label="Abates" value={live.kills} />
        )}
        <Stat label="Precisão" value={`${pct(live.hits, live.shots)}%`} />
      </section>

      {result ? (
        <div
          className="card"
          style={{
            alignItems: 'center',
            textAlign: 'center',
            gap: 16,
            padding: 40,
            borderRadius: 20
          }}
        >
          <span className="label">
            {t('Resultado')} · {t(nameOf(LEVELS, result.difficulty))} ·{' '}
            {t(nameOf(WEAPON_LIST, result.weapon))}
          </span>
          <span style={{ font: '700 30px var(--font-head)' }}>
            {t('{a} acertos · {b} erros', { a: result.hits, b: result.misses })}
            {result.mode === 'bolinhas'
              ? ' · ' + t('{n} perdidas', { n: result.expired })
              : ' · ' + t('{n} abates', { n: result.kills })}
          </span>
          <span className="hint">
            {t('Precisão {p}% · tempo médio de reação {ms} ms', {
              p: pct(result.hits, result.shots),
              ms: result.avgReaction
            })}
          </span>
          <button
            type="button"
            className="btn primary"
            style={{ borderRadius: 999 }}
            onClick={restart}
          >
            {t('Jogar de novo')}
          </button>
        </div>
      ) : (
        <AimTrainer3D
          key={`${mode}-${difficulty}-${round}-${
            customSize ? ballSize : ''
          }-${sensNum}`}
          seconds={SECONDS}
          sens={sensNum}
          accent={ACCENT}
          mode={mode}
          difficulty={difficulty}
          weapon={weapon}
          volume={volume}
          ballSize={customSize ? ballSize : undefined}
          onTick={onTick}
          onEnd={onEnd}
        />
      )}

      <section
        className="table"
        style={{ borderRadius: 20 }}
        aria-label={t('Histórico')}
      >
        <div
          className="tr th"
          style={{
            gridTemplateColumns: '1.2fr 0.9fr 1fr 0.8fr 0.8fr 0.9fr 0.9fr'
          }}
        >
          <span>{t('Data')}</span>
          <span>{t('Nível')}</span>
          <span>{t('Arma')}</span>
          <span>{t('Acertos')}</span>
          <span>{t('Erros')}</span>
          <span>{t(mode === 'bolinhas' ? 'Perdidas' : 'Abates')}</span>
          <span>{t('Reação')}</span>
        </div>
        {mine.length === 0 && (
          <div
            className="tr"
            style={{ gridTemplateColumns: '1fr', color: 'var(--muted)' }}
          >
            {t('Nenhum treino ainda.')}
          </div>
        )}
        {mine.slice(0, 10).map((h, i) => (
          <div
            key={i}
            className="tr"
            style={{
              gridTemplateColumns: '1.2fr 0.9fr 1fr 0.8fr 0.8fr 0.9fr 0.9fr'
            }}
          >
            <span style={{ color: 'var(--muted)' }}>{h.date}</span>
            <span>{t(nameOf(LEVELS, h.difficulty))}</span>
            <span>{t(nameOf(WEAPON_LIST, h.weapon))}</span>
            <span>{h.hits}</span>
            <span>{h.misses}</span>
            <span>{mode === 'bolinhas' ? h.expired : h.kills}</span>
            <span>{h.avgReaction} ms</span>
          </div>
        ))}
      </section>

      <p className="hint">
        {t(
          'O treino lê o movimento “cru” do mouse e usa o mesmo cálculo de sensibilidade e campo de visão (103°) do jogo. Use o botão ⛶ para tela cheia.'
        )}
      </p>
    </Layout>
  )
}
