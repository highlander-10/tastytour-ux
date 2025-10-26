import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App.tsx';
import LoginPage from './pages/LoginPage.tsx';
import AdminDashboardPage from './pages/AdminDashboardPage.tsx';
import JoinPage from './pages/JoinPage.tsx';
import PlayerGamePage from './pages/PlayerGamePage.tsx';
import ResultsPage from './pages/ResultsPage.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <LoginPage />,
      },
      {
        path: 'admin/dashboard',
        element: <AdminDashboardPage />,
      },
      {
        path: 'join',
        element: <JoinPage />,
      },
      {
        path: 'game/:gameId/player/:playerId',
        element: <PlayerGamePage />,
      },
      {
        path: 'results/:gameId',
        element: <ResultsPage />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
