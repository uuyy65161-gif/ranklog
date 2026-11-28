import { useState } from 'react'
import Layout from 'components/Layout'
import { appUsers } from 'data/sample'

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
        <label htmlFor="busca">Nome#tag</label>
        <input
          id="busca"
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Ex.: Lua#mira"
        />
      </div>

      <section className="table" aria-label="Resultados">
        <div
          className="tr th"
          style={{ gridTemplateColumns: '2fr 1.4fr 1fr 1fr 1.2fr' }}
        >
          <span>Jogador</span>
          <span>Ranque</span>
          <span>HS</span>
          <span>K/D</span>
          <span>Agente principal</span>
        </div>
        {results.length === 0 && (
          <div
            className="tr"
            style={{ gridTemplateColumns: '1fr', color: 'var(--muted)' }}
          >
            Ninguém encontrado. A pessoa pode não usar o RankLog ou ter
            bloqueado o perfil.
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
        Só aparecem jogadores que conectaram a conta Riot no RankLog e não
        bloquearam o perfil.
      </p>
    </Layout>
  )
}

export default BuscarPage
