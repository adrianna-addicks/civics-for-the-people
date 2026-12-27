import { Head, Html, Main, NextScript } from 'next/document'
import { EARLY } from '../lib/place'

export default function Document() {
  return (
    <Html lang="en">
      <Head><script dangerouslySetInnerHTML={{ __html: EARLY }} /></Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
