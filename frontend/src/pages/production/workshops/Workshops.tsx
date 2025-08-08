import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface Workshop {
  id: number;
  name: string;
}

export default function Workshops() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/workshops")
      .then(res => setWorkshops(res.data))
      .catch(err => console.error("Ошибка загрузки цехов:", err));
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold">Список цехов</h1>

      <table className="w-full border text-sm">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-2">ID</th>
            <th className="p-2">Название</th>
            <th className="p-2">Операции</th>
          </tr>
        </thead>
        <tbody>
          {workshops.map(w => (
            <tr key={w.id} className="border-t">
              <td className="p-2">{w.id}</td>
              <td className="p-2">{w.name}</td>
              <td className="p-2">
                <button
                  className="px-3 py-1 bg-blue-600 text-white rounded"
                  onClick={() => navigate(`/production/workshops/${w.id}/stock`)}
                >
                  Остатки
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}