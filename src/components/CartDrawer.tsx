"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShoppingCart,
  Trash2,
  Package,
  CreditCard,
  Truck,
  Shield,
  ChevronRight,
  Minus,
  Plus,
  Tag,
  Check,
} from "lucide-react";
import { CartItem } from "@/types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (itemId: string) => void;
  totalPrice: number;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  totalPrice,
}: CartDrawerProps) {
  const shippingCost = totalPrice > 500 ? 0 : 29.99;
  const finalTotal = totalPrice + shippingCost;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-lg bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h2 className="font-semibold text-gray-900">Tu Carrito</h2>
                  <p className="text-sm text-gray-500">{items.length} productos</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Package className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Tu carrito esta vacio
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Agrega productos personalizados para comenzar
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Explorar Plantillas
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="bg-gray-50 rounded-xl p-4"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <div className="w-20 h-20 bg-white rounded-lg overflow-hidden shrink-0">
                          <img
                            src={item.template.imageUrl}
                            alt={item.template.nameEs}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-medium text-gray-900 truncate">
                                {item.template.nameEs}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {item.template.dimensions.width}x
                                {item.template.dimensions.height}x
                                {item.template.dimensions.depth}{" "}
                                {item.template.dimensions.unit}
                              </p>
                            </div>
                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-500">Cantidad:</span>
                              <span className="font-medium">{item.quantity} uds</span>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-500">
                                €{item.unitPrice.toFixed(2)}/ud
                              </p>
                              <p className="font-semibold text-indigo-600">
                                €{item.totalPrice.toFixed(2)}
                              </p>
                            </div>
                          </div>

                          {/* Design Badge */}
                          <div className="mt-2 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              <Check className="w-3 h-3" />
                              Diseno personalizado
                            </span>
                            <span className="text-xs text-gray-400">
                              {item.design.elements.length} elementos
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t p-6 bg-gray-50">
                {/* Promo Code */}
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 relative">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Codigo promocional"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    />
                  </div>
                  <button className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                    Aplicar
                  </button>
                </div>

                {/* Summary */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">€{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Envio</span>
                    {shippingCost === 0 ? (
                      <span className="font-medium text-green-600">Gratis</span>
                    ) : (
                      <span className="font-medium">€{shippingCost.toFixed(2)}</span>
                    )}
                  </div>
                  {shippingCost > 0 && (
                    <p className="text-xs text-gray-500">
                      Envio gratis en pedidos superiores a €500
                    </p>
                  )}
                  <div className="border-t pt-2 flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-xl text-indigo-600">
                      €{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors mb-3"
                >
                  <CreditCard className="w-5 h-5" />
                  Proceder al Pago
                  <ChevronRight className="w-4 h-4" />
                </motion.button>

                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-6 pt-4 border-t">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Truck className="w-4 h-4" />
                    <span>Envio 5-7 dias</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Shield className="w-4 h-4" />
                    <span>Pago seguro</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
