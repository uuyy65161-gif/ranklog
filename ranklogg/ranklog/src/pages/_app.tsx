import 'styles/globals.scss'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import { LangProvider } from 'lib/i18n'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <LangProvider>
      <Head>
        <title>RankLog</title>
      </Head>
      <Component {...pageProps} />
    </LangProvider>
  )
}
