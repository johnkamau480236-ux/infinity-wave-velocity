import { useState, useEffect } from 'react';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ClientTable from '../components/ClientTable';
import AddClientModal from '../components/AddClientModal';
import MonthlyTotals from '../components/MonthlyTotals';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function generateMockClients(count = 50) {
  const names = ['Alice Kamau', 'Brian Ochieng', 'Caroline Mwangi', 'David Kibet', 'Esther Wanjiku', 'Francis Kimani', 'Grace Achieng', 'Henry Ruto', 'Irene Chebet', 'James Kiplagat'];
  const packages = [5, 10, 18, 30, 40, 100];
  const clients = [];
  for (let i = 0; i < count; i++) {
    const mbps = packages[Math.floor(Math.random() * packages.length)];
    const payments = Array.from({ length: 24 }, () => Math.random() > 0.2);
    clients.push({
      id: `client-${i + 1}`,
      name: names[i % names.length] + ` ${i + 1}`,
      phone: `+2547${Math.floor(10000000 + Math.random() * 90000000)}`,
      mbps,
      payments,
      lastPayment: new Date(Date.now() - Math.floor(Math.random() * 60) * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  return clients;
}

export default function ClientRecord() {
  const [clients, setClients] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.CLIENTS}`)
    //   .then(r=>r.json()).then(setClients)
    setClients(generateMockClients());
  }, []);

  const handleAddClient = (data) => {
    const newClient = {
      id: `client-${Date.now()}`,
      ...data,
      payments: Array(24).fill(false),
      lastPayment: new Date().toISOString()
    };
    setClients([...clients, newClient]);
  };

  const handleUpdateClient = (id, data) => {
    setClients(clients.map(c => c.id === id ? { ...c, ...data } : c));
  };

  const handleTogglePayment = (id, monthIndex = new Date().getMonth()) => {
    setClients(clients.map(c => {
      if (c.id !== id) return c;
      const payments = [...c.payments];
      payments[monthIndex] = !payments[monthIndex];
      return { ...c, payments, lastPayment: new Date().toISOString() };
    }));
  };

  const handleExport = () => {
    // TODO: connect API endpoint using src/config/api.js
    // window.open(`${API_BASE_URL}${API_ENDPOINTS.EXPORT_EXCEL}`, '_blank');
    alert('Export to Excel feature will be available once backend is connected.');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-mono text-2xl md:text-3xl font-bold text-foreground">Client Payment Tracker</h1>
          <div className="flex gap-3">
            <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg px-4 py-2 font-mono text-sm transition">
              <Icon name="Plus" className="w-4 h-4" /> Add Client
            </button>
            <button onClick={handleExport} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-foreground rounded-lg px-4 py-2 font-mono text-sm transition">
              <Icon name="Download" className="w-4 h-4" /> Export Excel
            </button>
          </div>
        </div>
        <ClientTable clients={clients} onUpdateClient={handleUpdateClient} onTogglePayment={handleTogglePayment} />
      </main>
      <MonthlyTotals clients={clients} />
      <Footer />
      <AddClientModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAddClient} />
    </div>
  );
}