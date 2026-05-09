import { useState } from 'react';

function Dashboard({ stats, inventory, sales, setSales, setInventory }) {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('');
  const [previewRevenue, setPreviewRevenue] = useState(0);
  const [previewProfit, setPreviewProfit] = useState(0);

  const handleProductChange = (e) => {
    const productId = e.target.value;
    setSelectedProduct(productId);
    
    if (productId && quantity) {
      const product = inventory.find(p => p.id === parseInt(productId));
      const qty = parseInt(quantity);
      if (product && qty > 0) {
        setPreviewRevenue(product.price * qty);
        setPreviewProfit((product.price - product.cost) * qty);
      }
    } else {
      setPreviewRevenue(0);
      setPreviewProfit(0);
    }
  };

  const handleQuantityChange = (e) => {
    const qty = e.target.value;
    setQuantity(qty);
    
    if (selectedProduct && qty) {
      const product = inventory.find(p => p.id === parseInt(selectedProduct));
      const quantityNum = parseInt(qty);
      if (product && quantityNum > 0) {
        setPreviewRevenue(product.price * quantityNum);
        setPreviewProfit((product.price - product.cost) * quantityNum);
      }
    } else {
      setPreviewRevenue(0);
      setPreviewProfit(0);
    }
  };

  const handleRecordSale = () => {
    if (!selectedProduct || !quantity) return;
    
    const product = inventory.find(p => p.id === parseInt(selectedProduct));
    const qty = parseInt(quantity);
    
    if (product && qty > 0 && product.quantity >= qty) {
      const newSale = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        quantity: qty,
        price: product.price,
        totalPrice: product.price * qty,
        profit: (product.price - product.cost) * qty,
        date: new Date().toISOString()
      };
      
      // Update inventory
      const updatedInventory = inventory.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity - qty }
          : item
      );
      
      setSales([...sales, newSale]);
      setInventory(updatedInventory);
      
      // Reset form
      setSelectedProduct('');
      setQuantity('');
      setPreviewRevenue(0);
      setPreviewProfit(0);
      
      alert(`Sale recorded! ${qty} x ${product.name}`);
    } else if (product && qty > product.quantity) {
      alert(`Insufficient stock! Only ${product.quantity} available.`);
    }
  };

  return (
    <>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Products</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stats.products}
              </p>
            </div>
            <span className="text-2xl">📦</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Sales</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                {stats.sales}
              </p>
            </div>
            <span className="text-2xl">🛒</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Revenue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                ${stats.revenue.toLocaleString()}
              </p>
            </div>
            <span className="text-2xl">💰</span>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Profit</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                ${stats.profit.toLocaleString()}
              </p>
            </div>
            <span className="text-2xl">📈</span>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-4">Inventory Value</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${stats.inventoryValue.toLocaleString()}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            {stats.uniqueProducts} unique products
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-4">Total Revenue</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${stats.revenue.toLocaleString()}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            {stats.unitsSold} units sold
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-4">Profit</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${stats.profit.toLocaleString()}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            Margin: {stats.margin.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Record Sale Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 max-w-2xl">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Record Sale</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Product
            </label>
            <select
              value={selectedProduct}
              onChange={handleProductChange}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Choose a product...</option>
              {inventory.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} - ${product.price} (Stock: {product.quantity})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Quantity Sold
            </label>
            <input
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
              placeholder="Enter quantity"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg
                       bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex justify-between mb-4">
              <span className="text-gray-600 dark:text-gray-400">Total Revenue:</span>
              <span className="text-xl font-bold text-green-600 dark:text-green-400">
                ${previewRevenue.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between mb-6">
              <span className="text-gray-600 dark:text-gray-400">Total Profit:</span>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                ${previewProfit.toLocaleString()}
              </span>
            </div>
            
            <button
              onClick={handleRecordSale}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg"
            >
              + Record Sale
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;