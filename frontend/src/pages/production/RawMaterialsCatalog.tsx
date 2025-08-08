import React, { useEffect, useState } from "react";
import axios from "axios";

type Material = {
  id: number;
  name: string;
  category: string;
};

export default function RawMaterialsCatalog() {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [newMaterial, setNewMaterial] = useState({ name: "", category: "" });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ name: "", category: "" });

  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    try {
      const res = await axios.get("http://localhost:8000/material-catalog");
      setMaterials(res.data);
    } catch (err) {
      console.error("Ошибка загрузки материалов:", err);
    }
  };

  const handleCreate = async () => {
    if (!newMaterial.name.trim()) return alert("Введите название сырья");
    if (!newMaterial.category.trim()) return alert("Выберите категорию сырья");

    try {
      await axios.post("http://localhost:8000/material-catalog", newMaterial);
      setNewMaterial({ name: "", category: "" });
      loadMaterials();
    } catch (err) {
      console.error("Ошибка добавления:", err);
    }
  };

  const startEdit = (mat: Material) => {
    setEditingId(mat.id);
    setEditForm({ name: mat.name, category: mat.category });
  };

  const handleEditSave = async (id: number) => {
    try {
      await axios.put(`http://localhost:8000/material-catalog/${id}`, editForm);
      setEditingId(null);
      loadMaterials();
    } catch (err) {
      console.error("Ошибка при сохранении:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Удалить этот материал?")) return;
    try {
      await axios.delete(`http://localhost:8000/material-catalog/${id}`);
      loadMaterials();
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response) {
        alert(err.response.data.detail || "Ошибка при удалении");
      } else {
        alert("Сервер недоступен или неизвестная ошибка");
      }
      console.error("Ошибка удаления:", err);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <h2 className="text-2xl font-bold">Номенклатура сырья</h2>

      <div className="border p-4 rounded bg-gray-50">
        <h3 className="font-semibold mb-2">➕ Добавить сырьё</h3>
        <input
          placeholder="Название"
          value={newMaterial.name}
          onChange={e => setNewMaterial({ ...newMaterial, name: e.target.value })}
          className="border px-2 py-1 mr-2"
        />
        <select
          value={newMaterial.category}
          onChange={e => setNewMaterial({ ...newMaterial, category: e.target.value })}
          className="border px-2 py-1 mr-2"
        >
          <option value="">-- выберите категорию сырья --</option>
          <option value="Сырьё">Сырьё</option>
          <option value="Расходники">Расходники</option>
          <option value="Упаковка">Упаковка</option>
        </select>
        <button onClick={handleCreate} className="bg-blue-600 text-white px-3 py-1 rounded">
          Добавить
        </button>
      </div>

      <table className="w-full border text-sm mt-4">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Название</th>
            <th className="p-2">Категория</th>
            <th className="p-2">Действия</th>
          </tr>
        </thead>
        <tbody>
          {materials.map(mat => (
            <tr key={mat.id} className="border-t">
              <td className="p-2">{mat.id}</td>
              <td className="p-2">
                {editingId === mat.id ? (
                  <input
                    value={editForm.name}
                    onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                    className="border px-1 py-0.5"
                  />
                ) : (
                  mat.name
                )}
              </td>
              <td className="p-2">
                {editingId === mat.id ? (
                  <select
                    value={editForm.category}
                    onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                    className="border px-1 py-0.5"
                  >
                    <option value="Сырьё">Сырьё</option>
                    <option value="Расходники">Расходники</option>
                    <option value="Упаковка">Упаковка</option>
                  </select>
                ) : (
                  mat.category
                )}
              </td>
              <td className="p-2">
                {editingId === mat.id ? (
                  <>
                    <button
                      onClick={() => handleEditSave(mat.id)}
                      className="text-green-600 mr-2"
                    >
                      ✅
                    </button>
                    <button onClick={() => setEditingId(null)} className="text-gray-600">
                      ✖
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(mat)} className="text-blue-600 mr-2">
                      ✏️
                    </button>
                    <button onClick={() => handleDelete(mat.id)} className="text-red-600">
                      🗑️
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
