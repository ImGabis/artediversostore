import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Payment from './pages/Payment';
import PurchaseHistory from './pages/PurchaseHistory';
import ContactPage from './pages/ContactPage';
import FloatingContactButton from './components/FloatingContactButton';

const App = () => (
  <Router>
    <FloatingContactButton />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pago" element={<Payment />} />
      <Route path="/compras" element={<PurchaseHistory />} />
      <Route path="/contacto" element={<ContactPage />} />
    </Routes>
  </Router>
);

export default App;



