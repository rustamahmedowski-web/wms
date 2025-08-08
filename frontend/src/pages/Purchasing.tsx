import React from 'react';
import { Link } from 'react-router-dom';

const Purchasing = () => (
  <div style={{ padding: '2rem' }}>
    <h1>Закупки</h1>
    <ul>
      <li><Link to="/purchasing/purchaserequest">Заявки</Link></li>
      <li><Link to="/purchasing/supply">Поставки</Link></li>


    </ul>
  </div>
);

export default Purchasing;