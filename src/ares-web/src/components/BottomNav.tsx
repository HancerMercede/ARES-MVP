import { Wallet, Globe, TrendingUp, Award, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export function BottomNav() {
  const location = useLocation();

  const tabs = [
    { to: '/', icon: Wallet, label: 'Wallet' },
    { to: '/accounts', icon: Globe, label: 'Cuentas' },
    { to: '/stocks', icon: TrendingUp, label: 'Stocks' },
    { to: '/loyalty', icon: Award, label: 'Lealtad' },
    { to: '/profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark-900/95 backdrop-blur-xl border-t border-white/5 px-2 py-3 z-50">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.to;
          return (
            <Link key={tab.to} to={tab.to}>
              <motion.div
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center gap-1 px-4 py-2"
              >
                <tab.icon
                  size={24}
                  className={isActive ? 'text-primary-500' : 'text-gray-500'}
                />
                <span
                  className={`text-xs ${
                    isActive ? 'text-primary-500 font-medium' : 'text-gray-500'
                  }`}
                >
                  {tab.label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
