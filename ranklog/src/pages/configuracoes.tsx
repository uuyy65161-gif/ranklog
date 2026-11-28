import { useEffect, useState } from 'react'
import Layout from 'components/Layout'
import { defaultSettings } from 'data/sample'
import { LANGS, T, useLang, useT } from 'lib/i18n'

type Crosshair = { id: number; name: string; code: string }
type Settings = typeof defaultSettings

const STORAGE_KEY = 'ranklog:settings'

// Por enquanto salva no próprio computador (localStorage).
// No app final, isso vai pro nosso servidor, ligado à conta Riot.
function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return { ...defaultSettings, ...JSON.parse(raw) }
  } catch {}
  return defaultSettings
}

const ConfiguracoesPage = () => {
  const t = useT()
  const { lang, setLang } = useLang()
  const [s, setS] = useState<Settings>(defaultSettings)
  const [saved, setSaved] = useState(false)
  const [draftName, setDraftName] = useState('')
  const [draftCode, setDraftCode] = useState('')
  const [copied, setCopied] = useState<number | null>(null)

  useEffect(() => setS(load()), [])

  const update = (patch: Partial<Settings>) => {
    setS(prev => ({ ...prev, ...patch }))
    setSaved(false)
  }

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
      setSaved(true)
    } catch {}
  }

  const edpi = Math.round(
    (parseFloat(s.dpi) || 0) * (parseFloat(s.sens.replace(',', '.')) || 0)
  )

  const addCrosshair = () => {
    const code = draftCode.trim()
    if (!code) return
    const nextId = Math.max(0, ...s.crosshairs.map(c => c.id)) + 1
    const item: Crosshair = {
      id: nextId,
      name: draftName.trim() || `Retícula ${nextId}`,
      code
    }
    update({ crosshairs: [item, ...s.crosshairs] })
    setDraftName('')
    setDraftCode('')
  }

  const copy = async (c: Crosshair) => {
    try {
      await navigator.clipboard.writeText(c.code)
      setCopied(c.id)
    } catch {}
  }

  return (
    <Layout
      title="Configurações do jogo"
      subtitle="Guarde sua sensibilidade e suas retículas pra nunca mais perder."
      actions={
        <button type="button" className="btn primary" onClick={save}>
          {saved ? t('Salvo ✓') : t('Salvar configurações')}
        </button>
      }
    >
      <section className="card" style={{ gap: 14 }}>
        <h2 className="label">{t('Idioma do site')}</h2>
        <div
          role="group"
          aria-label={t('Idioma do site')}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
        >
          {LANGS.map(l => (
            <button
              key={l.id}
              type="button"
              className={`btn${l.id === lang ? ' primary' : ''}`}
              aria-pressed={l.id === lang}
              onClick={() => setLang(l.id)}
              style={{ borderRadius: 999 }}
            >
              {l.name}
            </button>
          ))}
        </div>
        <p className="hint">{t('O idioma fica salvo neste computador.')}</p>
      </section>

      <section
        className="card"
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16
        }}
      >
        <div style={{ flex: '1 1 320px' }}>
          <h2 className="label">
            <T>Privacidade do perfil</T>
          </h2>
          <p
            style={{
              marginTop: 8,
              fontSize: 14,
              color: 'var(--muted)',
              lineHeight: 1.5
            }}
          >
            {t(
              s.profilePublic
                ? 'Seu perfil está público: outros usuários do RankLog podem ver seu ranque e suas estatísticas.'
                : 'Seu perfil está bloqueado: ninguém além de você vê seus dados.'
            )}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={s.profilePublic}
          className={`btn${s.profilePublic ? ' primary' : ''}`}
          onClick={() => update({ profilePublic: !s.profilePublic })}
        >
          {t(s.profilePublic ? 'Público' : 'Bloqueado')}
        </button>
      </section>

      <section className="card" style={{ gap: 20 }}>
        <h2 className="label">
          <T>Sensibilidade</T>
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 20
          }}
        >
          <NumberField
            id="dpi"
            label="DPI do mouse"
            value={s.dpi}
            onChange={v => update({ dpi: v })}
          />
          <NumberField
            id="sens"
            label="Sensibilidade no jogo"
            value={s.sens}
            step="0.001"
            onChange={v => update({ sens: v })}
          />
          <NumberField
            id="zoom"
            label="Sensibilidade com zoom"
            value={s.zoom}
            step="0.01"
            onChange={v => update({ zoom: v })}
          />
          <NumberField
            id="hz"
            label="Polling rate (Hz)"
            value={s.hz}
            onChange={v => update({ hz: v })}
          />
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            alignItems: 'center',
            background: 'var(--surface-2)',
            borderRadius: 10,
            padding: '16px 20px'
          }}
        >
          <div>
            <div className="label">
              <T>eDPI</T>
            </div>
            <div
              style={{
                font: '700 30px var(--font-head)',
                color: 'var(--accent)'
              }}
            >
              {edpi.toLocaleString('pt-BR')}
            </div>
          </div>
          <span
            style={{
              fontSize: 14,
              color: 'var(--muted)',
              lineHeight: 1.5,
              flex: '1 1 260px'
            }}
          >
            <T>
              Calculado sozinho: DPI × sensibilidade. É o número que você usa
              pra comparar sua sensibilidade com a de outros jogadores.
            </T>
          </span>
        </div>
      </section>

      <section className="row">
        <div className="card" style={{ gap: 16 }}>
          <h2 className="label">
            <T>Salvar retícula</T>
          </h2>
          <div className="field">
            <label htmlFor="xname">
              <T>Nome</T>
            </label>
            <input
              id="xname"
              value={draftName}
              onChange={e => setDraftName(e.target.value)}
              placeholder={t('Ex.: Principal')}
            />
          </div>
          <div className="field">
            <label htmlFor="xcode">
              <T>Código da retícula</T>
            </label>
            <input
              id="xcode"
              value={draftCode}
              onChange={e => setDraftCode(e.target.value)}
              placeholder={t('Cole aqui o código copiado no jogo')}
              style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14 }}
            />
          </div>
          <button
            type="button"
            className="btn"
            style={{ alignSelf: 'flex-start' }}
            onClick={addCrosshair}
          >
            <T>+ Salvar retícula</T>
          </button>
          <p className="hint">
            <T>
              No jogo: Configurações › Retícula › Exportar código. Depois é só
              colar aqui.
            </T>
          </p>
        </div>

        <div className="card">
          <h2 className="label">
            <T>Minhas retículas</T> ({s.crosshairs.length})
          </h2>
          {s.crosshairs.map(c => (
            <div
              key={c.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                background: 'var(--surface-2)',
                borderRadius: 10,
                padding: '12px 14px'
              }}
            >
              <div style={{ flex: '1 1 auto', minWidth: 0 }}>
                <div style={{ fontWeight: 600 }}>{c.name}</div>
                <div
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 12,
                    color: 'var(--muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}
                >
                  {c.code}
                </div>
              </div>
              <button
                type="button"
                className="btn"
                onClick={() => copy(c)}
                aria-label={t('Copiar código da retícula {n}', { n: c.name })}
              >
                {t(copied === c.id ? 'Copiado' : 'Copiar')}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() =>
                  update({
                    crosshairs: s.crosshairs.filter(x => x.id !== c.id)
                  })
                }
                aria-label={t('Apagar retícula {n}', { n: c.name })}
              >
                <T>Apagar</T>
              </button>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}

function NumberField(props: {
  id: string
  label: string
  value: string
  step?: string
  onChange: (v: string) => void
}) {
  return (
    <div className="field">
      <label htmlFor={props.id}>
        <T>{props.label}</T>
      </label>
      <input
        id={props.id}
        type="number"
        step={props.step}
        inputMode="decimal"
        value={props.value}
        onChange={e => props.onChange(e.target.value)}
      />
    </div>
  )
}

export default ConfiguracoesPage
