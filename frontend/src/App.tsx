import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Warehouse from './pages/Warehouse';
import Production from './pages/Production';
import Sales from './pages/Sales';
import Partners from './pages/Partners';
import Reports from './pages/Reports';
//import Supply from './pages/purchasing/supply/Supply';
import Stocks from './pages/warehouse/Stocks';
import Consumables from './pages/warehouse/stocks/Consumables';
import Movement from './pages/warehouse/Movement';
import Inventory from './pages/warehouse/inventory/InventoryList';
import ShipmentsFBO from './pages/warehouse/ShipmentsFBO';
import ShipmentsFBS from './pages/warehouse/ShipmentsFBS';
import Raw from './pages/warehouse/stocks/Raw';
import Products from './pages/warehouse/stocks/Products';
import Purchasing from './pages/Purchasing';
import Acceptance from './pages/warehouse/Acceptance';
import PurchaseRequest from './pages/purchasing/PurchaseRequest';
import Supply from './pages/purchasing/Supply';
import ProductsCatalog from './pages/sales/nomenclature/ProductsCatalog';
import SpecificationList from "./pages/production/SpecificationList";
import SpecificationForm from "./pages/production/SpecificationForm";
import RawMaterialsCatalog from "./pages/production/RawMaterialsCatalog";
import ProductionCatalog from "./pages/production/ProductionCatalog";
import WorkshopStockView from "./pages/production/workshops/WorkshopStockView";
import Workshops from "./pages/production/workshops/Workshops";
import InventoryForm from "./pages/warehouse/inventory/InventoryForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/warehouse" element={<Warehouse />} />
        <Route path="/production" element={<Production />} />
        <Route path="/sales" element={<Sales />} />
				<Route path="/sales/nomenclature/products" element={<ProductsCatalog />} />
				<Route path="/partners" element={<Partners />} />
        <Route path="/reports" element={<Reports />} />
				<Route path="/purchasing" element={<Purchasing />} />
        <Route path="/purchasing/purchaserequest" element={<PurchaseRequest />} />
        <Route path="/purchasing/supply" element={<Supply />} />
				<Route path="/warehouse/acceptance" element={<Acceptance />} />
        <Route path="/warehouse/stocks" element={<Stocks />} />
        <Route path="/warehouse/stocks/consumables" element={<Consumables />} />
        <Route path="/warehouse/movement" element={<Movement />} />
        <Route path="/warehouse/inventory" element={<Inventory />} />
        <Route path="/warehouse/shipments-fbo" element={<ShipmentsFBO />} />
        <Route path="/warehouse/shipments-fbs" element={<ShipmentsFBS />} />
        <Route path="/warehouse/stocks/raw" element={<Raw />} />
        <Route path="/warehouse/stocks/products" element={<Products />} />
        <Route path="/production/specifications" element={<SpecificationList />} />
        <Route path="/production/specification/new" element={<SpecificationForm />} />
				<Route path="/production/raw-materials" element={<RawMaterialsCatalog />} />
				<Route path="/production/catalog" element={<ProductionCatalog />} />
				<Route path="/production/workshops/:id/stock" element={<WorkshopStockView />} />
				<Route path="/production/workshops" element={<Workshops />} />
				<Route path="/production/specifications/:id" element={<SpecificationForm />} />
        <Route path="/inventory/new" element={<InventoryForm />} />


      </Routes>
    </Router>
  );
}

export default App;