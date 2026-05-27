// Direction 3 — PLAYFUL
// Warm cream/gold palette. Softer, illustrative accents, rounded.
// 3 screens: Story → Pledge → Volunteer

function PlayfulStory({ go, length = 3 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#FDF6E8', overflow: 'hidden' }}>
      <StatusBar dark={false} />

      {/* Soft decorative shapes — radial fades, consistent across the Playful direction */}
      <div style={{ position: 'absolute', top: -120, right: -80, width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(245,217,163,0.85) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', top: 40, left: -80, width: 220, height: 220,
        background: 'radial-gradient(circle, rgba(245,232,238,0.95) 0%, rgba(253,246,232,0) 65%)' }} />

      <button onClick={() => go('donate')} style={{
        position: 'absolute', top: 60, right: 20, zIndex: 10,
        color: '#545454', fontSize: 13, fontWeight: 600, padding: 6
      }}>Skip</button>

      <div style={{ position: 'absolute', top: 100, left: 28, right: 28, zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
          <div style={{ width: 8, height: 8, borderRadius: 99, background: '#D99543' }} />
          <div style={{ width: 8, height: 8, borderRadius: 99, background: '#851A46' }} />
          <div style={{ width: 8, height: 8, borderRadius: 99, background: '#D9B64E' }} />
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.14em', color: '#851A46', marginLeft: 6 }}>
            ELEPHAID
          </span>
        </div>

        <h1 style={{
          fontFamily: 'var(--display)', fontWeight: 700, fontSize: 46, lineHeight: 1.05,
          margin: '0 0 18px', color: '#851A46', letterSpacing: '-0.01em', textWrap: 'balance'
        }}>
          Hi friend —<br />
          <span style={{ color: '#1B1B1B' }}>meet </span>
          <span style={{ fontStyle: 'italic', color: '#D99543' }}>Nalini.</span>
        </h1>

        <div style={{
          position: 'relative', height: 220, borderRadius: 24, overflow: 'hidden',
          background: 'url(assets/elephant-portrait.jpg) center / cover no-repeat',
          marginBottom: 20,
          border: '4px solid #fff',
          boxShadow: '0 10px 24px rgba(133,26,70,0.12)',
          transform: 'rotate(-1.2deg)'
        }}>
          <div style={{
            position: 'absolute', bottom: 12, left: 12, padding: '6px 12px',
            background: '#fff', borderRadius: 99,
            fontSize: 11, fontWeight: 700, color: '#851A46', letterSpacing: '0.04em'
          }}>♥ 9 years old</div>
        </div>

        <p style={{ fontSize: 15, lineHeight: '24px', color: '#454444', margin: '0 0 6px' }}>
          She lost her mum to drought last year. She's safe now — thanks to a bunch of people who chipped in $10 each.
        </p>
        <p style={{ fontSize: 15, lineHeight: '24px', color: '#454444', margin: 0, fontWeight: 600 }}>
          Want to join them?
        </p>
      </div>

      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={0} color="#D99543" />
        <GoldButton onClick={() => go('pledge')}>
          Yes, count me in →
        </GoldButton>
      </div>
    </div>);

}

function PlayfulPledge({ go, length = 3 }) {
  const [amt, setAmt] = React.useState(25);
  const [freq, setFreq] = React.useState('monthly');
  const amounts = [
  { v: 10, emoji: '🌱', label: 'Seed' },
  { v: 25, emoji: '🌻', label: 'Sprout' },
  { v: 50, emoji: '🌳', label: 'Grove' },
  { v: 100, emoji: '🌲', label: 'Forest' }];

  return (
    <div style={{ position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, #FDF6E8 0%, #F5E8EE 100%)' }}>
      <StatusBar dark={false} />

      <div style={{ position: 'absolute', top: -100, left: -80, width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(245,217,163,0.75) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -60, right: -60, width: 240, height: 240,
        background: 'radial-gradient(circle, rgba(245,232,238,0.9) 0%, rgba(245,232,238,0) 65%)' }} />

      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, height: 52,
        display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <button onClick={() => go('story')} style={{
          width: 40, height: 40, borderRadius: 99, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#1B1B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div style={{ position: 'absolute', top: 130, left: 28, right: 28 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 36, lineHeight: 1.1,
          margin: '0 0 8px', color: '#851A46', letterSpacing: '-0.01em' }}>
          Pick your size.
        </h1>
        <p style={{ fontSize: 14, lineHeight: '22px', color: '#545454', margin: '0 0 20px' }}>
          Whatever fits. Even a little, regularly, changes things.
        </p>

        <div style={{
          display: 'inline-flex', gap: 4, padding: 4, background: '#fff',
          borderRadius: 99, marginBottom: 18,
          boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
        }}>
          {[['once', 'One-time'], ['monthly', 'Monthly ♥']].map(([k, l]) =>
          <button key={k} onClick={() => setFreq(k)} style={{
            padding: '8px 16px', borderRadius: 99, fontSize: 13, fontWeight: 700,
            background: freq === k ? '#851A46' : 'transparent',
            color: freq === k ? '#fff' : '#545454'
          }}>{l}</button>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
          {amounts.map((a) => {
            const active = amt === a.v;
            return (
              <button key={a.v} onClick={() => setAmt(a.v)} style={{
                padding: '16px 12px', borderRadius: 16,
                background: active ? '#851A46' : '#fff',
                color: active ? '#fff' : '#1B1B1B',
                border: active ? '2px solid #D9B64E' : '2px solid transparent',
                textAlign: 'left',
                boxShadow: active ?
                '0 8px 20px rgba(133,26,70,0.25)' :
                '0 2px 8px rgba(0,0,0,0.05)',
                transform: active ? 'translateY(-2px)' : 'none',
                transition: 'all 0.2s', margin: "2px"
              }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{a.emoji}</div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 24, fontWeight: 700, letterSpacing: -0.02 }}>
                  ${a.v}
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em',
                  textTransform: 'uppercase', color: active ? '#D9B64E' : '#8C8C8C', marginTop: 2 }}>
                  {a.label}
                </div>
              </button>);

          })}
        </div>

        <div style={{
          padding: '14px 18px', borderRadius: 16, background: '#fff',
          display: 'flex', gap: 14, alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          <div style={{ fontSize: 28 }}>🐘</div>
          <div style={{ fontSize: 13, lineHeight: '18px', color: '#454444' }}>
            <b style={{ color: '#851A46' }}>${amt}{freq === 'monthly' ? '/mo' : ''}</b> means Nalini gets her vitamins and a vet visit next week.
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={1} color="#D99543" />
        <TrustStrip />
        <GoldButton onClick={() => go('volunteer')}>
          Pledge ${amt}{freq === 'monthly' ? '/mo' : ''}  →
        </GoldButton>
      </div>
    </div>);

}

function PlayfulVolunteer({ go, length = 3 }) {
  const [picked, setPicked] = React.useState(new Set(['rangers', 'calls']));
  const toggle = (k) => {
    const s = new Set(picked);
    s.has(k) ? s.delete(k) : s.add(k);
    setPicked(s);
  };
  const options = [
  { k: 'rangers', t: 'Ranger stories', e: '📬' },
  { k: 'calls', t: 'Urgent calls', e: '📣' },
  { k: 'events', t: 'Local events', e: '🗓️' },
  { k: 'skills', t: 'Skill swap', e: '🛠️' },
  { k: 'adopt', t: 'Adopt a herd', e: '🐘' },
  { k: 'nope', t: 'Just donate', e: '🙏' }];

  return (
    <div style={{ position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, #F5E8EE 0%, #FDF6E8 100%)' }}>
      <StatusBar dark={false} />
      <div style={{ position: 'absolute', top: -100, right: -80, width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(245,217,163,0.8) 0%, rgba(245,232,238,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -80, left: -60, width: 260, height: 260,
        background: 'radial-gradient(circle, rgba(245,232,238,0.9) 0%, rgba(253,246,232,0) 65%)' }} />

      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, height: 52,
        display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <button onClick={() => go('pledge')} style={{
          width: 40, height: 40, borderRadius: 99, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#1B1B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div style={{ position: 'absolute', top: 130, left: 28, right: 28 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 36, lineHeight: 1.1,
          margin: '0 0 8px', color: '#851A46', letterSpacing: '-0.01em' }}>
          How would you like to help?
        </h1>
        <p style={{ fontSize: 14, lineHeight: '22px', color: '#545454', margin: '0 0 22px' }}>
          Pick a few. Change your mind anytime.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {options.map((o) => {
            const on = picked.has(o.k);
            return (
              <button key={o.k} onClick={() => toggle(o.k)} style={{
                padding: '18px 14px', borderRadius: 16,
                background: on ? '#851A46' : '#FDF6E8',
                color: on ? '#fff' : '#1B1B1B',
                textAlign: 'left', position: 'relative',
                border: on ? '2px solid #D9B64E' : '2px solid rgba(0,0,0,0.04)',
                boxShadow: on ? '0 6px 16px rgba(133,26,70,0.2)' : 'none',
                transform: on ? 'translateY(-2px)' : 'none',
                transition: 'all 0.2s'
              }}>
                <div style={{ fontSize: 26, marginBottom: 10 }}>{o.e}</div>
                <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>{o.t}</div>
                {on &&
                <div style={{ position: 'absolute', top: 12, right: 12,
                  width: 20, height: 20, borderRadius: 99, background: '#D9B64E',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7" stroke="#1B1B1B" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                }
              </button>);

          })}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={length - 1} color="#D99543" />
        <GoldButton onClick={() => go('done')}>
          That's me — finish up
        </GoldButton>
      </div>
    </div>);

}

// Extras
function PlayfulWelcome({ go, length, idx }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#851A46', overflow: 'hidden' }}>
      <StatusBar dark={true} />
      <div style={{ position: 'absolute', top: -120, left: -80, width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(217,149,67,0.55) 0%, rgba(133,26,70,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -140, right: -80, width: 360, height: 360,
        background: 'radial-gradient(circle, rgba(110,22,57,1) 0%, rgba(133,26,70,0) 65%)' }} />
      <div style={{ position: 'absolute', top: '30%', right: -120, width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(217,182,78,0.35) 0%, rgba(133,26,70,0) 60%)' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 32px', color: '#fff' }}>
        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 4, marginBottom: 18,
          marginLeft: -8
        }}>
          <div style={{ fontSize: 36, opacity: 0.55, lineHeight: 1, transform: 'translateY(6px)' }}>🐘</div>
          <div style={{ fontSize: 56, opacity: 0.78, lineHeight: 1, transform: 'translateY(2px)' }}>🐘</div>
          <div style={{ fontSize: 132, lineHeight: 1 }}>🐘</div>
        </div>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 56, lineHeight: 0.95,
          margin: '0 0 20px', letterSpacing: '-0.02em' }}>
          Oh <span style={{ fontStyle: 'italic', color: '#D9B64E' }}>hi!</span>
        </h1>
        <p style={{ fontSize: 16, lineHeight: '24px', color: 'rgba(255,255,255,0.85)', margin: 0 }}>
          Come in. The herd's waiting.
        </p>
      </div>
      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={idx} color="#D9B64E" inactiveColor="rgba(255,255,255,0.25)" />
        <GoldButton onClick={() => go('next')}>Let's go</GoldButton>
      </div>
    </div>);

}

function PlayfulImpact({ go, length, idx }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#FDF6E8', overflow: 'hidden' }}>
      <StatusBar dark={false} />
      <div style={{ position: 'absolute', top: -120, right: -80, width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(245,217,163,0.75) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -80, width: 260, height: 260,
        background: 'radial-gradient(circle, rgba(245,232,238,0.85) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, height: 52,
        display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <button onClick={() => go('prev')} style={{
          width: 40, height: 40, borderRadius: 99, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#1B1B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div style={{ position: 'absolute', top: 130, left: 28, right: 28 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 36, lineHeight: 1.1,
          margin: '0 0 20px', color: '#851A46' }}>Look what we did.</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
          ['🐘', '1,284 elephants', 'fed, watered, safe'],
          ['🌳', '12,400 acres', 'protected from clearing'],
          ['👥', '37 rangers', 'paid a fair wage']].
          map(([e, v, d]) =>
          <div key={v} style={{ display: 'flex', gap: 14, padding: 16, background: '#fff',
            borderRadius: 16, alignItems: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.04)' }}>
              <div style={{ fontSize: 32 }}>{e}</div>
              <div>
                <div style={{ fontFamily: 'var(--display)', fontSize: 22, fontWeight: 700, color: '#851A46' }}>{v}</div>
                <div style={{ fontSize: 12, color: '#545454', marginTop: 2 }}>{d}</div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={idx} color="#D99543" />
        <GoldButton onClick={() => go('next')}>So cool — what now?</GoldButton>
      </div>
    </div>);

}

function PlayfulThreat({ go, length, idx }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#FDF6E8', overflow: 'hidden' }}>
      <StatusBar dark={false} />
      <div style={{ position: 'absolute', top: -120, right: -80, width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(245,217,163,0.85) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', top: 40, left: -80, width: 220, height: 220,
        background: 'radial-gradient(circle, rgba(245,232,238,0.95) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -120, right: -80, width: 300, height: 300,
        background: 'radial-gradient(circle, rgba(245,217,163,0.7) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, height: 52,
        display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <button onClick={() => go('prev')} style={{
          width: 40, height: 40, borderRadius: 99, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#1B1B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>
      <div style={{ position: 'absolute', top: 130, left: 28, right: 28 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 36, lineHeight: 1.1,
          margin: '0 0 18px', color: '#851A46' }}>
          But there's a catch.
        </h1>
        <div style={{ padding: 20, borderRadius: 20, background: '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <div style={{ fontFamily: 'var(--display)', fontStyle: 'italic', fontSize: 28,
            fontWeight: 700, color: '#BF3326', lineHeight: 1.1, marginBottom: 10 }}>
            62% of their home is gone.
          </div>
          <div style={{ fontSize: 14, color: '#454444', lineHeight: '22px' }}>
            Not because of poaching anymore — because of farms, fences, and fires.
            Nalini's mum walked 40 miles looking for water.
          </div>
          <div style={{ marginTop: 16, padding: '10px 14px', background: '#FDF6E8', borderRadius: 10,
            fontSize: 13, color: '#545454', fontStyle: 'italic' }}>
            "We're not saving elephants from bad guys. We're saving them from us." — Sam, head ranger
          </div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Dots count={length} active={idx} color="#D99543" />
        <GoldButton onClick={() => go('next')}>Okay, let me help</GoldButton>
      </div>
    </div>);

}

function PlayfulDone({ go }) {
  return (
    <div style={{ position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, #FDF6E8 0%, #F5E8EE 100%)', overflow: 'hidden' }}>
      <StatusBar dark={false} />
      <div style={{ position: 'absolute', top: -120, left: -80, width: 320, height: 320,
        background: 'radial-gradient(circle, rgba(217,182,78,0.6) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', top: -60, right: -100, width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(217,149,67,0.45) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -60, width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(245,232,238,0.95) 0%, rgba(245,232,238,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: 20, right: -80, width: 240, height: 240,
        background: 'radial-gradient(circle, rgba(217,182,78,0.4) 0%, rgba(245,232,238,0) 65%)' }} />
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 32px 120px', textAlign: 'center' }}>
        <div style={{ fontSize: 80, marginBottom: 16 }}>🎉</div>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontStyle: 'italic',
          fontSize: 52, lineHeight: 1, margin: '0 0 16px', color: '#851A46' }}>
          You did it!
        </h1>
        <p style={{ fontSize: 16, color: '#1B1B1B', margin: 0, fontWeight: 500, lineHeight: '24px' }}>
          Nalini sends a trunk-hug. (Metaphorically. She's busy eating.)
        </p>
      </div>
      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 14 }}>
        <GoldButton onClick={() => go('story')}>Say hi to the app →</GoldButton>
      </div>
    </div>);

}

Object.assign(window, {
  PlayfulStory, PlayfulPledge, PlayfulVolunteer,
  PlayfulWelcome, PlayfulImpact, PlayfulThreat, PlayfulDone,
  PlayfulError
});

function PlayfulError({ go = () => {}, length = 5, idx = 2 }) {
  return (
    <div style={{ position: 'absolute', inset: 0,
      background: 'linear-gradient(180deg, #FDF6E8 0%, #F5E8EE 100%)', overflow: 'hidden' }}>
      <StatusBar dark={false} />
      <div style={{ position: 'absolute', top: -120, left: -80, width: 280, height: 280,
        background: 'radial-gradient(circle, rgba(255,238,236,0.95) 0%, rgba(253,246,232,0) 65%)' }} />
      <div style={{ position: 'absolute', bottom: -100, right: -60, width: 240, height: 240,
        background: 'radial-gradient(circle, rgba(245,217,163,0.55) 0%, rgba(245,232,238,0) 65%)' }} />

      <div style={{ position: 'absolute', top: 60, left: 0, right: 0, height: 52,
        display: 'flex', alignItems: 'center', padding: '0 16px' }}>
        <button onClick={() => go('pledge')} style={{
          width: 40, height: 40, borderRadius: 99, background: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" stroke="#1B1B1B" strokeWidth="2.2" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>

      <div style={{ position: 'absolute', top: 130, left: 28, right: 28 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: 36, lineHeight: 1.1,
          margin: '0 0 8px', color: '#851A46', letterSpacing: '-0.01em' }}>
          Oh, <span style={{ fontStyle: 'italic', color: '#BF3326' }}>shoot.</span>
        </h1>
        <p style={{ fontSize: 14, lineHeight: '22px', color: '#545454', margin: '0 0 24px' }}>
          Your bank wouldn't let that through. Happens to all of us. Nothing was charged.
        </p>

        <div style={{
          padding: 18, borderRadius: 18, background: '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: 14
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ fontSize: 28 }}>🐘</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#851A46' }}>
              Nalini's waiting — try again?
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#8C8C8C', lineHeight: '18px',
            padding: '10px 12px', background: '#FDF6E8', borderRadius: 10 }}>
            <b style={{ color: '#454444' }}>Reason:</b> Card declined (insufficient funds).
            Your card details are safe — Stripe never sends us the number.
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 44, left: 24, right: 24,
        display: 'flex', flexDirection: 'column', gap: 12 }}>
        <TrustStrip />
        <GoldButton onClick={() => go('pledge')}>Try again →</GoldButton>
        <button onClick={() => go('pledge')} style={{
          padding: '10px', fontSize: 13, fontWeight: 600, color: '#851A46'
        }}>Use another card</button>
      </div>
    </div>);

}