import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-white font-mono text-xl font-bold tracking-tight">
            LAININET CONNECT
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-white/80 hover:text-white transition-colors duration-300">Client Record</Link>
            <Link to="/yet-to-pay" className="text-white/80 hover:text-white transition-colors duration-300">Yet To Pay</Link>
            <Link to="/stock" className="text-white/80 hover:text-white transition-colors duration-300">Stock</Link>
          </nav>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white/80 hover:text-white"
          >
            <Icon name={isMenuOpen ? 'X' : 'Menu'} className="w-6 h-6" />
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-white/80 hover:text-white transition-colors duration-300">Client Record</Link>
              <Link to="/yet-to-pay" className="text-white/80 hover:text-white transition-colors duration-300">Yet To Pay</Link>
              <Link to="/stock" className="text-white/80 hover:text-white transition-colors duration-300">Stock</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-[#050506] border-t border-white/10 mt-auto">
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="text-center text-white/60 font-mono text-sm">
        © 2024 LAININET CONNECT. All rights reserved.
      </div>
    </div>
  </footer>
);

const AddStockModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    item: '',
    quantity: '',
    price: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...formData,
      quantity: parseInt(formData.quantity),
      price: parseFloat(formData.price),
      total: parseInt(formData.quantity) * parseFloat(formData.price)
    });
    setFormData({
      date: new Date().toISOString().split('T')[0],
      item: '',
      quantity: '',
      price: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-[#0A0A0B] border border-white/10 rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-mono text-lg font-semibold">Add Stock Item</h3>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <Icon name="X" className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white/80 font-mono text-sm mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full bg-[#1A1A1B] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
              required
            />
          </div>
          <div>
            <label className="block text-white/80 font-mono text-sm mb-2">Item</label>
            <input
              type="text"
              value={formData.item}
              onChange={(e) => setFormData({...formData, item: e.target.value})}
              className="w-full bg-[#1A1A1B] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
              placeholder="Enter item name"
              required
            />
          </div>
          <div>
            <label className="block text-white/80 font-mono text-sm mb-2">Quantity</label>
            <input
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              className="w-full bg-[#1A1A1B] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
              placeholder="0"
              min="1"
              required
            />
          </div>
          <div>
            <label className="block text-white/80 font-mono text-sm mb-2">Price (Ksh)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({...formData, price: e.target.value})}
              className="w-full bg-[#1A1A1B] border border-white/10 rounded-lg px-3 py-2 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-white/10 hover:bg-white/20 text-white font-mono py-2 px-4 rounded-lg transition-colors duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#1040C0] hover:bg-[#5E6AD2] text-white font-mono py-2 px-4 rounded-lg transition-colors duration-300"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const StockTable = ({ data, onShare }) => {
  const tableRef = useRef();

  const groupedData = data.reduce((acc, item) => {
    const month = item.date.substring(0, 7);
    if (!acc[month]) acc[month] = [];
    acc[month].push(item);
    return acc;
  }, {});

  const grandTotal = data.reduce((sum, item) => sum + item.total, 0);

  const handleShareAsImage = () => {
    // TODO: Implement html2canvas for image export
    console.log('Sharing table as image...');
    alert('Share functionality will be implemented with html2canvas');
  };

  return (
    <div className="bg-[#0A0A0B] border border-white/10 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
        <h2 className="text-white font-mono text-lg font-semibold">Stock Inventory</h2>
        <button
          onClick={handleShareAsImage}
          className="flex items-center gap-2 bg-[#1040C0] hover:bg-[#5E6AD2] text-white px-4 py-2 rounded-lg transition-colors duration-300"
        >
          <Icon name="Share2" className="w-4 h-4" />
          Share as Image
        </button>
      </div>
      
      <div className="overflow-x-auto" ref={tableRef}>
        <table className="w-full font-mono text-sm">
          <thead className="bg-[#1A1A1B] sticky top-0">
            <tr>
              <th className="text-left text-white/80 px-4 py-3 font-medium">Date</th>
              <th className="text-left text-white/80 px-4 py-3 font-medium">Item</th>
              <th className="text-right text-white/80 px-4 py-3 font-medium">Quantity</th>
              <th className="text-right text-white/80 px-4 py-3 font-medium">Price (Ksh)</th>
              <th className="text-right text-white/80 px-4 py-3 font-medium">Total (Ksh)</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(groupedData).map(([month, items]) => (
              <React.Fragment key={month}>
                <tr className="bg-[#151516]">
                  <td colSpan="5" className="px-4 py-2 text-[#5E6AD2] font-semibold">
                    {new Date(month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </td>
                </tr>
                {items.map((item, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white/80">{item.date}</td>
                    <td className="px-4 py-3 text-white">{item.item}</td>
                    <td className="px-4 py-3 text-white/80 text-right">{item.quantity}</td>
                    <td className="px-4 py-3 text-white/80 text-right">{item.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-white text-right font-medium">{item.total.toFixed(2)}</td>
                  </tr>
                ))}
                <tr className="bg-[#1A1A1B]">
                  <td colSpan="4" className="px-4 py-2 text-white/60 text-right">Month Total:</td>
                  <td className="px-4 py-2 text-[#00FFFF] text-right font-semibold">
                    {items.reduce((sum, item) => sum + item.total, 0).toFixed(2)}
                  </td>
                </tr>
              </React.Fragment>
            ))}
            <tr className="bg-[#1040C0]/20">
              <td colSpan="4" className="px-4 py-4 text-white text-right font-bold text-lg">Grand Total:</td>
              <td className="px-4 py-4 text-[#00FFFF] text-right font-bold text-lg">
                {grandTotal.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const LaininetStock = () => {
  const [stockData, setStockData] = useState([
    { date: '2024-01-15', item: 'Router TP-Link AC1750', quantity: 5, price: 8500, total: 42500 },
    { date: '2024-01-20', item: 'Ethernet Cable Cat6 100m', quantity: 3, price: 2500, total: 7500 },
    { date: '2024-01-25', item: 'Network Switch 24-port', quantity: 2, price: 12000, total: 24000 },
    { date: '2024-02-05', item: 'Fiber Optic Cable 500m', quantity: 1, price: 15000, total: 15000 },
    { date: '2024-02-10', item: 'Wireless Access Point', quantity: 4, price: 3500, total: 14000 },
    { date: '2024-02-15', item: 'Network Rack 12U', quantity: 1, price: 8000, total: 8000 },
    { date: '2024-03-01', item: 'PoE Injector', quantity: 10, price: 800, total: 8000 },
    { date: '2024-03-08', item: 'Network Cable Tester', quantity: 2, price: 3000, total: 6000 },
    { date: '2024-03-15', item: 'Crimping Tool Kit', quantity: 3, price: 1500, total: 4500 }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddStock = (newItem) => {
    setStockData([...stockData, newItem]);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-mono font-bold mb-2">Stock Management</h1>
          <p className="text-white/60 font-mono">Track and manage your inventory items</p>
        </div>

        <div className="mb-6 flex justify-end">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#1040C0] hover:bg-[#5E6AD2] text-white px-6 py-3 rounded-lg font-mono transition-colors duration-300"
          >
            <Icon name="Plus" className="w-5 h-5" />
            Add Stock Item
          </button>
        </div>

        <StockTable data={stockData} />
      </main>

      <AddStockModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddStock}
      />
      
      <Footer />
    </div>
  );
};

export default LaininetStock;