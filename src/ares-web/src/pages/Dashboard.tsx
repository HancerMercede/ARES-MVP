import { motion } from 'framer-motion';
import { ChevronRight, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Dashboard() {
  const navigate = useNavigate();

  const transactions = [
    { name: 'UberEats', amount: '$23.14', icon: '🍔' },
    { name: 'Adobe.com', amount: '$29.99', icon: '🎨' },
    { name: 'Depósito de USDT', amount: '+$2,298.99', positive: true, icon: '💰' },
    { name: 'Retiro de USD/T', amount: '-$198', icon: '💸' },
  ];

  return (
    <div className="min-h-screen bg-dark-950 px-4 pt-6 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-lg text-gray-400 mb-1">Bienvenido, Bryan</h2>
          <div className="flex items-baseline gap-2">
            <h1 className="text-5xl font-bold text-white">$47,694</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">Recompensas total: $19.40</p>
        </motion.div>

        {/* Ares Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8 relative"
        >
          <div className="bg-gradient-to-br from-primary-500 via-primary-600 to-cyan-500 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-start justify-between mb-12">
              <div className="w-12 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                <CreditCard className="text-yellow-900" size={24} />
              </div>
              <span className="text-white/80 text-sm font-medium">annual</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2 tracking-wider">ares</h2>
            <div className="flex items-end justify-between">
              <p className="text-white/60 text-sm">20 de junio</p>
              <div className="text-2xl font-bold text-white">VISA</div>
            </div>
          </div>
        </motion.div>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="space-y-3">
            {transactions.map((tx, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-center justify-between bg-dark-900/50 rounded-2xl p-4 border border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-dark-800 rounded-xl flex items-center justify-center text-lg">
                    {tx.icon}
                  </div>
                  <span className="text-white font-medium">{tx.name}</span>
                </div>
                <span
                  className={`font-semibold ${
                    tx.positive ? 'text-primary-400' : 'text-white'
                  }`}
                >
                  {tx.amount}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
