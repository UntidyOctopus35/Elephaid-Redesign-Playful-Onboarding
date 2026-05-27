// Shared screen primitives — trimmed from the Claude Design bundle.
// Phone frame, status bar, dots, gold button, trust strip.

const PHONE_W = 390;
const PHONE_H = 844;

function Phone({ children, style }) {
  return (
    <div style={{
      position: 'relative', width: PHONE_W, height: PHONE_H,
      borderRadius: 54, background: '#000', padding: 10,
      boxShadow: '0 30px 60px rgba(0,0,0,0.22), 0 0 0 1px rgba(0,0,0,0.08)',
      fontFamily: 'var(--sans)', flexShrink: 0, ...style,
    }}>
      <div style={{
        position: 'relative', width: '100%', height: '100%',
        borderRadius: 44, overflow: 'hidden', background: '#fff',
      }}>
        <div style={{
          position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)',
          width: 118, height: 34, borderRadius: 20, background: '#000', zIndex: 60,
        }} />
        <StatusBar />
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 44 }}>
          {children}
        </div>
        <div style={{
          position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)',
          width: 130, height: 5, borderRadius: 99, background: 'rgba(0,0,0,0.4)', zIndex: 70,
        }} />
      </div>
    </div>
  );
}

function StatusBar({ dark = false }) {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 52,
      padding: '18px 28px 0', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', zIndex: 50, pointerEvents: 'none',
    }}>
      <span style={{
        fontSize: 16, fontWeight: 600, color: c, letterSpacing: -0.2,
        fontFamily: '-apple-system, "SF Pro", system-ui',
      }}>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="18" height="11" viewBox="0 0 18 11">
          <rect x="0" y="7" width="3" height="4" rx="0.6" fill={c}/>
          <rect x="4.5" y="5" width="3" height="6" rx="0.6" fill={c}/>
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.6" fill={c}/>
          <rect x="13.5" y="0" width="3" height="11" rx="0.6" fill={c}/>
        </svg>
        <svg width="16" height="11" viewBox="0 0 16 11">
          <path d="M8 3c2.2 0 4.2.9 5.7 2.3l1-1C12.9 2.5 10.5 1.4 8 1.4S3.1 2.5 1.3 4.3l1 1C3.8 3.9 5.8 3 8 3zm0 3.4c1.3 0 2.5.5 3.4 1.3l1-1c-1.2-1.1-2.7-1.8-4.4-1.8s-3.2.7-4.4 1.8l1 1C5.5 6.9 6.7 6.4 8 6.4z" fill={c}/>
          <circle cx="8" cy="9.5" r="1.3" fill={c}/>
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.5" y="0.5" width="21" height="11" rx="3" stroke={c} strokeOpacity="0.4" fill="none"/>
          <rect x="2" y="2" width="18" height="8" rx="1.5" fill={c}/>
          <path d="M23 4v4c.6-.2 1-1 1-2s-.4-1.8-1-2z" fill={c} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

function Dots({ count, active, color = '#851A46', inactiveColor = 'rgba(0,0,0,0.2)' }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{
          width: i === active ? 20 : 7, height: 7, borderRadius: 99,
          background: i === active ? color : inactiveColor,
          transition: 'all 0.3s',
        }} />
      ))}
    </div>
  );
}

function GoldButton({ children, onClick, style, fullWidth = true }) {
  return (
    <button onClick={onClick} style={{
      background: 'linear-gradient(180deg, #D9B64E 0%, #C9A63E 100%)',
      color: '#1B1B1B', padding: '14px 24px', borderRadius: 10,
      fontSize: 15, fontWeight: 700, letterSpacing: 0.2,
      width: fullWidth ? '100%' : 'auto',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      boxShadow: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(217,182,78,0.3)',
      ...style,
    }}>{children}</button>
  );
}

function TrustStrip({ variant = 'light', label = 'Secure payment by Stripe', style = {} }) {
  const dark = variant === 'dark';
  const soft = variant === 'soft';
  const c = dark ? 'rgba(255,255,255,0.72)' : soft ? '#8C8C8C' : '#545454';
  const accent = dark ? 'rgba(255,255,255,0.55)' : '#BFBFBF';
  const cardBg = dark ? 'rgba(255,255,255,0.14)' : '#F5F5F5';
  const cards = [
    <svg key="v" width="22" height="14" viewBox="0 0 22 14">
      <rect width="22" height="14" rx="2" fill={cardBg}/>
      <text x="11" y="10" textAnchor="middle" fontFamily="-apple-system, sans-serif"
            fontWeight="800" fontSize="7" letterSpacing="0.5" fill={c}>VISA</text>
    </svg>,
    <svg key="m" width="22" height="14" viewBox="0 0 22 14">
      <rect width="22" height="14" rx="2" fill={cardBg}/>
      <circle cx="9" cy="7" r="4" fill={c} opacity="0.65"/>
      <circle cx="13" cy="7" r="4" fill={c} opacity="0.4"/>
    </svg>,
    <svg key="a" width="22" height="14" viewBox="0 0 22 14">
      <rect width="22" height="14" rx="2" fill={cardBg}/>
      <text x="11" y="10" textAnchor="middle" fontFamily="-apple-system, sans-serif"
            fontWeight="800" fontSize="6" letterSpacing="0.2" fill={c}>AMEX</text>
    </svg>,
  ];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      gap: 10, fontSize: 11, fontWeight: 500, color: c, letterSpacing: 0.02, ...style,
    }}>
      <svg width="11" height="13" viewBox="0 0 11 13" fill="none" style={{ flexShrink: 0 }}>
        <rect x="1" y="6" width="9" height="6.5" rx="1" stroke={c} strokeWidth="1.1"/>
        <path d="M3 6V4a2.5 2.5 0 015 0v2" stroke={c} strokeWidth="1.1" fill="none"/>
      </svg>
      <span>{label}</span>
      <span style={{ color: accent }}>·</span>
      <div style={{ display: 'flex', gap: 4 }}>{cards}</div>
    </div>
  );
}

Object.assign(window, { Phone, StatusBar, Dots, GoldButton, TrustStrip, PHONE_W, PHONE_H });
