import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

type Inventory = {
  id: number;
  warehouse_id: number;
  warehouse_name: string;
  date: string;
  item_count: number;
};

export default function InventoryList() {
  const [inventories, setInventories] = useState<Inventory[]>([]);

  useEffect(() => {
    axios.get("/inventory").then((res) => setInventories(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Инвентаризации</h2>

      <Link
        to="/inventory/new"
        className="bg-green-600 text-white px-4 py-2 rounded inline-block mb-4"
      >
        ➕ Новая инвентаризация
      </Link>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Склад</th>
            <th className="p-2">Дата</th>
            <th className="p-2">Позиции</th>
            <th className="p-2">Действия</th>
          </tr>
        </thead>
        <tbody>
          {inventories.map((inv) => (
            <tr key={inv.id} className="border-t">
              <td className="p-2">{inv.id}</td>
              <td className="p-2">{inv.warehouse_name}</td>
              <td className="p-2">{inv.date?.slice(0, 10)}</td>
              <td className="p-2">{inv.item_count}</td>
              <td className="p-2">
                <Link
                  to={`/inventory/${inv.id}`}
                  className="text-blue-600 underline"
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
