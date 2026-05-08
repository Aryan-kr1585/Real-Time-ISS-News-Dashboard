import Dashboard from "./pages/Dashboard.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import ToastContainer from "./components/ToastContainer.jsx";

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Dashboard />
        <ToastContainer />
      </ToastProvider>
    </ThemeProvider>
  );
}
