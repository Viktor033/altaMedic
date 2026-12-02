import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt =
  'altamedic — fábrica de amoblamientos hospitalarios';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          borderTop: '14px solid #0047AB',
          borderBottom: '14px solid #008C72',
          padding: '60px 72px',
          color: '#0F172A',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top brand lockup matching the attached official logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '18px',
                backgroundImage:
                  'linear-gradient(135deg, #008C72 0%, #00A8E8 52%, #0047AB 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '36px',
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              +
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  display: 'flex',
                  fontSize: '42px',
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                }}
              >
                <span style={{ color: '#008C72' }}>alta</span>
                <span style={{ color: '#0047AB' }}>medic</span>
              </div>
              <span
                style={{
                  marginTop: '6px',
                  fontSize: '16px',
                  fontWeight: 700,
                  color: '#003A8C',
                }}
              >
                fábrica de amoblamientos hospitalarios
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '10px 18px',
              borderRadius: '999px',
              backgroundColor: '#EEF5FF',
              border: '2px solid #0047AB',
              color: '#003A8C',
              fontSize: '16px',
              fontWeight: 800,
            }}
          >
            +30 AÑOS · ANMAT
          </div>
        </div>

        {/* Main B2B proposition */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              fontSize: '50px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#0F172A',
            }}
          >
            14 líneas de amoblamiento hospitalario directo de fábrica
          </div>
          <div
            style={{
              marginTop: '20px',
              fontSize: '23px',
              lineHeight: 1.45,
              color: '#334155',
            }}
          >
            Camas manuales y eléctricas, camillas, partos, cunas, carros,
            kinesiología y diseños personalizados con envíos a todo el país.
          </div>
        </div>

        {/* Clean footer strip */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #E2E8F0',
            paddingTop: '22px',
            fontSize: '18px',
            fontWeight: 700,
          }}
        >
          <span style={{ color: '#008C72' }}>
            25 de Mayo 367, Capitán Bermúdez, Santa Fe
          </span>
          <span style={{ color: '#0047AB' }}>altamedic.com.ar</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
