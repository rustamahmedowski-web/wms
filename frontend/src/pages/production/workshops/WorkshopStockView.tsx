import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

interface StockItem {
  id: number;
  product_id?: number;
  material_id?: number;
  quantity: number;
}

interface Material {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
}

export default function WorkshopStockView() {
  const { id } = useParams();
  const [stock, setStock] = useState<StockItem[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios.get(`/workshops/${id}/stock`).then(res => setStock(res.data));
    axios.get("/material-catalog").then(res => setMaterials(res.data));
    axios.get("/production-catalog").then(res => setProducts(res.data));
  }, [id]);

  const resolveName = (item: StockItem) => {
    if (item.material_id) {
      return materials.find(m => m.id === item.material_id)?.name || `Материал #${item.material_id}`;
    }
    if (item.product_id) {
      return products.find(p => p.id === item.product_id)?.name || `Продукт #${item.product_id}`;
    }
    return "-";
  };

  const resolveType = (item: StockItem) => {
    return item.material_id ? "Сырьё" : "Продукция";
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Остатки — Цех {id}</h1>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Тип</th>
            <th className="p-2">Наименование</th>
            <th className="p-2">Количество</th>
          </tr>
        </thead>
        <tbody>
          {stock.map(item => (
            <tr key={item.id} className="border-t">
              <td className="p-2">{item.id}</td>
              <td className="p-2">{resolveType(item)}</td>
              <td className="p-2">{resolveName(item)}</td>
              <td className="p-2">{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
