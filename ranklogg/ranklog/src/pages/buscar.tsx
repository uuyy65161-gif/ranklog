import { useState } from 'react'
import Layout from 'components/Layout'
import { appUsers } from 'data/sample'
import { T } from 'lib/i18n'

// Busca só entre quem usa o RankLog e não bloqueou o perfil.
// Quem nunca conectou a conta não aparece aqui.

const BuscarPage = () => {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const visible = appUsers.filter(u => u.isPublic)
  const results = q
    ? visible.filter(u => `${u.name}#${u.tag}`.toLowerCase().includes(q))
    : visible

  return (
    <Layout
      title="Buscar jogador"
      subtitle="Veja o perfil de quem usa o RankLog e deixou o perfil público."
    >
      <div className="field" style={{ maxWidth: 520 }}>
        <label htmlFor="busca">
          <T>Nome#tag</T>
        </label>
        <input
          id="busca"
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Lua#mira"
        />
      </div>

      <section className="table" aria-label="Resultados">
        <div
          className="tr th"
          style={{ gridTemplateColumns: '2fr 1.4fr 1fr 1fr 1.2fr' }}
        >
          <span>
            <T>Jogador</T>
          </span>
          <span>
            <T>Ranque</T>
          </span>
          <span>
            <T>HS</T>
          </span>
          <span>
            <T>K/D</T>
          </span>
          <span>
            <T>Agente principal</T>
          </span>
        </div>
        {results.length === 0 && (
          <div
            className="tr"
            style={{ gridTemplateColumns: '1fr', color: 'var(--muted)' }}
          >
            <T>
              Ninguém encontrado. A pessoa pode não usar o RankLog ou ter
              bloqueado o perfil.
            </T>
          </div>
        )}
        {results.map(u => (
          <div
            key={u.name + u.tag}
            className="tr"
            style={{ gridTemplateColumns: '2fr 1.4fr 1fr 1fr 1.2fr' }}
          >
            <span style={{ fontWeight: 600 }}>
              {u.name}
              <span style={{ color: 'var(--faint)', fontWeight: 400 }}>
                #{u.tag}
              </span>
            </span>
            <span>{u.rank}</span>
            <span>{u.hs}%</span>
            <span>{u.kd.toFixed(2)}</span>
            <span>{u.mainAgent}</span>
          </div>
        ))}
      </section>

      <p className="hint">
        <T>
          Só aparecem jogadores que conectaram a conta Riot no RankLog e não
          bloquearam o perfil.
        </T>
      </p>
    </Layout>
  )
}

export default BuscarPage
