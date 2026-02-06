import React, { useState } from 'react';

function App() {
  const [copied, setCopied] = useState(false);
  const installCommand = 'pnpm install niveauplus';

  const handleCopy = () => {
    navigator.clipboard.writeText(installCommand)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy:', err);
      });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <main id="main-content" style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h1>Welcome to NiveauPlus</h1>
        <p>
          This is an accessible foundation for your application.
        </p>

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          background: 'rgba(128,128,128,0.1)',
          borderRadius: '8px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '1rem',
          border: '1px solid rgba(128,128,128,0.2)'
        }}>
          <code style={{ fontFamily: 'monospace', fontSize: '1rem' }}>{installCommand}</code>
          <button
            onClick={handleCopy}
            aria-label={copied ? "Copied to clipboard" : "Copy install command"}
            style={{
              padding: '0.5rem 1rem',
              cursor: 'pointer',
              background: copied ? '#047857' : 'transparent',
              color: copied ? '#fff' : 'inherit',
              border: '1px solid currentColor',
              borderRadius: '4px',
              fontWeight: 'bold',
              transition: 'all 0.2s ease',
              minWidth: '80px'
            }}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </main>
    </>
  );
}

export default App;
