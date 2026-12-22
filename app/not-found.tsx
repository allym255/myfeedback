import Link from 'next/link'
import { DEMO_LINK, WHATSAPP_LINK } from '@/lib/site'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <Link href="/" className="text-2xl font-extrabold tracking-tight mb-6" style={{ color: '#0f3d36' }}>
        My Feedback
      </Link>
      <h1 className="text-xl font-semibold text-gray-900 mb-2">This page doesn&apos;t exist.</h1>
      <p className="text-gray-600 mb-8">The link may be old or mistyped.</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="px-5 py-3 rounded-xl font-semibold text-white"
          style={{ background: '#0f3d36' }}
        >
          Go to the home page
        </Link>
        <a
          href={DEMO_LINK}
          className="px-5 py-3 rounded-xl font-semibold border-2"
          style={{ borderColor: '#0f3d36', color: '#0f3d36' }}
        >
          {WHATSAPP_LINK && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/whatsapp-glyph-green.svg"
              alt=""
              aria-hidden="true"
              className="inline-block w-5 h-5 mr-2 align-[-4px]"
            />
          )}
          {WHATSAPP_LINK ? 'Chat on WhatsApp' : 'Contact us'}
        </a>
      </div>
    </div>
  )
}
