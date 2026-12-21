import Script from 'next/script'
import { landingMarkup } from '@/lib/landing-markup'

export default function Page() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: landingMarkup }} />
      <Script src="/bin2.js" strategy="afterInteractive" />
    </>
  )
}
