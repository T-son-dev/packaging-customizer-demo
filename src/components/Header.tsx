"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  Menu,
  X,
  User,
  HelpCircle,
} from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900">PackDesigner</span>
              <span className="hidden sm:inline text-xs text-gray-400 ml-2">Pro</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#templates" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Plantillas
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Precios
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Como Funciona
            </a>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              Soporte
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
              <User className="w-5 h-5" />
              Mi Cuenta
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t"
          >
            <nav className="flex flex-col gap-4">
              <a href="#templates" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Plantillas
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Precios
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Como Funciona
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600">
                Soporte
              </a>
              <a href="#" className="text-sm font-medium text-gray-600 hover:text-indigo-600 flex items-center gap-2">
                <User className="w-5 h-5" />
                Mi Cuenta
              </a>
            </nav>
          </motion.div>
        )}
      </div>

      {/* API Status Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-1.5 text-xs">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          API DiecutTemplates conectada - Maquetas sincronizadas
        </span>
      </div>
    </header>
  );
}
