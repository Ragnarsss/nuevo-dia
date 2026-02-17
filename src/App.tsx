import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout/Layout";
import { HomePage } from "./pages/HomePage";
import { NosotrosPage } from "./pages/NosotrosPage";
import { ProductosPage } from "./pages/ProductosPage";
import { ServiciosPage } from "./pages/ServiciosPage";
import { ContactoPage } from "./pages/ContactoPage";
import { useLenis } from "./hooks/useLenis";
import "./styles/global.css";

function App() {
  // Inicializar Lenis smooth scroll globalmente
  useLenis();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="nosotros" element={<NosotrosPage />} />
          <Route path="productos" element={<ProductosPage />} />
          <Route path="servicios" element={<ServiciosPage />} />
          <Route path="contacto" element={<ContactoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
