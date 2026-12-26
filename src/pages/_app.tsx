import type { AppProps } from 'next/app'
import '@fontsource/bitter/latin-400.css'
import '@fontsource/bitter/latin-700.css'
import '@fontsource/bitter/latin-900.css'
import '@fontsource/courier-prime/latin-400.css'
import '@fontsource/courier-prime/latin-700.css'
import '@fontsource/libre-franklin/latin-400.css'
import '@fontsource/libre-franklin/latin-600.css'
import '@fontsource/libre-franklin/latin-800.css'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
