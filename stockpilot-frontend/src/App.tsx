// frontend/src/App.tsx
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from './components/UI/Toast';
import AppRoutes from './routes';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ToastProvider>
  );
}