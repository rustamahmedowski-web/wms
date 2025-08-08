import React from 'react';
import { Link } from 'react-router-dom';

const Warehouse: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Склад</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/warehouse/acceptance">📥 Приёмка</Link></li>
        <li><Link to="/warehouse/stocks">📦 Остатки</Link></li>
        <li><Link to="/warehouse/movement">🔄 Перемещение</Link></li>
        <li><Link to="/warehouse/inventory">📋 Инвентаризации</Link></li>
        <li><Link to="/warehouse/shipments-fbo">🚚 Отгрузки FBO</Link></li>
        <li><Link to="/warehouse/shipments-fbs">📦 Отгрузки FBS</Link></li>
      </ul>
    </div>
  );
};

export default Warehouse;