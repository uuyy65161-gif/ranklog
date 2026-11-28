import Layout from 'components/Layout'

// Rascunho simples. Revise antes de publicar o app de verdade.

const PrivacidadePage = () => (
  <Layout
    title="Privacidade"
    subtitle="Como o RankLog usa os seus dados."
    actions={<span />}
  >
    <div className="card" style={{ gap: 16, lineHeight: 1.6, maxWidth: 820 }}>
      <p>
        <b>O que coletamos:</b> quando você conecta a sua conta Riot, recebemos
        o seu Riot ID e os dados das suas partidas de VALORANT pela API oficial
        da Riot. As configurações e os treinos de mira que você salva também
        ficam guardados.
      </p>
      <p>
        <b>Quem pode ver:</b> ao conectar a conta, o seu perfil fica público
        para outros usuários do RankLog. Você pode deixar o perfil privado a
        qualquer momento em Configurações do jogo.
      </p>
      <p>
        <b>O que nunca fazemos:</b> não mostramos dados de ninguém durante uma
        partida, não lemos a memória do jogo e não vendemos os seus dados.
      </p>
      <p>
        <b>Desconectar:</b> você pode desconectar a sua conta Riot quando
        quiser. Ao desconectar, seus dados deixam de aparecer no RankLog.
      </p>
      <p className="hint">
        Rascunho. Este texto será revisado antes do lançamento.
      </p>
    </div>
  </Layout>
)

export default PrivacidadePage
