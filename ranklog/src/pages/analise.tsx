import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from 'components/Layout'
import { aim, agents, maps } from 'data/sample'
import { HISTORY_KEY, type SavedTraining } from 'components/TrainerPage'
import { useT } from 'lib/i18n'

// Análise de desempenho.
// Prévia: o relatório é montado por regras a partir dos números.
// No app final, os mesmos números vão para uma IA no nosso servidor,
// que escreve o relatório.

type Item = {
  title: string
  text: string
  vars?: Record<string, string | number>
}

function avg(list: number[]) {
  return list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0
}

const AnalisePage = () => {
  const t = useT()
  const [training, setTraining] = useState<SavedTraining[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY)
      if (raw) setTraining(JSON.parse(raw))
    } catch {}
  }, [])

  // ----- Números do jogo -----
  const hsRecent = avg(aim.lastMatchesHs.slice(-10))
  const hsOld = avg(aim.lastMatchesHs.slice(0, 10))
  const hsTrend = Math.round((hsRecent - hsOld) * 10) / 10
  const sortedMaps = [...maps].sort((a, b) => b.winRate - a.winRate)
  const bestMap = sortedMaps[0]
  const worstMap = sortedMaps[sortedMaps.length - 1]
  const topAgent = [...agents].sort(
    (a, b) => b.kills / b.matches - a.kills / a.matches
  )[0]

  // ----- Números do treino -----
  const balls = training.filter(x => x.mode === 'bolinhas')
  const bots = training.filter(x => x.mode === 'robos')
  const acc = (l: SavedTraining[]) =>
    Math.round(avg(l.map(x => (x.shots ? (x.hits / x.shots) * 100 : 0))))
  const reaction = Math.round(
    avg(balls.map(x => x.avgReaction).filter(Boolean))
  )
  const expiredAvg = Math.round(avg(balls.map(x => x.expired)) * 10) / 10

  // ----- Relatório -----
  const strengths: Item[] = []
  const improve: Item[] = []
  const plan: Item[] = []

  if (bestMap.winRate >= 55) {
    strengths.push({
      title: 'Mapa forte: {map}',
      text: 'Você vence {rate}% das partidas nesse mapa. Use o que funciona nele nos outros mapas.',
      vars: { map: bestMap.name, rate: bestMap.winRate }
    })
  }
  strengths.push({
    title: 'Melhor agente: {agent}',
    text: 'Média de {kpm} abates por partida com esse agente.',
    vars: {
      agent: topAgent.name,
      kpm: (topAgent.kills / topAgent.matches).toFixed(1)
    }
  })
  if (hsTrend > 0) {
    strengths.push({
      title: 'Headshot subindo',
      text: 'Sua taxa de HS subiu {n} pontos nas últimas 10 partidas.',
      vars: { n: hsTrend }
    })
  }

  if (aim.head < aim.hsTarget) {
    improve.push({
      title: 'Mira na altura da cabeça',
      text: 'Só {head}% dos seus tiros acertam a cabeça e {body}% vão no peito. A mira está baixa na hora do duelo.',
      vars: { head: aim.head, body: aim.body }
    })
  }
  if (aim.legs >= 8) {
    improve.push({
      title: 'Muito tiro na perna',
      text: '{legs}% dos tiros vão nas pernas. Isso costuma vir de spray longo de longe. Atire em rajadas curtas.',
      vars: { legs: aim.legs }
    })
  }
  if (worstMap.winRate < 45) {
    improve.push({
      title: 'Mapa fraco: {map}',
      text: 'Você vence só {rate}% em {map}, e o seu pior agente lá é {agent}. Teste outro agente nesse mapa.',
      vars: {
        map: worstMap.name,
        rate: worstMap.winRate,
        agent: worstMap.worst.agent
      }
    })
  }
  if (balls.length > 0 && expiredAvg >= 3) {
    improve.push({
      title: 'Reação lenta no treino',
      text: 'Em média {n} bolinhas somem antes de você atirar. Treine no modo Fácil até zerar as perdidas.',
      vars: { n: expiredAvg }
    })
  }
  if (bots.length > 0 && acc(bots) < 45) {
    improve.push({
      title: 'Precisão em alvo andando',
      text: 'Sua precisão contra robôs andando é {acc}%. Acompanhe o alvo antes de atirar.',
      vars: { acc: acc(bots) }
    })
  }

  plan.push({
    title: 'Aquecimento (5 min)',
    text: 'Treino bolinhas no Fácil, só com a pistola, buscando zero perdidas.'
  })
  plan.push({
    title: 'Cabeça (5 min)',
    text: 'Treino robôs no Médio mirando só na cabeça. Meta: {target}% de HS.',
    vars: { target: aim.hsTarget }
  })
  plan.push({
    title: 'Velocidade (5 min)',
    text: 'Treino bolinhas no Difícil. Diminua o tamanho da bolinha quando passar de 70% de precisão.'
  })

  const Section = ({
    title,
    items,
    color
  }: {
    title: string
    items: Item[]
    color: string
  }) => (
    <section className="card" style={{ borderRadius: 20, gap: 14 }}>
      <h2 className="label" style={{ color }}>
        {t(title)}
      </h2>
      {items.length === 0 && (
        <p className="hint">{t('Nada por aqui ainda.')}</p>
      )}
      {items.map((it, i) => (
        <div key={i} style={{ display: 'flex', gap: 14 }}>
          <span
            style={{
              flex: '0 0 auto',
              width: 28,
              height: 28,
              borderRadius: 999,
              background: 'var(--surface-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 13,
              color
            }}
          >
            {i + 1}
          </span>
          <div>
            <div style={{ fontWeight: 600 }}>{t(it.title, it.vars)}</div>
            <div
              style={{
                fontSize: 14,
                color: 'var(--muted)',
                lineHeight: 1.55,
                marginTop: 4
              }}
            >
              {t(it.text, it.vars)}
            </div>
          </div>
        </div>
      ))}
    </section>
  )

  const Num = ({ label, value }: { label: string; value: string }) => (
    <div className="card" style={{ borderRadius: 20, gap: 6 }}>
      <span className="label">{t(label)}</span>
      <span style={{ font: '700 30px var(--font-head)' }}>{value}</span>
    </div>
  )

  return (
    <Layout
      title="Análise IA"
      subtitle="Um relatório do seu jogo e do seu treino, com o que melhorar."
      actions={<span className="pill">{t('Prévia')}</span>}
    >
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 16
        }}
        aria-label={t('Resumo')}
      >
        <Num label="HS no jogo" value={`${aim.head}%`} />
        <Num
          label="Tendência de HS"
          value={`${hsTrend > 0 ? '+' : ''}${hsTrend}`}
        />
        <Num
          label="Precisão no treino"
          value={training.length ? `${acc(training)}%` : '—'}
        />
        <Num
          label="Reação no treino"
          value={reaction ? `${reaction} ms` : '—'}
        />
        <Num label="Treinos feitos" value={String(training.length)} />
      </section>

      <div className="row">
        <Section title="Pontos fortes" items={strengths} color="#6fdc8c" />
        <Section title="O que melhorar" items={improve} color="var(--accent)" />
      </div>
      <Section title="Plano de treino de hoje" items={plan} color="#8ab4ff" />

      {training.length === 0 && (
        <p className="hint">
          {t('Faça alguns treinos para a análise ficar mais completa:')}{' '}
          <Link href="/treino3d" style={{ textDecoration: 'underline' }}>
            {t('Treino bolinhas')}
          </Link>{' '}
          ·{' '}
          <Link href="/treino-robos" style={{ textDecoration: 'underline' }}>
            {t('Treino robôs')}
          </Link>
        </p>
      )}

      <p className="hint">
        {t(
          'Prévia: por enquanto o relatório é montado por regras a partir dos seus números. No app final, uma IA vai ler suas partidas e seus treinos e escrever um relatório personalizado.'
        )}
      </p>
    </Layout>
  )
}

export default AnalisePage
