import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, ResponsiveContainer } from 'recharts';
import { api, type Stock } from '../services/api';
import { getStockLogo } from '../utils/stockLogos';
import { BuyStockModal } from '../components/BuyStockModal';

export function StockDetail() {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const [stock, setStock] = useState<Stock | null>(null);
  const [timeframe, setTimeframe] = useState('1D');
  const [showBuyModal, setShowBuyModal] = useState(false);

  useEffect(() => {
    if (symbol) {
      api.getStock(symbol).then(setStock);
    }
  }, [symbol]);

  // Mock chart data
  const chartData = Array.from({ length: 30 }, (_, i) => ({
    time: i,
    price: stock ? stock.currentPrice * (1 + (Math.random() - 0.5) * 0.1) : 0,
  }));

  const change = (Math.random() * 10 - 5).toFixed(2);
  const isPositive = parseFloat(change) >= 0;

  if (!stock) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <button
            onClick={() => navigate('/stocks')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-900/50"
          >
            <ChevronLeft className="text-white" size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-white p-1">
              <img
                src={getStockLogo(stock.symbol)}
                alt={stock.symbol}
                className="w-full h-full object-contain"/>
            </div>
            <span className="text-white font-semibold">{stock.symbol}</span>
          </div>
          <div className="w-10"></div>
        </div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 text-center"
        >
          <h1 className="text-5xl font-bold text-white mb-2">
            ${stock.currentPrice.toLocaleString('en-US')}
          </h1>
          <div className="flex items-center justify-center gap-2">
            <span
              className={`text-lg font-medium ${
                isPositive ? 'text-green-400' : 'text-red-400'
              }`}
            >
              ({isPositive ? '+' : ''}{change}%)
            </span>
            <span className="text-gray-400">
              ${(stock.currentPrice * 0.28236321).toFixed(2)} {stock.symbol}
            </span>
          </div>
        </motion.div>

        {/* Chart */}
        <div className="px-4 mb-6">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <XAxis dataKey="time" hide />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#22c55e"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Timeframe buttons */}
        <div className="flex gap-2 px-4 mb-6 overflow-x-auto">
          {['1H', '1D', '1S', '1M'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                timeframe === tf
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-900/50 text-gray-400'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>

        {/* Buy button */}
        <div className="px-4">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowBuyModal(true)}
            className="w-full bg-white text-dark-950 font-bold py-4 rounded-2xl text-lg"
          >
            Comprar
          </motion.button>
        </div>
      </div>

      {/* Buy Modal */}
      <BuyStockModal
        stock={stock}
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
      />
    </div>
  );
}
