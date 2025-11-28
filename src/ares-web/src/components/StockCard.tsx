import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { Stock } from '../services/api';

interface StockCardProps {
  stock: Stock;
  index: number;
  onClick: () => void;
}

export function StockCard({ stock, index, onClick }: StockCardProps) {
  // Mock change percentage for demo
  const change = (Math.random() * 10 - 5).toFixed(2);
  const isPositive = parseFloat(change) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      className="stock-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-xl flex items-center justify-center border border-primary-500/30">
            <span className="text-primary-400 font-bold text-sm">{stock.symbol.slice(0, 2)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-white">{stock.symbol}</h3>
            <p className="text-sm text-gray-400">{stock.name}</p>
          </div>
        </div>

        <div className="text-right">
          <p className="font-bold text-white text-lg">
            ${stock.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </p>
          <div className={`flex items-center gap-1 justify-end ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            <span className="text-sm font-medium">{isPositive ? '+' : ''}{change}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
