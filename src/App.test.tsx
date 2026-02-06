import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import App from './App';

describe('App', () => {
  // Mock clipboard
  const writeTextMock = vi.fn().mockResolvedValue(undefined);

  // Handle navigator.clipboard which might be read-only or undefined in jsdom
  Object.defineProperty(navigator, 'clipboard', {
    value: {
      writeText: writeTextMock,
    },
    writable: true,
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders the main heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Welcome to NiveauPlus');
  });

  it('renders the skip to content link', () => {
    render(<App />);
    const skipLink = screen.getByRole('link', { name: /skip to main content/i });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  it('copies install command on button click', async () => {
    render(<App />);

    const copyButton = screen.getByRole('button', { name: /copy install command/i });
    expect(copyButton).toBeInTheDocument();

    fireEvent.click(copyButton);

    expect(writeTextMock).toHaveBeenCalledWith('pnpm install niveauplus');

    // Check for feedback state
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /copied to clipboard/i })).toBeInTheDocument();
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });
});
