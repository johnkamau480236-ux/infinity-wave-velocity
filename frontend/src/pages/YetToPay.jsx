import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

// TODO: connect API endpoint using src/config/api.js
// import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

const YetToPay = () => {
  const [clients, setClients] = useState([]);
  const [selectedClients, setSelectedClients] = useState(new Set());
  const [selectedGroups, setSelectedGroups] = useState(new Set());
  const [emailRecipients, setEmailRecipients] = useState('');
  const [showEmailField, setShowEmailField] = useState(false);

  // Mock data generator
  const generateMockClients = () => {
    const mbpsOptions = [5, 10, 18, 30, 40, 100];
    const names = ['John Kamau', 'Sarah Wanjiku', 'Peter Mwangi', 'Mary Wangui', 'David Kiprop', 'Grace Chebet', 'James Karanja', 'Esther Nyambura', 'Michael Otieno', 'Lucy Njeri', 'Daniel Kimani', 'Ruth Wairimu', 'Joseph Njoroge', 'Alice Muthoni', 'Paul Kariuki', 'Jane Wambui', 'Robert Gitau', 'Naomi Wangari', 'Charles Muriuki', 'Helen Akinyi'];
    
    const mockClients = [];
    const today = new Date();
    
    for (let i = 0; i < 150; i++) {
      const mbps = mbpsOptions[Math.floor(Math.random() * mbpsOptions.length)];
      const lastPaymentDate = new Date(today);
      lastPaymentDate.setDate(today.getDate() - Math.floor(Math.random() * 45) - 1);
      
      mockClients.push({
        id: i + 1,
        name: names[i % names.length] + ` ${Math.floor(Math.random() * 100)}`,
        phone: `07${Math.floor(Math.random() * 9) + 1}${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
        mbps: mbps,
        lastPaymentDate: lastPaymentDate.toISOString().split('T')[0],
        expectedDate: new Date(lastPaymentDate.getFullYear(), lastPaymentDate.getMonth() + 1, lastPaymentDate.getDate()).toISOString().split('T')[0],
        amount: mbps === 5 ? 1500 : mbps === 10 ? 2000 : mbps === 18 ? 2500 : mbps === 30 ? 3000 : mbps === 40 ? 4000 : 13500
      });
    }
    
    return mockClients.sort((a, b) => new Date(a.expectedDate) - new Date(b.expectedDate));
  };

  useEffect(() => {
    // TODO: fetch clients from API
    setClients(generateMockClients());
  }, []);

  const groupClientsByDateInterval = (clients) => {
    const groups = {
      '1-5': [],
      '6-10': [],
      '11-15': [],
      '16-20': [],
      '21-25': [],
      '26-31': []
    };

    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    clients.forEach(client => {
      const expectedDate = new Date(client.expectedDate);
      const day = expectedDate.getDate();
      
      if (day >= 1 && day <= 5) groups['1-5'].push(client);
      else if (day >= 6 && day <= 10) groups['6-10'].push(client);
      else if (day >= 11 && day <= 15) groups['11-15'].push(client);
      else if (day >= 16 && day <= 20) groups['16-20'].push(client);
      else if (day >= 21 && day <= 25) groups['21-25'].push(client);
      else if (day >= 26 && day <= daysInMonth) groups['26-31'].push(client);
    });

    return groups;
  };

  const groupedClients = groupClientsByDateInterval(clients);

  const toggleClientSelection = (clientId) => {
    const newSelected = new Set(selectedClients);
    if (newSelected.has(clientId)) {
      newSelected.delete(clientId);
    } else {
      newSelected.add(clientId);
    }
    setSelectedClients(newSelected);
    
    if (newSelected.size >= 30) {
      setShowEmailField(true);
    } else {
      setShowEmailField(false);
    }
  };

  const toggleGroupSelection = (groupKey) => {
    const newSelectedGroups = new Set(selectedGroups);
    const newSelectedClients = new Set(selectedClients);
    
    if (newSelectedGroups.has(groupKey)) {
      newSelectedGroups.delete(groupKey);
      groupedClients[groupKey].forEach(client => {
        newSelectedClients.delete(client.id);
      });
    } else {
      newSelectedGroups.add(groupKey);
      groupedClients[groupKey].forEach(client => {
        newSelectedClients.add(client.id);
      });
    }
    
    setSelectedGroups(newSelectedGroups);
    setSelectedClients(newSelectedClients);
    
    if (newSelectedClients.size >= 30) {
      setShowEmailField(true);
    } else {
      setShowEmailField(false);
    }
  };

  const markAsPaid = async (clientId) => {
    // TODO: update payment status via API
    setClients(prev => prev.filter(client => client.id !== clientId));
    const newSelected = new Set(selectedClients);
    newSelected.delete(clientId);
    setSelectedClients(newSelected);
  };

  const shareViaWhatsApp = () => {
    const selectedClientData = clients.filter(client => selectedClients.has(client.id));
    let message = `*LAININET CONNECT - Payment Reminders*\n\n`;
    
    selectedClientData.forEach(client => {
      message += `*${client.name}*\n`;
      message += `Phone: ${client.phone}\n`;
      message += `Package: ${client.mbps} Mbps\n`;
      message += `Amount: Ksh ${client.amount.toLocaleString()}\n`;
      message += `Due Date: ${client.expectedDate}\n\n`;
    });
    
    message += `Please make your payment to avoid service interruption.\n`;
    message += `Contact: 0114199337 | johnkamau480236@gmail.com`;
    
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const shareViaEmail = () => {
    const selectedClientData = clients.filter(client => selectedClients.has(client.id));
    let emailBody = `<h2>LAININET CONNECT - Payment Reminders</h2><table border="1" cellpadding="5"><tr><th>Name</th><th>Phone</th><th>Package</th><th>Amount</th><th>Due Date</th></tr>`;
    
    selectedClientData.forEach(client => {
      emailBody += `<tr><td>${client.name}</td><td>${client.phone}</td><td>${client.mbps} Mbps</td><td>Ksh ${client.amount.toLocaleString()}</td><td>${client.expectedDate}</td></tr>`;
    });
    
    emailBody += `</table><p>Please make your payment to avoid service interruption.<br>Contact: 0114199337 | johnkamau480236@gmail.com</p>`;
    
    const recipients = showEmailField ? emailRecipients : '';
    window.open(`mailto:${recipients}?subject=Payment Reminders - LAININET CONNECT&body=${encodeURIComponent(emailBody)}`);
  };

  const sendBulkSMS = async () => {
    const selectedClientData = clients.filter(client => selectedClients.has(client.id));
    // TODO: integrate with bulk SMS API from 0114199337
    alert(`Sending bulk SMS to ${selectedClientData.length} clients...`);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-[#050506]/80 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl md:text-2xl font-bold text-white">
              LAININET CONNECT
            </Link>
            <nav className="flex gap-6">
              <Link to="/" className="text-white/80 hover:text-white transition-colors duration-300">
                Client Record
              </Link>
              <Link to="/yet-to-pay" className="text-[#5E6AD2] font-medium">
                Yet To Pay
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        {/* Hero Section */}
        <section className="mb-12 md:mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-[#5E6AD2] to-[#00FFFF] bg-clip-text text-transparent">
              Payment Due
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">
              Track and manage clients with overdue payments. Grouped by expected payment dates for efficient follow-up.
            </p>
          </div>
        </section>

        {/* Controls Section */}
        <section className="mb-12">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 md:p-8">
            <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <span className="text-white/80">Selected: {selectedClients.size} clients</span>
                <span className="text-[#5E6AD2] font-medium">
                  Total Amount: Ksh {clients.filter(c => selectedClients.has(c.id)).reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={shareViaWhatsApp}
                  disabled={selectedClients.size === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:opacity-50 rounded-lg transition-colors duration-300"
                >
                  <Icon name="MessageCircle" size={16} />
                  WhatsApp
                </button>
                
                <button
                  onClick={shareViaEmail}
                  disabled={selectedClients.size === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-[#1040C0] hover:bg-[#0d338f] disabled:bg-gray-600 disabled:opacity-50 rounded-lg transition-colors duration-300"
                >
                  <Icon name="Mail" size={16} />
                  Email
                </button>
                
                <button
                  onClick={sendBulkSMS}
                  disabled={selectedClients.size === 0}
                  className="flex items-center gap-2 px-4 py-2 bg-[#5E6AD2] hover:bg-[#4a57c1] disabled:bg-gray-600 disabled:opacity-50 rounded-lg transition-colors duration-300"
                >
                  <Icon name="MessageSquare" size={16} />
                  Bulk SMS
                </button>
              </div>
            </div>
            
            {showEmailField && (
              <div className="mb-6">
                <label className="block text-white/80 mb-2">Email Recipients (30+ clients selected)</label>
                <input
                  type="email"
                  value={emailRecipients}
                  onChange={(e) => setEmailRecipients(e.target.value)}
                  placeholder="Enter email addresses separated by commas"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors duration-300"
                />
              </div>
            )}
          </div>
        </section>

        {/* Payment Groups */}
        <section className="space-y-8">
          {Object.entries(groupedClients).map(([interval, clients]) => (
            <div key={interval} className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden">
              <div className="bg-gradient-to-r from-[#1040C0]/20 to-[#5E6AD2]/20 px-6 py-4 border-b border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white">
                      Due Date: {interval} {interval === '26-31' ? 'days' : 'days'}
                    </h3>
                    <span className="text-white/60">
                      {clients.length} clients • Ksh {clients.reduce((sum, c) => sum + c.amount, 0).toLocaleString()}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => toggleGroupSelection(interval)}
                    className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                      selectedGroups.has(interval)
                        ? 'bg-[#5E6AD2] text-white'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {selectedGroups.has(interval) ? 'Deselect Group' : 'Select Group'}
                  </button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Select</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Client Name</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Phone</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Package</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Amount</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Expected Date</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Days Overdue</th>
                      <th className="px-6 py-4 text-left text-white/80 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((client) => {
                      const expectedDate = new Date(client.expectedDate);
                      const today = new Date();
                      const daysOverdue = Math.floor((today - expectedDate) / (1000 * 60 * 60 * 24));
                      
                      return (
                        <tr key={client.id} className="border-b border-white/10 hover:bg-white/5 transition-colors duration-300">
                          <td className="px-6 py-4">
                            <input
                              type="checkbox"
                              checked={selectedClients.has(client.id)}
                              onChange={() => toggleClientSelection(client.id)}
                              className="w-5 h-5 rounded border-white/30 bg-white/10 text-[#5E6AD2] focus:ring-[#5E6AD2] focus:ring-offset-0"
                            />
                          </td>
                          <td className="px-6 py-4 text-white font-medium">{client.name}</td>
                          <td className="px-6 py-4 text-white/80">{client.phone}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 bg-[#1040C0]/20 text-[#00FFFF] rounded-full text-sm font-medium">
                              {client.mbps} Mbps
                            </span>
                          </td>
                          <td className="px-6 py-4 text-white font-medium">Ksh {client.amount.toLocaleString()}</td>
                          <td className="px-6 py-4 text-white/80">{client.expectedDate}</td>
                          <td className="px-6 py-4">
                            <span className={`font-medium ${
                              daysOverdue > 30 ? 'text-red-400' : daysOverdue > 15 ? 'text-yellow-400' : 'text-white/80'
                            }`}>
                              {daysOverdue} days
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => markAsPaid(client.id)}
                              className="flex items-center gap-2 px-3 py-1 bg-green-600/20 text-green-400 hover:bg-green-600/30 rounded-lg transition-colors duration-300"
                            >
                              <Icon name="Check" size={14} />
                              Mark Paid
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>

        {clients.length === 0 && (
          <div className="text-center py-20">
            <Icon name="CheckCircle" size={64} className="mx-auto mb-6 text-green-400" />
            <h3 className="text-2xl font-bold text-white mb-2">All Payments Up to Date!</h3>
            <p className="text-white/60">No clients have overdue payments at the moment.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#050506] border-t border-white/10 py-12 mt-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <p className="text-white/60">© 2024 LAININET CONNECT. All rights reserved.</p>
          <p className="text-white/40 text-sm mt-2">Contact: 0114199337 | johnkamau480236@gmail.com</p>
        </div>
      </footer>
    </div>
  );
};

export default YetToPay;