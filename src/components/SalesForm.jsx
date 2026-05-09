function SalesForm({ sales }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Sales History</h2>
      {sales.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No sales recorded yet</p>
      ) : (
        <div className="space-y-3">
          {sales.map(sale => (
            <div key={sale.id} className="border-b border-gray-200 dark:border-gray-700 pb-3">
              <p className="text-gray-900 dark:text-white font-medium">{sale.productName}</p>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Quantity: {sale.quantity} | Total: ${sale.totalPrice} | Profit: ${sale.profit}
              </p>
              <p className="text-gray-500 dark:text-gray-500 text-xs">
                {new Date(sale.date).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SalesForm;