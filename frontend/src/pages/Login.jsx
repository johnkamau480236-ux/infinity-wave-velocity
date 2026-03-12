import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Login() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === 'Laininet@003') {
      localStorage.setItem('laininet-auth', 'true');
      navigate('/');
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Branding */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1040C0] to-[#5E6AD2] rounded-2xl mb-6">
            <Icon name="Network" className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-mono text-white mb-3">
            LAININET CONNECT
          </h1>
          <p className="text-white/60 font-mono text-sm">
            Secure access to your client management portal
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="password" className="block text-white/80 font-mono text-sm mb-3">
                Enter Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0A0A0B] border border-white/20 rounded-lg px-4 py-3 text-white font-mono placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                <p className="text-red-400 font-mono text-sm flex items-center gap-2">
                  <Icon name="AlertCircle" className="w-4 h-4" />
                  {error}
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#1040C0] to-[#5E6AD2] hover:from-[#0d338f] hover:to-[#4a57c1] text-white font-mono font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Access Dashboard
            </button>
          </form>

          {/* Access Instructions */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <h3 className="text-white/80 font-mono text-sm mb-3">Access Instructions</h3>
            <ul className="space-y-2 text-white/60 font-mono text-xs">
              <li className="flex items-start gap-2">
                <Icon name="CheckCircle" className="w-4 h-4 text-[#00FFFF] mt-0.5 flex-shrink-0" />
                <span>Ensure you have the correct password from your administrator</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="CheckCircle" className="w-4 h-4 text-[#00FFFF] mt-0.5 flex-shrink-0" />
                <span>Password is case-sensitive</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon name="CheckCircle" className="w-4 h-4 text-[#00FFFF] mt-0.5 flex-shrink-0" />
                <span>Contact support if you need password reset</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Background Elements */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#1040C0]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#5E6AD2]/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
      </div>
    </div>
  );
}