const pricing = { 5: 1500, 10: 2000, 18: 2500, 30: 3000, 40: 4000, 100: 13500 };

export default function MonthlyTotals({ clients }) {
  const months = Array.from({ length: 24 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return d.toLocaleString('default', { month: 'short', year: '2-digit' });
  }).reverse();

  const totals = months.map((_, i) => {
    return clients.reduce((sum, c) => {
      return sum + (c.payments[i] ? pricing[c.mbps] : 0);
    }, 0);
  });

  return (
    <div className="sticky bottom-0 bg-background/80 backdrop-blur-lg border-t border-white/10 z-10">
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-sm text-foreground/70">Monthly Revenue (Ksh)</h3>
          <div className="flex gap-3 overflow-x-auto">
            {months.map((m,i)=> (
              <div key={m} className="min-w-[80px] text-center">
                <div className="font-mono text-xs text-foreground/50">{m}</div>
                <div className="font-mono text-sm text-accent font-semibold">Ksh {totals[i].toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}