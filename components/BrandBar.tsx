import Link from 'next/link'

// Small top bar with the My Feedback name, linking back to the home page.
// Used on Privacy, Terms, Log in and the password pages.
export default function BrandBar() {
  return (
    <div className="max-w-2xl mx-auto w-full mb-6">
      <Link
        href="/"
        className="text-xl font-extrabold tracking-tight"
        style={{ color: '#0f3d36' }}
      >
        My Feedback
      </Link>
    </div>
  )
}
