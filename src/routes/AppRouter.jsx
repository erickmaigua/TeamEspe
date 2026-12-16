import { createBrowserRouter, Link, Navigate, RouterProvider } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import ComparsasPage from '../pages/ComparsasPage';

function ComparsasRouteError() {
  return (
    <main role="alert" className="flex min-h-screen items-center justify-center bg-[#07111c] px-5 text-center text-white">
      <div className="max-w-xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Club Team ESPE</p>
        <h1 className="mt-4 text-3xl font-black sm:text-4xl">No pudimos cargar la página del concurso.</h1>
        <p className="mt-4 text-slate-300">Intenta nuevamente o vuelve al inicio.</p>
        <Link
          to="/"
          className="mt-7 inline-flex rounded-xl bg-sky-400 px-6 py-3 text-sm font-black uppercase tracking-wider text-[#07111c] transition hover:bg-sky-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/comparsas',
    element: <ComparsasPage />,
    errorElement: <ComparsasRouteError />,
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
