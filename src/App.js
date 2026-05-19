import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import Transicion from './components/Transicion';
import RevisionInterna from './components/RevisionInterna';
import PreviewCliente from './components/PreviewCliente';
import Confirmacion from './components/Confirmacion';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/transicion" element={<Transicion />} />
        <Route path="/revision" element={<RevisionInterna />} />
        <Route path="/preview" element={<PreviewCliente />} />
        <Route path="/confirmacion" element={<Confirmacion />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
