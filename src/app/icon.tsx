import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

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
          borderRadius: '9px',
          backgroundImage:
            'linear-gradient(135deg, #008C72 0%, #00A8E8 52%, #0047AB 100%)',
          color: '#FFFFFF',
          fontSize: '22px',
          fontWeight: 900,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        +
      </div>
    ),
    {
      ...size,
    }
  );
}
