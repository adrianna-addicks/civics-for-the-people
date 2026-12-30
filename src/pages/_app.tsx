import type { AppProps } from 'next/app'
import '@fontsource/courier-prime/latin-400.css'
import '@fontsource/courier-prime/latin-700.css'
import '@fontsource/kanit/latin-900-italic.css'
import '@fontsource/kanit/latin-ext-900-italic.css'
import '@fontsource/barlow/latin-400.css'
import '@fontsource/barlow/latin-600.css'
import '@fontsource/barlow/latin-800.css'
import '@fontsource/permanent-marker/latin-400.css'
import { PlaceProvider } from '../lib/place'
import '../styles/globals.css'
import '../styles/phone.css'
import '../styles/compare.css'

export default function App({ Component, pageProps }: AppProps) {
  return <PlaceProvider><Component {...pageProps} /></PlaceProvider>
}
