import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import LandingPage from './pages/LandingPage';
import DevelopmentStrategy from './pages/DevelopmentStrategy';
import DrugIntelligence from './pages/DrugIntelligence';
import FilingDocumentation from './pages/FilingDocumentation';
import DocumentTemplates from './pages/DocumentTemplates';
import Archival from './pages/Archival';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* Marketing Website */}
        <Route path="/" element={<LandingPage />} />

        {/* Application */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Navigate to="strategy" replace />} />
          <Route path="strategy" element={<DevelopmentStrategy />} />
          <Route path="intelligence" element={<DrugIntelligence />} />
          <Route path="submissions" element={<FilingDocumentation />} />
          <Route path="templates" element={<DocumentTemplates />} />
          <Route path="archival" element={<Archival />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
