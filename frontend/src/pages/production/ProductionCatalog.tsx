// ✅ Обновлённый ProductionCatalog.tsx с редактированием и удалением
import React, { useEffect, useState } from "react";
import axios from "axios";

type ProductionItem = {
  id: number;
  name: string;
  category: string;
};

export default function ProductionCatalog() {
  const [items, setItems] = useState<ProductionItem[]>([]);
  const [form, setForm] = useState({ name: "", category: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const res = await axios.get("http://localhost:8000/production-catalog");
      setItems(res.data);
    } catch (err) {
      console.error("Ошибка загрузки:", err);
    }
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      alert("Введите название продукции");
      return;
    }
    if (!form.category.trim()) {
      alert("Выберите тип изделия");
      return;
    }

    try {
      if (editingId) {
        await axios.put(`http://localhost:8000/production-catalog/${editingId}`, form);
      } else {
        await axios.post("http://localhost:8000/production-catalog", form);
      }
      setForm({ name: "", category: "" });
      setEditingId(null);
      loadItems();
    } catch (err) {
      console.error("Ошибка при сохранении:", err);
    }
  };

  const handleEdit = (item: ProductionItem) => {
    setForm({ name: item.name, category: item.category });
    setEditingId(item.id);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Удалить эту продукцию?")) {
      try {
        await axios.delete(`http://localhost:8000/production-catalog/${id}`);
        loadItems();
      } catch (err) {
        console.error("Ошибка удаления:", err);
      }
    }
  };

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-bold">Номенклатура продукции</h2>

      <div className="border p-4 rounded bg-gray-50">
        <h3 className="font-semibold mb-2">{editingId ? "✏️ Редактировать продукцию" : "➕ Добавить продукцию"}</h3>
        <input
          placeholder="Название"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          className="border px-2 py-1 mr-2"
        />

        <select
          value={form.category}
          onChange={e => setForm({ ...form, category: e.target.value })}
          className="border px-2 py-1 mr-2"
        >
          <option value="">-- выберите тип изделия --</option>
          <option value="готовый продукт">готовый продукт</option>
          <option value="полуфабрикат">полуфабрикат</option>
        </select>

        <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1 rounded">
          {editingId ? "💾 Сохранить" : "Добавить"}
        </button>
      </div>

      <table className="w-full border text-sm mt-4">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Название</th>
            <th className="p-2">Тип изделия</th>
            <th className="p-2">Действия</th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} className="border-t">
              <td className="p-2">{item.id}</td>
              <td className="p-2">{item.name}</td>
              <td className="p-2">{item.category}</td>
              <td className="p-2 space-x-2">
                <button onClick={() => handleEdit(item)} className="text-blue-600">Редактировать</button>
                <button onClick={() => handleDelete(item.id)} className="text-red-600">Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
