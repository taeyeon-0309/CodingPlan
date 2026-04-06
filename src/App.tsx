import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import CalculatorPage from './pages/CalculatorPage';
import { Currency } from './data/types';
import './styles/globals.css';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('USD');

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header currency={currency} onCurrencyChange={setCurrency} />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home currency={currency} />} />
            <Route path="/calculator" element={<CalculatorPage currency={currency} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
