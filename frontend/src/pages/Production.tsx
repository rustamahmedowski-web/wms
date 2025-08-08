import React from "react";
import { useNavigate } from "react-router-dom";

export default function Production() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Производство</h2>

      <div>
        <button
          onClick={() => navigate("/production/specifications")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          📋 Спецификации (BOM)
        </button>
      </div>

      <div>
        <button
          onClick={() => alert("Скоро будет")}
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          ⚙️ Производственные заказы (в разработке)
        </button>

      <div>
        <button
          onClick={() => navigate("/production/raw-materials")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          🧪 Номенклатура сырья
        </button>
      </div>

      <div>
        <button
          onClick={() => navigate("/production/catalog")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          🏗 Номенклатура продукции
        </button>
      </div>

      <div>
        <button
          onClick={() => navigate("/production/workshops")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          🏭 Цеха и остатки
        </button>
      </div>


      </div>
    </div>
  );
}