import Link from 'next/link'
import { useRouter } from 'next/router'
import type { ReactNode } from 'react'
import { useT } from 'lib/i18n'

const icons: Record<string, ReactNode> = {
  perfil: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </>
  ),
  buscar: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </>
  ),
  ranking: (
    <>
      <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M17 6h3v2a3 3 0 0 1-3 3M7 6H4v2a3 3 0 0 0 3 3" />
    </>
  ),
  agentes: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </>
  ),
  mapas: (
    <>
      <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
      <path d="M9 4v14M15 6v14" />
    </>
  ),
  mira: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
    </>
  ),
  treino: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  robo: (
    <>
      <rect x="6" y="4" width="12" height="9" rx="3" />
      <path d="M9 8h.01M15 8h.01M12 13v3M8 21v-5h8v5" />
    </>
  ),
  ia: (
    <>
      <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" />
      <path d="M18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z" />
    </>
  ),
  configuracoes: (
    <>
      <path d="M4 6h10M4 12h4M12 12h8M4 18h12" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="18" cy="18" r="2" />
    </>
  ),
  sair: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </>
  )
}

const links = [
  { href: '/perfil', label: 'Perfil', icon: 'perfil' },
  { href: '/buscar', label: 'Buscar jogador', icon: 'buscar' },
  { href: '/ranking', label: 'Ranking', icon: 'ranking' },
  { href: '/agentes', label: 'Agentes', icon: 'agentes' },
  { href: '/mapas', label: 'Mapas', icon: 'mapas' },
  { href: '/mira', label: 'Mira', icon: 'mira' },
  { href: '/treino', label: 'Treino de mira', icon: 'treino' },
  { href: '/treino3d', label: 'Treino bolinhas', icon: 'mira' },
  { href: '/treino-robos', label: 'Treino robôs', icon: 'robo' },
  { href: '/analise', label: 'Análise IA', icon: 'ia' },
  { href: '/configuracoes', label: 'Configurações', icon: 'configuracoes' }
]

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  )
}

type Props = {
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
}

export default function Layout({ title, subtitle, actions, children }: Props) {
  const { pathname } = useRouter()
  const t = useT()

  return (
    <div className="app">
      <nav className="sidebar" aria-label={t('Menu')}>
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" width={28} height={28} alt="" />
          RankLog
        </div>

        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`navLink${pathname === link.href ? ' active' : ''}`}
            aria-current={pathname === link.href ? 'page' : undefined}
          >
            <Icon name={link.icon} />
            {t(link.label)}
          </Link>
        ))}

        <div className="spacer" />

        <Link href="/" className="navLink">
          <Icon name="sair" />
          {t('Sair')}
        </Link>
      </nav>

      <main className="content">
        <div className="pageHeader">
          <div>
            <h1>{t(title)}</h1>
            {subtitle && <p>{t(subtitle)}</p>}
          </div>
          {actions ?? <span className="pill">{t('Dados de exemplo')}</span>}
        </div>

        {children}

        <p className="legal">
          {t(
            'RankLog não é endossado pela Riot Games. VALORANT é marca registrada da Riot Games, Inc.'
          )}{' '}
          ·{' '}
          <Link href="/privacidade" style={{ textDecoration: 'underline' }}>
            {t('Privacidade')}
          </Link>
        </p>
      </main>
    </div>
  )
}
