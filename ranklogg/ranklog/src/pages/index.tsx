import Link from 'next/link'
import { T } from 'lib/i18n'

// Tela 1 · Login
// Por enquanto o botão só leva ao Perfil. Com a chave de produção,
// ele abre o login da Riot (RSO) e volta pro app com a conta conectada.

const LoginPage = () => (
  <main
    style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      gap: 32
    }}
  >
    <div
      className="card"
      style={{
        width: '100%',
        maxWidth: 440,
        padding: '48px 40px',
        alignItems: 'center',
        textAlign: 'center',
        gap: 24
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" width={56} height={56} alt="" />
      <div>
        <h1 style={{ font: '700 36px var(--font-head)' }}>RankLog</h1>
        <p style={{ marginTop: 8, color: 'var(--muted)', lineHeight: 1.5 }}>
          <T>Seu ranque, suas partidas e seus melhores mapas em um só lugar.</T>
        </p>
      </div>
      <Link
        href="/perfil"
        className="btn primary"
        style={{ width: '100%', minHeight: 52, fontSize: 16 }}
      >
        <T>Entrar com a conta Riot</T>
      </Link>
      <p
        style={{
          fontSize: 13,
          color: 'var(--muted)',
          lineHeight: 1.55,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          padding: '14px 16px',
          textAlign: 'left'
        }}
      >
        <T>
          Ao conectar sua conta Riot, o seu perfil e as suas estatísticas de
          VALORANT ficam visíveis para outros usuários do RankLog. Você pode
          deixar o perfil privado ou desconectar a conta quando quiser.
        </T>{' '}
        <Link href="/privacidade" style={{ textDecoration: 'underline' }}>
          <T>Saiba mais</T>
        </Link>
      </p>
    </div>
    <p
      className="legal"
      style={{ maxWidth: 560, textAlign: 'center', marginTop: 0 }}
    >
      <T>
        RankLog não é endossado pela Riot Games e não reflete as opiniões da
        Riot Games ou de qualquer pessoa envolvida na produção ou gestão de
        propriedades da Riot Games. VALORANT é marca registrada da Riot Games,
        Inc.
      </T>
    </p>
  </main>
)

export default LoginPage
