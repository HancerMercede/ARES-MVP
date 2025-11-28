import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { Stock } from '../services/api';

interface BuyStockModalProps {
  stock: Stock | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BuyStockModal({ stock, isOpen, onClose }: BuyStockModalProps) {
  const [amount, setAmount] = useState('0');
  const availableBalance = 0.60; // Mock balance

  const handleNumberClick = (num: string) => {
    if (amount === '0') {
      setAmount(num);
    } else {
      setAmount(amount + num);
    }
  };

  const handleBackspace = () => {
    if (amount.length === 1) {
      setAmount('0');
    } else {
      setAmount(amount.slice(0, -1));
    }
  };

  const handlePercentage = (percent: number) => {
    const calculated = (availableBalance * percent).toFixed(2);
    setAmount(calculated);
  };

  const handleDecimal = () => {
    if (!amount.includes('.')) {
      setAmount(amount + '.');
    }
  };

  if (!stock) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-dark-900 rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-dark-800"
                >
                  <ChevronLeft className="text-white" size={20} />
                </button>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">
                      {stock.symbol.slice(0, 2)}
                    </span>
                  </div>
                  <h2 className="text-white font-semibold text-lg">Buy {stock.symbol}</h2>
                </div>
                <div className="w-10"></div>
              </div>

              {/* Amount Display */}
              <div className="text-center mb-4">
                <div className="text-6xl font-bold text-white mb-2">
                  ${amount}
                </div>
                <p className="text-gray-400">
                  ${availableBalance.toFixed(2)} Available
                </p>
              </div>

              {/* Balance Slider */}
              <div className="mb-6">
                <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ 
                      width: `${Math.min((parseFloat(amount) / availableBalance) * 100, 100)}%` 
                    }}
                    className="h-full bg-gradient-to-r from-primary-400 to-primary-600"
                  />
                </div>
              </div>

              {/* Percentage Buttons */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: '25%', value: 0.25 },
                  { label: '50%', value: 0.50 },
                  { label: 'Max', value: 1.0 },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    onClick={() => handlePercentage(btn.value)}
                    className="bg-dark-800 hover:bg-dark-700 text-white font-medium py-4 rounded-2xl transition-colors"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              {/* Number Pad */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0'].map((num) => (
                  <button
                    key={num}
                    onClick={() => num === '.' ? handleDecimal() : handleNumberClick(num)}
                    className="h-16 text-2xl text-white font-medium hover:bg-dark-800 rounded-xl transition-colors"
                  >
                    {num}
                  </button>
                ))}
                <button
                  onClick={handleBackspace}
                  className="h-16 text-2xl text-white font-medium hover:bg-dark-800 rounded-xl transition-colors flex items-center justify-center"
                >
                  <ChevronLeft size={28} />
                </button>
              </div>

              {/* Buy Button */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                disabled={parseFloat(amount) === 0 || parseFloat(amount) > availableBalance}
                className="w-full bg-primary-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold py-4 rounded-2xl text-lg"
              >
                Comprar
              </motion.button>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
