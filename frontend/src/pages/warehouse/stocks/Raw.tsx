import React, { useEffect, useState } from 'react';
import axios from 'axios';

type RawMaterial = {
  id: number;
  name: string;
  quantity: number;
  unit: string;
};

const Raw: React.FC = () => {
  const [raws, setRaws] = useState<RawMaterial[]>([]);

  useEffect(() => {
    axios.get<RawMaterial[]>('http://localhost:8000/stocks/raw') // замени адрес при необходимости
      .then(res => setRaws(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Остатки — Сырьё</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Количество</th>
            <th>Ед. изм.</th>
          </tr>
        </thead>
        <tbody>
          {raws.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>{item.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Raw;
