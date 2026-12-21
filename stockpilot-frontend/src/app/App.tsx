import { BrowserRouter } from "react-router-dom";
import { ToastProvider } from "../components/ui/Toast";
import { ThemeProvider } from "../context/ThemeContext";
import AppRoutes from "../routes";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  );
}
