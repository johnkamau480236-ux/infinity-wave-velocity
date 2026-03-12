import { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const pricing = {
  5: 1500,
  10: 2000,
  18: 2500,
  30: 3000,
  40: 4000,
  100: 13500
};

const months = Array.from({ length: 24 }, (_, i) => {
  const d = new Date();
  d.setMonth(d.getMonth() - i);
  return d.toLocaleString('default', { month: 'short', year: '2-digit' });
}).reverse();

export default function ClientTable({ clients, onUpdateClient, onTogglePayment }) {
  const [sortKey, setSortKey] = useState('lastPayment');
  const [sortDir, setSortDir] = useState('desc');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const sorted = [...clients].sort((a, b) => {
    if (sortKey === 'lastPayment') {
      const da = new Date(a.lastPayment || 0);
      const db = new Date(b.lastPayment || 0);
      return sortDir === 'asc' ? da - db : db - da;
    }
    if (a[sortKey] < b[sortKey]) return sortDir === 'asc' ? -1 : 1;
    if (a[sortKey] > b[sortKey]) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const handleSaveEdit = () => {
    onUpdateClient(editingId, editData);
    setEditingId(null);
  };

  return (
    <div className="overflow-x-auto bg-background/50 backdrop-blur-lg rounded-2xl border border-white/10 shadow-lg">
      <table className="min-w-full font-mono text-xs text-foreground">
        <thead className="sticky top-0 bg-background/80 backdrop-blur-lg z-20">
          <tr className="border-b border-white/10">
            <th className="px-4 py-3 text-left cursor-pointer group" onClick={() => handleSort('name')}>
              <div className="flex items-center gap-2">
                Full Name
                <Icon name={sortKey==='name'?(sortDir==='asc'?'ChevronUp':'ChevronDown'):'ChevronDown'} className="w-3 h-3 opacity-50 group-hover:opacity-100 transition" />
              </div>
            </th>
            <th className="px-4 py-3 text-left">Phone</th>
            <th className="px-4 py-3 text-left">MBPS</th>
            {months.map(m=>(
              <th key={m} className="px-2 py-3 text-center min-w-[60px]">{m}</th>
            ))}
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map(c=>{
            const isEditing = editingId === c.id;
            return (
              <tr key={c.id} className="border-b border-white/5 hover:bg-white/5 transition">
                <td className="px-4 py-3">
                  {isEditing ? (
                    <input value={editData.name} onChange={e=>setEditData({...editData,name:e.target.value})} className="bg-background border border-white/20 rounded px-2 py-1 w-full text-foreground" />
                  ) : (
                    <button onClick={()=>onTogglePayment(c.id)} className="text-accent hover:underline">{c.name}</button>
                  )}
                </td>
                <td className="px-4 py-3">
                  {isEditing ? (
                    <input value={editData.phone} onChange={e=>setEditData({...editData,phone:e.target.value})} className="bg-background border border-white/20 rounded px-2 py-1 w-full text-foreground" />
                  ) : (
                    <span className="text-foreground/80">{c.phone}</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {isEditing ? (
                    <select value={editData.mbps} onChange={e=>setEditData({...editData,mbps:+e.target.value})} className="bg-background border border-white/20 rounded px-2 py-1 text-foreground">
                      {Object.keys(pricing).map(v=>(<option key={v} value={v}>{v} Mbps</option>))}
                    </select>
                  ) : (
                    <span className="text-secondary font-semibold">{c.mbps} Mbps</span>
                  )}
                </td>
                {months.map((m,i)=>{
                  const paid = c.payments[i] || false;
                  return (
                    <td key={m} className="px-2 py-3 text-center">
                      <button onClick={()=>onTogglePayment(c.id, i)} className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${paid?'bg-accent/20 text-accent':'bg-white/5 text-foreground/40'}`}>
                        {paid?'✓':'X'}
                      </button>
                    </td>
                  );
                })}
                <td className="px-4 py-3 text-right">
                  {isEditing ? (
                    <div className="flex gap-2">
                      <button onClick={handleSaveEdit} className="text-accent hover:text-accent/80"><Icon name="Save" className="w-4 h-4" /></button>
                      <button onClick={()=>setEditingId(null)} className="text-foreground/60 hover:text-foreground"><Icon name="X" className="w-4 h-4" /></button>
                    </div>
                  ) : (
                    <button onClick={()=>{setEditingId(c.id); setEditData(c)}} className="text-foreground/60 hover:text-foreground"><Icon name="Edit2" className="w-4 h-4" /></button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}