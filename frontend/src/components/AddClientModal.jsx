import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AddClientModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', phone: '', mbps: 5 });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({ name: '', phone: '', mbps: 5 });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-background border border-white/10 rounded-2xl shadow-xl w-full max-w-md p-6" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-mono text-lg text-foreground">Add New Client</h2>
          <button onClick={onClose} className="text-foreground/60 hover:text-foreground"><Icon name="X" className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono text-xs text-foreground/70 mb-1">Full Name</label>
            <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full bg-background border border-white/20 rounded-lg px-3 py-2 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="John Doe" />
          </div>
          <div>
            <label className="block font-mono text-xs text-foreground/70 mb-1">Phone Number</label>
            <input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="w-full bg-background border border-white/20 rounded-lg px-3 py-2 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent" placeholder="+254700000000" />
          </div>
          <div>
            <label className="block font-mono text-xs text-foreground/70 mb-1">Package (Mbps)</label>
            <select value={form.mbps} onChange={e=>setForm({...form,mbps:+e.target.value})} className="w-full bg-background border border-white/20 rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent">
              <option value={5}>5 Mbps – Ksh 1,500</option>
              <option value={10}>10 Mbps – Ksh 2,000</option>
              <option value={18}>18 Mbps – Ksh 2,500</option>
              <option value={30}>30 Mbps – Ksh 3,000</option>
              <option value={40}>40 Mbps – Ksh 4,000</option>
              <option value={100}>100 Mbps – Ksh 13,500</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 bg-white/5 hover:bg-white/10 text-foreground rounded-lg py-2 font-mono text-sm transition">Cancel</button>
            <button type="submit" className="flex-1 bg-accent/20 hover:bg-accent/30 text-accent rounded-lg py-2 font-mono text-sm transition">Add Client</button>
          </div>
        </form>
      </div>
    </div>
  );
}