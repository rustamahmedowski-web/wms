import React, { useEffect, useState } from "react";
import axios from "axios";

type Warehouse = { id: number; name: string };
type Material = { id: number; name: string; category: string };
type InventoryItem = {
  material_id: number;
  quantity: number;
};

export default function InventoryForm() {
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [selectedWarehouse, setSelectedWarehouse] = useState<number>();
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [items, setItems] = useState<InventoryItem[]>([{ material_id: 0, quantity: 0 }]);

  useEffect(() => {
    axios.get("/warehouses").then(res => setWarehouses(res.data));
    axios.get("/material-catalog").then(res => setMaterials(res.data));
  }, []);

  const handleSubmit = async () => {
    try {
      await axios.post("/inventory", {
        warehouse_id: selectedWarehouse,
        date,
        items
      });
      alert("Инвентаризация сохранена");
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении");
    }
  };

  const updateItem = (index: number, field: keyof InventoryItem, value: any) => {
    const updated = [...items];
    updated[index][field] = field === "quantity" ? parseFloat(value) : parseInt(value);
    setItems(updated);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Инвентаризация склада</h2>

      <div>
        <label>Склад:</label>
        <select onChange={e => setSelectedWarehouse(Number(e.target.value))}>
          <option value="">-- выберите --</option>
          {warehouses.map(w => (
            <option key={w.id} value={w.id}>{w.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label>Дата:</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <div>
        <h3 className="font-semibold">Материалы:</h3>
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-4 mb-2">
            <select
              value={item.material_id}
              onChange={e => updateItem(idx, "material_id", e.target.value)}
            >
              <option value={0}>-- выберите --</option>
              {materials.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Количество"
              value={item.quantity}
              onChange={e => updateItem(idx, "quantity", e.target.value)}
            />
          </div>
        ))}
        <button onClick={() => setItems([...items, { material_id: 0, quantity: 0 }])}>
          ➕ Добавить строку
        </button>
      </div>

      <button
        onClick={handleSubmit}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        💾 Сохранить инвентаризацию
      </button>
    </div>
  );
}
