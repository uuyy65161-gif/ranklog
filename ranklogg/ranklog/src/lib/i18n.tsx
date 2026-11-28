import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState
} from 'react'
import { translations } from 'lib/translations'

// Idiomas do site. O texto original (chave) é o português.
export type Lang = 'pt' | 'en' | 'es'

export const LANGS: { id: Lang; name: string }[] = [
  { id: 'pt', name: 'Português' },
  { id: 'en', name: 'English' },
  { id: 'es', name: 'Español' }
]

const STORAGE_KEY = 'ranklog:lang'

type Ctx = { lang: Lang; setLang: (l: Lang) => void }
const LangContext = createContext<Ctx>({ lang: 'pt', setLang: () => undefined })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
      if (saved && LANGS.some(l => l.id === saved)) {
        setLangState(saved)
        return
      }
    } catch {}
    // primeira visita: usa o idioma do navegador
    const nav = navigator.language.slice(0, 2)
    if (nav === 'en' || nav === 'es') setLangState(nav)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {}
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}

// t('Texto em português', { n: 3 }) → texto no idioma escolhido.
// Use {nome} no texto para trocar por valores.
export function useT() {
  const { lang } = useLang()
  return useCallback(
    (text: string, vars?: Record<string, string | number>) => {
      let out = lang === 'pt' ? text : translations[text]?.[lang] ?? text
      if (vars)
        for (const k of Object.keys(vars))
          out = out.split(`{${k}}`).join(String(vars[k]))
      return out
    },
    [lang]
  )
}

// <T>Texto</T> para traduzir texto direto no JSX
export function T({
  children,
  vars
}: {
  children: string
  vars?: Record<string, string | number>
}) {
  const t = useT()
  return <>{t(children, vars)}</>
}
