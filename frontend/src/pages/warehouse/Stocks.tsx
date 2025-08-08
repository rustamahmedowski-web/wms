import React from 'react';
import { Link } from 'react-router-dom';

const Stocks: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Остатки</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/warehouse/stocks/raw">🧂 Сырьё</Link></li>
        <li><Link to="/warehouse/stocks/products">📦 Товары</Link></li>
        <li><Link to="/warehouse/stocks/consumables">🧴 Расходники</Link></li>
      </ul>
    </div>
  );
};

export default Stocks;