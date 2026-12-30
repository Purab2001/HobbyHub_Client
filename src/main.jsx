import 'react-toastify/dist/ReactToastify.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './routes/Router';
import { ThemeProvider } from './context/ThemeProvider';
import AuthProvider from './context/AuthProvider';
import { QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import { queryClient } from './lib/queryClient';
import LiveUpdates from './components/LiveUpdates';
import { reloadOnStaleBuild } from './lib/reloadOnStaleBuild';

reloadOnStaleBuild();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <QueryClientProvider client={queryClient}>
          <LiveUpdates />
          <RouterProvider router={router} />
          <ToastContainer position="top-right" autoClose={3000} />
        </QueryClientProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);