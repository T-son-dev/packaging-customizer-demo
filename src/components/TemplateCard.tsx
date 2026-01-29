"use client";

import { motion } from "framer-motion";
import { Ruler, Package, Palette, ArrowRight } from "lucide-react";
import { PackagingTemplate } from "@/types";

interface TemplateCardProps {
  template: PackagingTemplate;
  onSelect: () => void;
}

export default function TemplateCard({ template, onSelect }: TemplateCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-pointer"
      onClick={onSelect}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={template.imageUrl}
          alt={template.nameEs}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-4 left-4 right-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-white text-indigo-600 rounded-xl font-semibold flex items-center justify-center gap-2"
            >
              <Palette className="w-5 h-5" />
              Personalizar
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 rounded-full">
            {template.category === 'boxes' && 'Caja'}
            {template.category === 'bags' && 'Bolsa'}
            {template.category === 'pouches' && 'Doypack'}
            {template.category === 'food' && 'Alimentos'}
            {template.category === 'sleeves' && 'Faja'}
            {template.category === 'tubes' && 'Tubo'}
          </span>
        </div>

        {/* API Badge */}
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 bg-indigo-600 text-xs font-medium text-white rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
            API
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1">{template.nameEs}</h3>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {template.descriptionEs}
        </p>

        {/* Dimensions */}
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Ruler className="w-3.5 h-3.5" />
            {template.dimensions.width}x{template.dimensions.height}x{template.dimensions.depth} {template.dimensions.unit}
          </span>
          <span className="flex items-center gap-1">
            <Package className="w-3.5 h-3.5" />
            Min. {template.minQuantity} uds
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400">Desde</span>
            <p className="text-lg font-bold text-indigo-600">
              €{template.basePrice.toFixed(2)}
              <span className="text-xs text-gray-400 font-normal">/ud</span>
            </p>
          </div>
          <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
            <ArrowRight className="w-5 h-5 text-indigo-600 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
