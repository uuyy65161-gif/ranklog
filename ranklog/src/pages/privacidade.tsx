import Layout from 'components/Layout'
import { T } from 'lib/i18n'

// Rascunho simples. Revise antes de publicar o app de verdade.

const PARTS = [
  {
    title: 'O que coletamos:',
    text: 'quando você conecta a sua conta Riot, recebemos o seu Riot ID e os dados das suas partidas de VALORANT pela API oficial da Riot. As configurações e os treinos de mira que você salva também ficam guardados.'
  },
  {
    title: 'Quem pode ver:',
    text: 'ao conectar a conta, o seu perfil fica público para outros usuários do RankLog. Você pode deixar o perfil privado a qualquer momento em Configurações do jogo.'
  },
  {
    title: 'O que nunca fazemos:',
    text: 'não mostramos dados de ninguém durante uma partida, não lemos a memória do jogo e não vendemos os seus dados.'
  },
  {
    title: 'Desconectar:',
    text: 'você pode desconectar a sua conta Riot quando quiser. Ao desconectar, seus dados deixam de aparecer no RankLog.'
  }
]

const PrivacidadePage = () => (
  <Layout
    title="Privacidade"
    subtitle="Como o RankLog usa os seus dados."
    actions={<span />}
  >
    <div className="card" style={{ gap: 16, lineHeight: 1.6, maxWidth: 820 }}>
      {PARTS.map(p => (
        <p key={p.title}>
          <b>
            <T>{p.title}</T>
          </b>{' '}
          <T>{p.text}</T>
        </p>
      ))}
      <p className="hint">
        <T>Rascunho. Este texto será revisado antes do lançamento.</T>
      </p>
    </div>
  </Layout>
)

export default PrivacidadePage
