import { Suspense, lazy } from 'react';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';

const ComparsasPage = lazy(() => import('../pages/ComparsasPage'));

function RouteLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#07111c]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-300 border-t-transparent" />
    </div>
  );
}

function withSuspense(node) {
  return <Suspense fallback={<RouteLoader />}>{node}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/comparsas',
    element: withSuspense(<ComparsasPage />),
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
