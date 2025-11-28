import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Camera
} from 'lucide-react';

export function Profile() {
  const menuItems = [
    { icon: Settings, label: 'Configuración', color: 'text-blue-400' },
    { icon: Bell, label: 'Notificaciones', color: 'text-yellow-400' },
    { icon: Shield, label: 'Seguridad', color: 'text-green-400' },
    { icon: HelpCircle, label: 'Ayuda y soporte', color: 'text-purple-400' },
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
          <h1 className="text-3xl font-bold text-white">Perfil</h1>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-6 mb-6 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -ml-12 -mb-12" />
          </div>

          <div className="relative flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
                <User className="text-primary-500" size={40} />
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg">
                <Camera className="text-primary-500" size={14} />
              </button>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">Bryan Mercede</h2>
              <p className="text-white/80 text-sm">bryan@ares.com</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="px-3 py-1 bg-white/20 rounded-full">
                  <span className="text-xs text-white font-medium">Pro Member</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {[
            { label: 'Portfolio', value: '$47,694' },
            { label: 'Acciones', value: '8' },
            { label: 'Rewards', value: '$19.40' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-dark-900/50 rounded-2xl p-4 border border-white/5 text-center"
            >
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-2 mb-6"
        >
          {menuItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="w-full bg-dark-900/50 rounded-2xl p-4 border border-white/5 flex items-center gap-4 active:scale-95 transition-transform"
            >
              <div className={`w-10 h-10 bg-dark-800 rounded-xl flex items-center justify-center ${item.color}`}>
                <item.icon size={20} />
              </div>
              <span className="flex-1 text-left text-white font-medium">{item.label}</span>
              <ChevronRight className="text-gray-400" size={20} />
            </motion.button>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-center justify-center gap-3 active:scale-95 transition-transform"
        >
          <LogOut className="text-red-400" size={20} />
          <span className="text-red-400 font-semibold">Cerrar sesión</span>
        </motion.button>

        {/* Version */}
        <p className="text-center text-gray-500 text-xs mt-6">
          ARES v1.0.0 • MVP
        </p>
      </div>
    </div>
  );
}
