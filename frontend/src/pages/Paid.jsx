import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

// TODO: connect API endpoint using src/config/api.js
// import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

const generateMockClients = () => {
  const names = [
    'John Kamau', 'Sarah Wanjiku', 'Peter Mwangi', 'Mary Wangui', 'David Kiprop',
    'Grace Chebet', 'James Karanja', 'Esther Nyambura', 'Michael Otieno', 'Lucy Njeri',
    'Daniel Kimani', 'Ruth Wairimu', 'Joseph Njoroge', 'Alice Muthoni', 'Paul Kariuki',
    'Jane Wambui', 'Robert Gitau', 'Naomi Wangari', 'Charles Muriuki', 'Helen Akinyi'
  ];
  
  return names.map((name, index) => ({
    id: index + 1,
    name: name,
    phone: `07${Math.floor(Math.random() * 9) + 1}${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
    mbps: [5, 10, 18, 30, 40, 100][Math.floor(Math.random() * 6)]
  }));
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

const Paid = () => {
  const navigate = useNavigate();
  const [clients] = useState(generateMockClients());
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClients, setSelectedClients] = useState([]);
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [error, setError] = useState('');

  const filteredClients = clients.filter(client => {
    const term = searchTerm.toLowerCase();
    const name = client.name.toLowerCase();
    
    // Smart autocomplete: exact match or full name match
    if (term.includes(' ')) {
      // If search term has space, match full name exactly
      return name === term;
    } else {
      // Otherwise, match any part of the name
      return name.includes(term);
    }
  });

  const handleAddClient = (client) => {
    if (!selectedClients.find(c => c.id === client.id)) {
      setSelectedClients([...selectedClients, client]);
      setSearchTerm('');
      setShowSuggestions(false);
      setError('');
    }
  };

  const handleRemoveClient = (clientId) => {
    setSelectedClients(selectedClients.filter(c => c.id !== clientId));
  };

  const handleConfirmPayments = () => {
    if (selectedClients.length === 0) {
      setError('Please select at least one client');
      return;
    }

    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.BULK_PAYMENTS}`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     clientIds: selectedClients.map(c => c.id),
    //     paymentDate
    //   })
    // })
    // .then(() => {
    //   navigate('/');
    // });

    // Mock success
    alert(`Successfully recorded payments for ${selectedClients.length} clients on ${paymentDate}`);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 md:px-6 py-12">
        {/* Hero Section */}
        <section className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-[#5E6AD2] to-[#00FFFF] bg-clip-text text-transparent">
            Bulk Payment Entry
          </h1>
          <p className="text-white/60 font-mono text-lg max-w-2xl mx-auto">
            Record multiple payments efficiently. Smart autocomplete helps you find clients quickly.
          </p>
        </section>

        {/* Payment Form */}
        <section className="max-w-4xl mx-auto">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 text-white">Payment Details</h2>
            
            {/* Date Selector */}
            <div className="mb-6">
              <label className="block text-white/80 font-mono text-sm mb-2">Payment Date</label>
              <input
                type="date"
                value={paymentDate}
                onChange={(e) => setPaymentDate(e.target.value)}
                className="w-full bg-[#1A1A1B] border border-white/20 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] transition-colors"
              />
            </div>

            {/* Client Search */}
            <div className="mb-6 relative">
              <label className="block text-white/80 font-mono text-sm mb-2">Search Client</label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                    setError('');
                  }}
                  onFocus={() => setShowSuggestions(searchTerm.length > 0)}
                  placeholder="Type client name (e.g., 'john' or 'john kamau')"
                  className="w-full bg-[#1A1A1B] border border-white/20 rounded-lg px-4 py-3 text-white font-mono focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] transition-colors pr-10"
                />
                <Icon name="Search" className="absolute right-3 top-3 w-5 h-5 text-white/40" />
              </div>

              {/* Suggestions Dropdown */}
              {showSuggestions && filteredClients.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#1A1A1B] border border-white/20 rounded-lg shadow-xl z-10 max-h-60 overflow-y-auto">
                  {filteredClients.slice(0, 10).map(client => (
                    <button
                      key={client.id}
                      onClick={() => handleAddClient(client)}
                      className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors duration-300 flex items-center justify-between"
                    >
                      <div>
                        <div className="text-white font-medium">{client.name}</div>
                        <div className="text-white/60 text-sm">{client.phone} • {client.mbps} Mbps</div>
                      </div>
                      <Icon name="Plus" className="w-4 h-4 text-[#00FFFF]" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-3 bg-red-600/20 border border-red-500/30 rounded-lg">
                <p className="text-red-400 font-mono text-sm">{error}</p>
              </div>
            )}

            {/* Selected Clients List */}
            {selectedClients.length > 0 && (
              <div className="mb-6">
                <h3 className="text-white font-mono text-lg mb-4">Selected Clients ({selectedClients.length})</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedClients.map(client => (
                    <div key={client.id} className="flex items-center justify-between bg-white/5 rounded-lg p-3">
                      <div>
                        <div className="text-white font-medium">{client.name}</div>
                        <div className="text-white/60 text-sm">{client.phone} • {client.mbps} Mbps</div>
                      </div>
                      <button
                        onClick={() => handleRemoveClient(client.id)}
                        className="text-red-400 hover:text-red-300 transition-colors duration-300"
                      >
                        <Icon name="X" className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Confirm Button */}
            <button
              onClick={handleConfirmPayments}
              disabled={selectedClients.length === 0}
              className="w-full bg-[#1040C0] hover:bg-[#5E6AD2] disabled:bg-gray-600 disabled:opacity-50 text-white font-mono py-3 px-6 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <Icon name="CheckCircle" className="w-5 h-5" />
              Confirm Payments for {selectedClients.length} Client{selectedClients.length !== 1 ? 's' : ''}
            </button>
          </div>

          {/* Instructions */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
            <h3 className="text-white font-mono text-lg mb-4 flex items-center gap-2">
              <Icon name="Info" className="w-5 h-5 text-[#00FFFF]" />
              How to Use
            </h3>
            <ul className="space-y-2 text-white/80 font-mono text-sm">
              <li className="flex items-start gap-2">
                <span className="text-[#00FFFF]">1.</span>
                Type client name in the search box. Use full name for exact matches.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFFF]">2.</span>
                Select clients from the dropdown to add them to the payment list.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFFF]">3.</span>
                Choose the payment date using the date selector.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#00FFFF]">4.</span>
                Click "Confirm Payments" to record all selected payments at once.
              </li>
            </ul>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Paid;