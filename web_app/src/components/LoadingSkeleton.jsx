import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div className="glass-card hero-card">
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div className="shimmer" style={{ width: 160, height: 28 }} />
          <div className="shimmer" style={{ width: 110, height: 28, borderRadius: 999 }} />
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '24px 0',
          }}
        >
          <div className="shimmer" style={{ width: 150, height: 76 }} />
          <div className="shimmer" style={{ width: 96, height: 96, borderRadius: '50%' }} />
        </div>
        <div className="shimmer" style={{ width: '100%', height: 42 }} />
      </div>

      <div className="dashboard-grid">
        <div className="col-stack">
          <div className="glass-card" style={{ padding: 20 }}>
            <div className="shimmer" style={{ width: 140, height: 16, marginBottom: 14 }} />
            <div style={{ display: 'flex', gap: 10 }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="shimmer" style={{ width: 72, height: 110 }} />
              ))}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 20 }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="shimmer"
                style={{ width: '100%', height: 32, marginBottom: i < 5 ? 10 : 0 }}
              />
            ))}
          </div>
        </div>

        <div className="col-stack">
          <div className="details-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card" style={{ padding: 16 }}>
                <div className="shimmer" style={{ width: 80, height: 12, marginBottom: 10 }} />
                <div className="shimmer" style={{ width: 95, height: 24 }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
