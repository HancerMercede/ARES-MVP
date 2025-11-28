import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api, type Stock } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getStockLogo } from '../utils/stockLogos';

export function Stocks() {
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'hot' | 'following'>('hot');
  const navigate = useNavigate();

  useEffect(() => {
    api.getStocks().then((data) => {
      setStocks(data);
      setLoading(false);
    });
  }, []);

  const getChange = () => (Math.random() * 10 - 5).toFixed(2);

  return (
    <div className="min-h-screen bg-dark-950 px-4 pt-6 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-white mb-1">Acciones</h1>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('hot')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'hot'
                ? 'bg-white text-dark-950'
                : 'bg-dark-900/50 text-gray-400'
            }`}
          >
            Hot
          </button>
          <button
            onClick={() => setActiveTab('following')}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === 'following'
                ? 'bg-white text-dark-950'
                : 'bg-dark-900/50 text-gray-400'
            }`}
          >
            Siguiendo
          </button>
        </div>

        {/* Stocks List */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-dark-900/50 rounded-2xl p-4 animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/10 rounded-full" />
                  <div className="flex-1">
                    <div className="h-4 bg-white/10 rounded w-20 mb-2" />
                    <div className="h-3 bg-white/10 rounded w-32" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {stocks.map((stock, index) => {
              const change = getChange();
              const isPositive = parseFloat(change) >= 0;
              return (
                <motion.div
                  key={stock.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => navigate(`/stocks/${stock.symbol}`)}
                  className="bg-dark-900/50 rounded-2xl p-4 border border-white/5 cursor-pointer active:scale-95 transition-transform"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-white flex items-center justify-center p-1">
                        <img
                          src={getStockLogo(stock.symbol)}
                          alt={stock.symbol}
                          className="w-full h-full object-contain"/>
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">{stock.symbol}</h3>
                        <p className="text-xs text-gray-400">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white">
                        {stock.currentPrice.toFixed(2)}
                      </p>
                      <div
                        className={`flex items-center gap-1 justify-end text-xs ${
                          isPositive ? 'text-green-400' : 'text-red-400'
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp size={12} />
                        ) : (
                          <TrendingDown size={12} />
                        )}
                        <span>{isPositive ? '+' : ''}{change}%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
