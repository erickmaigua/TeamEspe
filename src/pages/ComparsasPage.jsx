import PageShell from '../components/ui/PageShell';
import ComparsasSection from '../components/ComparsasSection';

export default function ComparsasPage() {
  return (
    <PageShell title="Concurso de Coreografías de Fin de Año" showBack>
      <ComparsasSection isStandalonePage />
    </PageShell>
  );
}
