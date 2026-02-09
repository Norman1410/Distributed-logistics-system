import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import RegistrarPaquete from '../pages/RegistrarPaquete';
import EscanerQR from '../pages/EscanerQR';
import SignUp from '../pages/SignUp';
import ReportarEntrega from '../pages/ReportarEntrega';
import AsignarRuta from '../pages/AsignarRuta';


export default function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/registrar" element={<RegistrarPaquete />} />
        <Route path="/escaner" element={<EscanerQR />} />
        <Route path="/entrega" element={<ReportarEntrega />} />
        <Route path="/asignar-ruta" element={<AsignarRuta />} />
      </Routes>
    </Router>
  );
}
