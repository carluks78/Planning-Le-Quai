import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Employes } from "./pages/Employes";
import { Planning } from "./pages/Planning";
import { Conges } from "./pages/Conges";
import { Paie } from "./pages/Paie";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employes" element={<Employes />} />
            <Route path="/planning" element={<Planning />} />
            <Route path="/conges" element={<Conges />} />
            <Route path="/paie" element={<Paie />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ThemeProvider>
  );
}