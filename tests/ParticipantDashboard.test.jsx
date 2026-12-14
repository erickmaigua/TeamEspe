import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Mock useAuth
vi.mock('../src/features/auth/useAuth', () => ({
  useAuth: () => ({
    user: { uid: 'test-uid', email: 'test@test.com', displayName: 'Jugador Test' },
    loading: false,
    isAdmin: false,
    isJuez: false,
  }),
}));

// Mock Firebase client and firestore SDK
vi.mock('../src/firebase/client', () => ({
  auth: {},
  db: {},
  storage: {},
}));

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(() => ({})),
  getDoc: vi.fn().mockResolvedValue({ exists: () => false }),
  collection: vi.fn(() => ({})),
  query: vi.fn(() => ({})),
  where: vi.fn(() => ({})),
  getCountFromServer: vi.fn().mockResolvedValue({ data: () => ({ count: 0 }) }),
}));

vi.mock('../src/firebase/services', () => ({
  updateUserProfile: vi.fn().mockResolvedValue(undefined),
  getMatchesByUser: vi.fn().mockResolvedValue([]),
}));

import ParticipantDashboard from '../src/features/dashboard/ParticipantDashboard';

describe('ParticipantDashboard', () => {
  it('renders dashboard heading and stats', async () => {
    render(
      <MemoryRouter>
        <ParticipantDashboard />
      </MemoryRouter>
    );
    expect(screen.getByText(/Panel del Participante/i)).toBeInTheDocument();
    expect(await screen.findByText(/Jugador Test/i)).toBeInTheDocument();
  });
});
