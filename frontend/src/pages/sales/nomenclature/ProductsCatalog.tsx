import { useEffect, useState } from "react";
import axios from "axios";

type Product = {
  id: number;
  name: string;
  sku?: string;
  unit: string;
  product_type?: string;
  category?: string;
  vat_rate?: number;
};

export default function ProductsCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({
    name: "",
    sku: "",
    unit: "шт",
    product_type: "",
    category: "",
    vat_rate: ""
  });

  const fetchProducts = () => {
    axios.get("http://localhost:8000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      vat_rate: form.vat_rate ? parseFloat(form.vat_rate) : null
    };
    axios.post("http://localhost:8000/products", payload)
      .then(() => {
        fetchProducts();
        setForm({
          name: "",
          sku: "",
          unit: "шт",
          product_type: "",
          category: "",
          vat_rate: ""
        });
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Номенклатура: Товары</h1>

      <form onSubmit={handleSubmit} className="mb-6 space-y-2">
        <div className="grid grid-cols-3 gap-2">
          <input className="border p-2" name="name" placeholder="Наименование" value={form.name} onChange={handleChange} required />
          <input className="border p-2" name="sku" placeholder="Артикул" value={form.sku} onChange={handleChange} />
          <input className="border p-2" name="unit" placeholder="Ед. изм." value={form.unit} onChange={handleChange} required />
          <input className="border p-2" name="product_type" placeholder="Тип товара" value={form.product_type} onChange={handleChange} />
          <input className="border p-2" name="category" placeholder="Категория" value={form.category} onChange={handleChange} />
          <input className="border p-2" name="vat_rate" placeholder="НДС (напр. 0.2)" value={form.vat_rate} onChange={handleChange} />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">Добавить товар</button>
      </form>

      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Наименование</th>
            <th className="border px-2 py-1">Артикул</th>
            <th className="border px-2 py-1">Ед. изм.</th>
            <th className="border px-2 py-1">Тип</th>
            <th className="border px-2 py-1">Категория</th>
            <th className="border px-2 py-1">НДС</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="border px-2 py-1">{p.id}</td>
              <td className="border px-2 py-1">{p.name}</td>
              <td className="border px-2 py-1">{p.sku || "-"}</td>
              <td className="border px-2 py-1">{p.unit}</td>
              <td className="border px-2 py-1">{p.product_type || "-"}</td>
              <td className="border px-2 py-1">{p.category || "-"}</td>
              <td className="border px-2 py-1">{p.vat_rate ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
