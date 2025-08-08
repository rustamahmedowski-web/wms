import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

// Типы данных

type Product = { id: number; name: string; category: string; sku?: string };
type Material = { id: number; name: string; category: string };
type Unit = { code: string; name: string };
type Item = {
  material_id?: number;
  component_id?: number;
  quantity_per_unit: number;
  unit?: string;
};

export default function SpecificationForm() {
  const { id } = useParams<{ id?: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [salesProducts, setSalesProducts] = useState<Product[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<number>();
  const [selectedSalesProductId, setSelectedSalesProductId] = useState<number>();
  const [createdBy, setCreatedBy] = useState("технолог");
  const [note, setNote] = useState("");
  const [bomType, setBomType] = useState<"готовый продукт" | "полуфабрикат">("полуфабрикат");
  const [items, setItems] = useState<Item[]>([{ quantity_per_unit: 0 }]);

  const navigate = useNavigate();

  const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, "");

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:8000/specifications/${id}`).then(res => {
        const spec = res.data;
        setSelectedProductId(spec.product_id);
        setSelectedSalesProductId(spec.sales_product_id);
        setCreatedBy(spec.created_by || "");
        setNote(spec.note || "");
        setBomType(spec.bom_type);
        setItems(spec.items);
      });
    }
  }, [id]);

  useEffect(() => {
    axios.get("http://localhost:8000/units").then(res => setUnits(res.data));

    axios.get("http://localhost:8000/production-catalog").then(res => {
      const filtered = res.data.filter((p: Product) => normalize(p.category) === normalize(bomType));
      setProducts(filtered);
    });

    if (bomType === "готовый продукт") {
      axios.get("http://localhost:8000/products").then(res => setSalesProducts(res.data));
      axios.get("http://localhost:8000/production-catalog").then(res => {
        const semifinished = res.data.filter((p: Product) => normalize(p.category) === "полуфабрикат");
        setMaterials(semifinished);
      });
    } else {
      axios.get("http://localhost:8000/material-catalog").then(res => setMaterials(res.data));
    }
  }, [bomType]);

  const handleSubmit = async () => {
    if (!selectedProductId) return alert("Выберите продукт");

    const specData = {
      product_id: selectedProductId,
      sales_product_id: bomType === "готовый продукт" ? selectedSalesProductId : undefined,
      note,
      created_by: createdBy,
      bom_type: bomType,
      items: items.map(item => ({
        quantity_per_unit: item.quantity_per_unit,
        unit: item.unit,
        ...(bomType === "готовый продукт"
          ? { component_id: item.component_id }
          : { material_id: item.material_id })
      }))
    };

    try {
      if (id) {
        await axios.put(`http://localhost:8000/specifications/${id}`, specData);
        alert("Спецификация обновлена");
      } else {
        await axios.post("http://localhost:8000/specifications", specData);
        alert("Спецификация создана");
      }
      navigate("/production/specifications");
    } catch (err: any) {
      console.error(err);
      alert(err?.response?.data?.detail || "Ошибка при сохранении");
    }
  };

  const updateItem = (index: number, field: keyof Item, value: any) => {
    const updated = [...items];
    updated[index] = {
      ...updated[index],
      [field]: field === "unit"
        ? value
        : field.includes("id")
        ? (value ? parseInt(value) : undefined)
        : parseFloat(value)
    };
    setItems(updated);
  };

  const removeItem = (index: number) => {
    const updated = [...items];
    updated.splice(index, 1);
    setItems(updated);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-4">{id ? "Редактирование спецификации" : "Создание спецификации"}</h2>

      <div>
        <label>Тип создаваемого изделия:</label>
        <select value={bomType} onChange={e => setBomType(e.target.value as any)} className="ml-2">
          <option value="готовый продукт">Готовый продукт</option>
          <option value="полуфабрикат">Полуфабрикат</option>
        </select>
      </div>

      <div>
        <label>Продукт:</label>
        <select value={selectedProductId} onChange={e => setSelectedProductId(Number(e.target.value))}>
          <option value="">-- выберите продукт --</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name} ({p.category})</option>
          ))}
        </select>
      </div>

      {bomType === "готовый продукт" && (
        <div>
          <label>Артикул (товар для продажи):</label>
          <select value={selectedSalesProductId} onChange={e => setSelectedSalesProductId(Number(e.target.value))}>
            <option value="">-- выберите артикул --</option>
            {salesProducts.map(p => (
              <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label>Автор:</label>
        <input value={createdBy} onChange={e => setCreatedBy(e.target.value)} className="ml-2" />
      </div>

      <div>
        <label>Комментарий:</label>
        <input value={note} onChange={e => setNote(e.target.value)} className="ml-2 w-1/2" />
      </div>

      <div>
        <h3 className="font-semibold mt-4">Состав изделия:</h3>
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-4 mb-2">
            <select
              value={bomType === "готовый продукт" ? item.component_id ?? 0 : item.material_id ?? 0}
              onChange={e =>
                updateItem(idx, bomType === "готовый продукт" ? "component_id" : "material_id", e.target.value)
              }
            >
              <option value={0}>-- выберите --</option>
              {materials.map(m => (
                <option key={m.id} value={m.id}>{m.name} ({m.category})</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Количество на 1 шт."
              value={item.quantity_per_unit}
              onChange={e => updateItem(idx, "quantity_per_unit", e.target.value)}
            />
            <select
              value={item.unit || ""}
              onChange={e => updateItem(idx, "unit", e.target.value)}
            >
              <option value="">-- ед. изм. --</option>
              {units.map(u => (
                <option key={u.code} value={u.code}>{u.name} ({u.code})</option>
              ))}
            </select>
            <button
              className="text-red-600"
              onClick={() => removeItem(idx)}
              type="button">
              🗑
            </button>

          </div>
        ))}


        <button className="text-blue-600 mt-2" onClick={() => setItems([...items, { quantity_per_unit: 0 }])}>
          ➕ Добавить строку
        </button>
      </div>

      <div>
        <button onClick={handleSubmit} className="mt-6 bg-blue-600 text-white px-4 py-2 rounded">
          📅 Сохранить спецификацию
        </button>

        {id && (
          <button
            className="mt-4 ml-4 bg-red-600 text-white px-4 py-2 rounded"
            onClick={async () => {
              if (window.confirm("Удалить эту спецификацию?")) {
                try {
                  await axios.delete(`http://localhost:8000/specifications/${id}`);
                  alert("Удалено");
                  navigate("/production/specifications");
                } catch (err) {
                  console.error(err);
                  alert("Ошибка при удалении");
                }
              }
            }}
          >
            🗑 Удалить
          </button>
        )}

          <button
            className="mt-4 ml-4 bg-gray-400 text-white px-4 py-2 rounded"
            onClick={() => navigate("/production/specifications")}>
            ⬅ Назад
          </button>

      </div>
    </div>
  );
}
