import { useState, useEffect } from 'react';
import InventoryForm from './components/InventoryForm';
import SalesForm from './components/SalesForm';
import Dashboard from './components/Dashboard';

function App() {
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : [];
  });

  const [sales, setSales] = useState(() => {
    const saved = localStorage.getItem('sales');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    localStorage.setItem('inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('sales', JSON.stringify(sales));
  }, [sales]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Calculate dashboard stats
  const getDashboardStats = () => {
    const totalProducts = inventory.length;
    const totalSales = sales.reduce((sum, sale) => sum + sale.quantity, 0);
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.totalPrice, 0);
    const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);
    const inventoryValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    return {
      products: totalProducts,
      sales: totalSales,
      revenue: totalRevenue,
      profit: totalProfit,
      inventoryValue: inventoryValue,
      uniqueProducts: inventory.length,
      unitsSold: totalSales,
      margin: totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0
    };
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 right-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-all"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Business Dashboard
        </h1>

        {/* Navigation Tabs */}
        <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'inventory'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'sales'
                  ? 'text-blue-600 dark:text-blue-400 border-blue-600 dark:border-blue-400'
                  : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              Sales
            </button>
          </nav>
        </div>

        {/* Render Active Tab */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            stats={getDashboardStats()}
            inventory={inventory}
            sales={sales}
            setSales={setSales}
            setInventory={setInventory}
          />
        )}
        
        {activeTab === 'inventory' && (
          <InventoryForm 
            inventory={inventory}
            setInventory={setInventory}
          />
        )}
        
        {activeTab === 'sales' && (
          <SalesForm 
            sales={sales}
          />
        )}
      </div>
    </div>
  );
}

export default App;