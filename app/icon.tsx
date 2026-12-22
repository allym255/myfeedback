import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

// Browser tab icon: a white "M" on the brand green.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f3d36',
          color: '#ffffff',
          fontSize: 22,
          fontWeight: 800,
          borderRadius: 7,
        }}
      >
        M
      </div>
    ),
    size
  )
}
