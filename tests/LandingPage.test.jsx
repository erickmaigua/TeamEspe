import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const mockUseClubSettings = vi.fn();

vi.mock('../src/hooks/useClubSettings', () => ({
  useClubSettings: () => mockUseClubSettings(),
}));

import LandingPage from '../src/pages/LandingPage';

describe('LandingPage — Club Team ESPE', () => {
  beforeEach(() => {
    mockUseClubSettings.mockReturnValue({
      comparsasFormUrl: '',
      comparsasDate: 'Miércoles 23 de diciembre de 2026 • 12:15',
      comparsasLocation: 'ESPE — Campus Santo Domingo',
      comparsasActive: true,
      loading: false,
    });
  });

  it('presents the club, its achievements, and Comparsas information', () => {
    const { container } = render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/Club Team ESPE/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Club de Programación y Medios Digitales/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'Torneo de videojuegos' })).toBeInTheDocument();
    expect(screen.getByText('Segunda edición próximamente')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Segundo lugar en sumo autónomo' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/XII Concurso Internacional de Robótica Robotronic, realizado en la ESPOCH/i)
    ).toBeInTheDocument();
    expect(screen.getAllByText('Concurso de Coreografías de Fin de Año').length).toBeGreaterThan(0);
    expect(screen.getByText('Convocatoria por Confirmar')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Ver concurso/i })).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'Coreografías' })).toBeInTheDocument();
    expect(screen.getByText(/hasta 25 estudiantes/i)).toBeInTheDocument();
    expect(screen.getByText(/¡Es hasta hoy!/i)).toBeInTheDocument();
    expect(container.querySelectorAll('main > section')[1]).toHaveAttribute('id', 'comparsas');
    expect(screen.getByRole('link', { name: /Ver publicación en Facebook/i })).toHaveAttribute(
      'href',
      'https://www.facebook.com/ESPE.U.SD/posts/1530885745499367/'
    );
    expect(screen.getByRole('img', { name: 'Logo Club Team ESPE' })).toHaveAttribute(
      'src',
      '/team-espe-logo.png'
    );
    expect(screen.getByRole('link', { name: /Únete al club/i })).toBeInTheDocument();
    expect(screen.queryByText(/Torneos y Disciplinas/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Primer Torneo ESPE Gaming/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Ingresar|Mi espacio|Acceso de miembros/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Pronto publicaremos el formulario de ingreso o el contacto por WhatsApp/i)).toBeInTheDocument();
  });
});
