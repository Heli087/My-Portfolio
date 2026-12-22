import { ThemeProvider } from './context/ThemeContext';
import PortfolioPage from './pages/PortfolioPage';

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioPage />
    </ThemeProvider>
  );
}
