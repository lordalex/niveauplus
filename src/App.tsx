import React from 'react';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <main id="main-content" style={{ padding: '2rem' }}>
        <h1>Welcome to NiveauPlus</h1>
        <p>
          This is an accessible foundation for your application.
        </p>
      </main>
    </>
  );
}

export default App;
