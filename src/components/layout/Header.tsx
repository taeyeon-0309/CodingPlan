import { Link, useLocation } from 'react-router-dom';
import { BarChart3, Calculator, DollarSign } from 'lucide-react';
import { Currency } from '../../data/types';

interface HeaderProps {
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
}

export default function Header({ currency, onCurrencyChange }: HeaderProps) {
  const location = useLocation();

  return (
    <header className="header" id="main-header">
      <div className="header-inner">
        <Link to="/" className="header-logo">
          <div className="header-logo-icon">
            <DollarSign size={18} />
          </div>
          <span>AI Pricing</span>
        </Link>

        <nav className="header-nav" id="main-nav">
          <Link
            to="/"
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            id="nav-compare"
          >
            <BarChart3 size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            模型对比
          </Link>
          <Link
            to="/calculator"
            className={`nav-link ${location.pathname === '/calculator' ? 'active' : ''}`}
            id="nav-calculator"
          >
            <Calculator size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            成本计算
          </Link>
        </nav>

        <div className="header-actions">
          <div className="currency-toggle" id="currency-toggle">
            <button
              className={`currency-btn ${currency === 'USD' ? 'active' : ''}`}
              onClick={() => onCurrencyChange('USD')}
              id="currency-usd"
            >
              $ USD
            </button>
            <button
              className={`currency-btn ${currency === 'CNY' ? 'active' : ''}`}
              onClick={() => onCurrencyChange('CNY')}
              id="currency-cny"
            >
              ¥ CNY
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
