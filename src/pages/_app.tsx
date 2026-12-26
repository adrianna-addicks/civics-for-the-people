import type { AppProps } from 'next/app'
import '@fontsource/overpass/latin-400.css'
import '@fontsource/overpass/latin-700.css'
import '@fontsource/overpass/latin-900.css'
import '@fontsource/lilita-one/latin-400.css'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
