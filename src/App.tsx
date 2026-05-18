import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TestProvider } from './context/TestContext';
import WelcomePage from './pages/WelcomePage';
import TestPage from './pages/TestPage';
import ResultPage from './pages/ResultPage';

export default function App() {
  return (
    <BrowserRouter>
      <TestProvider>
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/result/:type" element={<ResultPage />} />
        </Routes>
      </TestProvider>
    </BrowserRouter>
  );
}
