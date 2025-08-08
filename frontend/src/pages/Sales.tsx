import { Link } from "react-router-dom";

export default function Sales() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Продажи</h1>
      <ul className="space-y-2">
        <li>
          <Link to="/sales/nomenclature/products" className="text-blue-600 hover:underline">
            Номенклатура товаров
          </Link>
        </li>
        {/* Можно добавить больше пунктов позже */}
        {/* <li>
          <Link to="/sales/orders" className="text-blue-600 hover:underline">
            Заказы клиентов
          </Link>
        </li> */}
      </ul>
    </div>
  );
}
