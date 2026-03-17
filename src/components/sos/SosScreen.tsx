import React from 'react';
import { ArrowLeft, Phone, HelpCircle, AlertTriangle, AlertCircle } from 'lucide-react';

interface SosScreenProps {
  onBack: () => void;
}

export function SosScreen({ onBack }: SosScreenProps) {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg,#080c18 0%,#0a1020 60%,#060810 100%)', fontFamily: "'DM Sans',sans-serif", paddingTop: 80 }}>
      {/* Background glow */}
      <div style={{ position: 'fixed', inset: 0, background: 'radial-gradient(ellipse 60% 40% at 85% 20%, rgba(220,38,38,0.06), transparent)', pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, padding: '40px 5% 80px', maxWidth: 1100, margin: '0 auto' }}>

        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 44 }}>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, padding: '8px 18px', color: 'rgba(245,237,224,0.7)', fontSize: 14, fontWeight: 500, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
            <ArrowLeft size={15} /> Back
          </button>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 32, fontWeight: 700, color: '#f5ede0', letterSpacing: -0.5, display: 'flex', alignItems: 'center', gap: 12 }}>
              <AlertCircle color="#ef4444" size={28} />
              SOS & Help
            </h1>
          </div>
          <div style={{ width: 85 }} /> {/* Balance back button */}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 32 }}>

          {/* Left Column: Common Questions */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '32px 36px', alignSelf: 'start' }}>
            <h2 style={{ fontSize: 18, color: '#c4721a', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <HelpCircle size={20} />
              ❓ Common Questions (Symptom Check)
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>Why am I feeling weak or tired?</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,237,224,0.6)', lineHeight: 1.6 }}>Recovery after illness can cause fatigue. Rest and follow your medication schedule.</p>
              </div>
              
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>Is mild fever or discomfort normal?</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,237,224,0.6)', lineHeight: 1.6 }}>Some symptoms may occur during recovery, but they should improve gradually.</p>
              </div>
              
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>I missed a medicine — what should I do?</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,237,224,0.6)', lineHeight: 1.6 }}>Take it when you remember unless it's close to the next dose.</p>
              </div>
              
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#f5ede0', marginBottom: 6 }}>Why am I not feeling better yet?</h3>
                <p style={{ fontSize: 14, color: 'rgba(245,237,224,0.6)', lineHeight: 1.6 }}>Recovery takes time. Monitor your symptoms and follow instructions carefully.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Warning & Emergency */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            
            {/* Warning Signs */}
            <div style={{ background: 'rgba(220,38,38,0.05)', border: '1px solid rgba(220,38,38,0.15)', borderRadius: 20, padding: '32px 36px' }}>
              <h2 style={{ fontSize: 18, color: '#f87171', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <AlertTriangle size={20} />
                ⚠️ Warning Signs (Important)
              </h2>
              
              <p style={{ fontSize: 14, color: 'rgba(245,237,224,0.7)', marginBottom: 16 }}>Watch for these symptoms:</p>
              
              <ul style={{ margin: 0, paddingLeft: 22, color: '#f5ede0', fontSize: 15, lineHeight: 1.8, fontWeight: 500, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li>Severe breathlessness</li>
                <li>Chest pain</li>
                <li>Confusion or dizziness</li>
                <li>Repeated vomiting</li>
                <li>High fever that doesn’t reduce</li>
              </ul>
              
              <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(220,38,38,0.2)', fontSize: 14, color: '#f87171', fontWeight: 500, fontStyle: 'italic' }}>
                👉 These may indicate your condition is worsening.
              </div>
            </div>

            {/* Emergency CTA */}
            <div style={{ background: 'rgba(220,38,38,0.12)', border: '2px solid rgba(220,38,38,0.3)', borderRadius: 20, padding: '32px 36px', textAlign: 'center' }}>
              <h2 style={{ fontSize: 22, color: '#ef4444', fontWeight: 700, marginBottom: 12 }}>🔴 Emergency Help</h2>
              <p style={{ fontSize: 15, color: '#fca5a5', marginBottom: 24, fontWeight: 500 }}>Experiencing serious symptoms? Act immediately.</p>
              
              <button 
                onClick={() => window.location.href = "tel:112"}
                style={{ 
                  width: '100%', 
                  padding: '16px 24px', 
                  background: '#ef4444', 
                  color: '#fff', 
                  border: 'none', 
                  borderRadius: 12, 
                  fontSize: 16, 
                  fontWeight: 700, 
                  display: 'inline-flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: 12, 
                  cursor: 'pointer',
                  boxShadow: '0 8px 32px rgba(220,38,38,0.4)',
                  fontFamily: "'DM Sans',sans-serif",
                  transition: 'transform 0.2s, background 0.2s'
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#dc2626'; (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#ef4444'; (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; }}
              >
                🔴 Call Emergency (112)
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
