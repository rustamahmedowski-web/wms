import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Главная страница</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
				<li><Link to="/purchasing">📥 Закупки</Link></li>
        <li><Link to="/warehouse">📦 Склад</Link></li>
        <li><Link to="/production">🏭 Производство</Link></li>
        <li><Link to="/sales">💰 Продажи</Link></li>
        <li><Link to="/partners">🤝 Контрагенты</Link></li>
        <li><Link to="/reports">📊 Отчёты</Link></li>
      </ul>
    </div>
  );
};

export default Home;