import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

type Specification = {
  id: number;
  product_id: number;
  version: string;
  status: string;
  bom_type: string;
  note?: string;
  created_by?: string;
  created_at?: string;
};

type Product = { id: number; name: string };

export default function SpecificationList() {
  const [specs, setSpecs] = useState<Specification[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/specifications/all").then(res => setSpecs(res.data));
    axios.get("/production-catalog").then(res => setProducts(res.data)); // ✅ замена на production-catalog
  }, []);

  const getProductName = (id: number) =>
    products.find(p => p.id === id)?.name || `Товар #${id}`;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Спецификации (BOM)</h2>

      <button
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
        onClick={() => navigate("/production/specification/new")}
      >
        ➕ Добавить спецификацию
      </button>

      <button
        className="bg-green-600 text-white px-4 py-2 rounded mb-4"
        onClick={() => navigate("/production")}
      >
        Назад
      </button>

      <table className="w-full border text-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">BOM ID</th>
            <th className="p-2">Продукт</th>
            <th className="p-2">Версия</th>
            <th className="p-2">Тип</th>
            <th className="p-2">Статус</th>
            <th className="p-2">Дата</th>
            <th className="p-2">Автор</th>
          </tr>
        </thead>
        <tbody>
          {specs.map(spec => (
            <tr key={spec.id} className="border-t">
              <td className="p-2">{spec.id}</td>
              <td className="p-2">{getProductName(spec.product_id)}</td>
              <td className="p-2">{spec.version}</td>
              <td className="p-2">{spec.bom_type}</td>
              <td className="p-2">{spec.status}</td>
              <td className="p-2">{spec.created_at?.slice(0, 10)}</td>
              <td className="p-2">{spec.created_by}</td>
              <td className="p-2">
                <Link
                  to={`/production/specifications/${spec.id}`}
                  className="text-blue-500 underline"
                >
                  Открыть
                </Link>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
