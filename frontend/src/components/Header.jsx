import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header() {
  const navLinks = [
    { name: 'Dashboard', path: '/', navOrder: 1 },
    { name: 'Reports', path: '/reports', navOrder: 2 },
    { name: 'Settings', path: '/settings', navOrder: 3 }
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Icon name="Network" className="w-6 h-6 text-accent" />
            <span className="font-mono text-xl font-bold text-foreground">LAININET CONNECT</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.sort((a,b)=>a.navOrder-b.navOrder).map(link=> (
              <Link key={link.path} to={link.path} className="font-mono text-sm text-foreground/80 hover:text-accent transition-colors duration-300">
                {link.name}
              </Link>
            ))}
          </nav>
          <button className="md:hidden text-foreground">
            <Icon name="Menu" className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}