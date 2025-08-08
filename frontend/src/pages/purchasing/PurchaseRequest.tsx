import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface PurchaseRequest {
  id: number;
  partner_name?: string;
  item_name: string;
  quantity: number;
  unit: string;
  total_cost: number;
  unit_price: number;
  note?: string;
}

interface NewRequest {
  partner_name?: string;
  item_name: string;
  quantity: number;
  unit: string;
  total_cost: number;
  note?: string;
}

const PurchaseRequestPage = () => {
  const [requests, setRequests] = useState<PurchaseRequest[]>([]);
  const [form, setForm] = useState<NewRequest>({
    partner_name: '',
    item_name: '',
    quantity: 0,
    unit: '',
    total_cost: 0,
    note: '',
  });

  useEffect(() => {
    axios.get<PurchaseRequest[]>('http://localhost:8000/purchasing/requests')
      .then(res => setRequests(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    axios.post('http://localhost:8000/purchasing/requests', form)
      .then(res => {
        setRequests(prev => [...prev, res.data]);
        setForm({ partner_name: '', item_name: '', quantity: 0, unit: '', total_cost: 0, note: '' });
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Заявки на закупку</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <input name="partner_name" placeholder="Поставщик" value={form.partner_name} onChange={handleChange} />
        <input name="item_name" placeholder="Товар" value={form.item_name} onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Кол-во" value={form.quantity} onChange={handleChange} required />
        <input name="unit" placeholder="Ед. изм." value={form.unit} onChange={handleChange} required />
        <input name="total_cost" type="number" placeholder="Сумма" value={form.total_cost} onChange={handleChange} required />
        <input name="note" placeholder="Комментарий" value={form.note} onChange={handleChange} />
        <button type="submit">Добавить</button>
      </form>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Поставщик</th>
            <th>Товар</th>
            <th>Кол-во</th>
            <th>Ед.</th>
            <th>Сумма</th>
            <th>Цена за ед.</th>
            <th>Комментарий</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.partner_name}</td>
              <td>{r.item_name}</td>
              <td>{r.quantity}</td>
              <td>{r.unit}</td>
              <td>{r.total_cost}</td>
              <td>{r.unit_price.toFixed(2)}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PurchaseRequestPage;
