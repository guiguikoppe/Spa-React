import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer'; // Importado
import Home from './Pages/Home/Home';
import Sobre from './Pages/Sobre/Sobre';
import Equipe from './Pages/Equipe/Equipe';
import Contato from './Pages/Contato/Contato';
import Frota from './Pages/Frota/Frota'; // Importado

function App() {
  return (
    <Router>
      <Navbar />
      <main style={{ minHeight: '75vh', padding: '2rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="/frota" element={<Frota />} />
          <Route path="/equipe" element={<Equipe />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;