import { motion } from 'framer-motion';
import { Wallet, Lock } from 'lucide-react';

export function Portfolio() {
  return (
    <div className="min-h-screen pt-28 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-20"
        >
          <div className="w-20 h-20 bg-primary-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Wallet className="text-primary-400" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Connect Your Wallet</h1>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            Connect your wallet to view your portfolio and start trading tokenized stocks.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Lock size={18} />
            Connect Wallet
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
