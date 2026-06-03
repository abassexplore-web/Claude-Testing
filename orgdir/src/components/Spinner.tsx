import React from 'react';

export default function Spinner({ text = 'Loading...' }: { text?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 20px', gap: 14 }}>
      <div style={{
        width: 40, height: 40, border: '3px solid #e5e7eb',
        borderTop: '3px solid #0066ff', borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ color: '#6b7280', fontSize: 14 }}>{text}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <div style={{ fontSize: 48 }}>⚠️</div>
      <p style={{ marginTop: 12, color: '#ef4444', fontWeight: 600 }}>{message}</p>
      {onRetry && <button onClick={onRetry} style={{ marginTop: 12, padding: '8px 20px', background: '#0066ff', color: '#fff', borderRadius: 8, fontWeight: 600 }}>Retry</button>}
    </div>
  );
}
