import { ImageResponse } from 'next/og'

export const alt = 'My Feedback: guest feedback by QR code for UAE restaurants'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The picture shown when the site link is shared on WhatsApp, Instagram, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0f3d36',
          color: '#ffffff',
          padding: '70px 80px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 800 }}>My Feedback</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 800, lineHeight: 1.1 }}>
            Hear it from your guests first, not from a bad review.
          </div>
          <div style={{ display: 'flex', fontSize: 32, color: '#cfe3de', marginTop: 28 }}>
            QR code guest feedback for UAE restaurants, cafés and hotels
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            background: '#f2a900',
            color: '#2a2000',
            fontSize: 30,
            fontWeight: 700,
            padding: '14px 28px',
            borderRadius: 16,
          }}
        >
          Free for 30 days
        </div>
      </div>
    ),
    size
  )
}
