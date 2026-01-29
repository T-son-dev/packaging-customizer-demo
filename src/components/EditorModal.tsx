"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Type,
  Image as ImageIcon,
  Palette,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Trash2,
  Download,
  ShoppingCart,
  Move,
  ChevronLeft,
  ChevronRight,
  Layers,
  Eye,
  Save,
  Plus,
  Minus,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Upload,
  Box,
  LayoutGrid,
  Check,
} from "lucide-react";
import { PackagingTemplate, DesignElement, TextElement, ImageElement, CartItem, Design } from "@/types";
import { fonts, colorPresets } from "@/lib/data";

interface EditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: PackagingTemplate | null;
  onAddToCart: (item: CartItem) => void;
}

export default function EditorModal({
  isOpen,
  onClose,
  template,
  onAddToCart,
}: EditorModalProps) {
  const [elements, setElements] = useState<DesignElement[]>([]);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<"select" | "text" | "image">("select");
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [zoom, setZoom] = useState(100);
  const [quantity, setQuantity] = useState(template?.minQuantity || 100);
  const [view, setView] = useState<"flat" | "3d">("flat");
  const [showColorPicker, setShowColorPicker] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Add text element
  const handleAddText = () => {
    const newText: TextElement = {
      id: `text-${Date.now()}`,
      type: "text",
      content: "Tu texto aqui",
      x: 100,
      y: 100,
      fontSize: 24,
      fontFamily: "Inter",
      color: "#000000",
      fontWeight: "400",
      textAlign: "left",
      rotation: 0,
    };
    setElements([...elements, newText]);
    setSelectedElement(newText.id);
    setActiveTool("select");
  };

  // Add image element
  const handleAddImage = (src: string) => {
    const newImage: ImageElement = {
      id: `image-${Date.now()}`,
      type: "image",
      src,
      x: 100,
      y: 100,
      width: 150,
      height: 150,
      rotation: 0,
    };
    setElements([...elements, newImage]);
    setSelectedElement(newImage.id);
    setActiveTool("select");
  };

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleAddImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Update element
  const updateElement = (id: string, updates: Partial<TextElement> | Partial<ImageElement>) => {
    setElements(
      elements.map((el) => {
        if (el.id !== id) return el;
        if (el.type === 'text') {
          return { ...el, ...updates } as TextElement;
        }
        return { ...el, ...updates } as ImageElement;
      })
    );
  };

  // Delete element
  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id));
    setSelectedElement(null);
  };

  // Handle drag
  const handleDrag = (
    id: string,
    e: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (activeTool !== "select") return;

    const element = elements.find((el) => el.id === id);
    if (!element) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const startElX = element.x;
    const startElY = element.y;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      updateElement(id, { x: startElX + dx, y: startElY + dy });
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // Get selected element
  const selected = elements.find((el) => el.id === selectedElement);

  // Calculate price
  const unitPrice = template?.basePrice || 0;
  const totalPrice = unitPrice * quantity;

  // Handle add to cart
  const handleAddToCartClick = () => {
    if (!template) return;

    const design: Design = {
      id: `design-${Date.now()}`,
      templateId: template.id,
      elements,
      backgroundColor,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const cartItem: CartItem = {
      id: `cart-${Date.now()}`,
      template,
      design,
      quantity,
      unitPrice,
      totalPrice,
    };

    onAddToCart(cartItem);
  };

  if (!isOpen || !template) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="absolute inset-4 lg:inset-8 bg-white rounded-2xl overflow-hidden flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b bg-gray-50">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div>
                <h2 className="font-semibold text-gray-900">
                  Personalizando: {template.nameEs}
                </h2>
                <p className="text-sm text-gray-500">
                  {template.dimensions.width}x{template.dimensions.height}x{template.dimensions.depth} {template.dimensions.unit}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="flex items-center bg-gray-200 rounded-lg p-1">
                <button
                  onClick={() => setView("flat")}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    view === "flat"
                      ? "bg-white shadow text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setView("3d")}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    view === "3d"
                      ? "bg-white shadow text-gray-900"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Box className="w-4 h-4" />
                </button>
              </div>

              {/* Zoom */}
              <div className="flex items-center gap-1 bg-gray-200 rounded-lg px-2">
                <button
                  onClick={() => setZoom(Math.max(50, zoom - 10))}
                  className="p-1.5 hover:bg-gray-300 rounded"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium w-12 text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom(Math.min(200, zoom + 10))}
                  className="p-1.5 hover:bg-gray-300 rounded"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Actions */}
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Undo2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Redo2 className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex overflow-hidden">
            {/* Left Toolbar */}
            <div className="w-16 bg-gray-900 flex flex-col items-center py-4 gap-2">
              <button
                onClick={() => setActiveTool("select")}
                className={`p-3 rounded-xl transition-colors ${
                  activeTool === "select"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
                title="Seleccionar"
              >
                <Move className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  setActiveTool("text");
                  handleAddText();
                }}
                className={`p-3 rounded-xl transition-colors ${
                  activeTool === "text"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
                title="Agregar texto"
              >
                <Type className="w-5 h-5" />
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className={`p-3 rounded-xl transition-colors ${
                  activeTool === "image"
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
                title="Agregar imagen"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div className="w-8 h-px bg-gray-700 my-2" />

              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="p-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors relative"
                title="Color de fondo"
              >
                <Palette className="w-5 h-5" />
                <span
                  className="absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-gray-900"
                  style={{ backgroundColor: backgroundColor }}
                />
              </button>

              <button className="p-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
                <Layers className="w-5 h-5" />
              </button>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 bg-gray-100 overflow-auto p-8 editor-canvas">
              <div
                className="relative mx-auto bg-white shadow-2xl rounded-lg overflow-hidden"
                style={{
                  width: 500 * (zoom / 100),
                  height: 500 * (zoom / 100),
                  backgroundColor: backgroundColor,
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: "top left",
                }}
                ref={canvasRef}
              >
                {/* Template Background */}
                {view === "3d" ? (
                  <img
                    src={template.imageUrl}
                    alt={template.nameEs}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                ) : (
                  <img
                    src={template.flatImageUrl}
                    alt={template.nameEs}
                    className="absolute inset-0 w-full h-full object-contain opacity-20"
                  />
                )}

                {/* Printable Areas */}
                {template.printableAreas.map((area) => (
                  <div
                    key={area.id}
                    className="absolute border-2 border-dashed border-indigo-300 bg-indigo-50/30"
                    style={{
                      left: area.x * (zoom / 100),
                      top: area.y * (zoom / 100),
                      width: area.width * (zoom / 100),
                      height: area.height * (zoom / 100),
                    }}
                  >
                    <span className="absolute -top-6 left-0 text-xs text-indigo-500 font-medium">
                      {area.name}
                    </span>
                  </div>
                ))}

                {/* Design Elements */}
                {elements.map((element) => (
                  <div
                    key={element.id}
                    className={`absolute draggable-element ${
                      selectedElement === element.id ? "selected" : ""
                    }`}
                    style={{
                      left: element.x * (zoom / 100),
                      top: element.y * (zoom / 100),
                      transform: `rotate(${element.rotation}deg)`,
                    }}
                    onClick={() => setSelectedElement(element.id)}
                    onMouseDown={(e) => handleDrag(element.id, e)}
                  >
                    {element.type === "text" ? (
                      <div
                        style={{
                          fontSize: element.fontSize * (zoom / 100),
                          fontFamily: element.fontFamily,
                          color: element.color,
                          fontWeight: element.fontWeight,
                          textAlign: element.textAlign,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {element.content}
                      </div>
                    ) : (
                      <img
                        src={element.src}
                        alt="Design element"
                        style={{
                          width: element.width * (zoom / 100),
                          height: element.height * (zoom / 100),
                          objectFit: "contain",
                        }}
                        draggable={false}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel */}
            <div className="w-80 bg-white border-l overflow-y-auto">
              {/* Properties Panel */}
              {selected ? (
                <div className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Propiedades</h3>
                    <button
                      onClick={() => deleteElement(selected.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {selected.type === "text" && (
                    <div className="space-y-4">
                      {/* Text Content */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Texto
                        </label>
                        <input
                          type="text"
                          value={selected.content}
                          onChange={(e) =>
                            updateElement(selected.id, { content: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>

                      {/* Font Family */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Fuente
                        </label>
                        <select
                          value={selected.fontFamily}
                          onChange={(e) =>
                            updateElement(selected.id, { fontFamily: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          {fonts.map((font) => (
                            <option key={font.family} value={font.family}>
                              {font.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Font Size */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Tamano ({selected.fontSize}px)
                        </label>
                        <input
                          type="range"
                          min="8"
                          max="120"
                          value={selected.fontSize}
                          onChange={(e) =>
                            updateElement(selected.id, {
                              fontSize: parseInt(e.target.value),
                            })
                          }
                          className="w-full"
                        />
                      </div>

                      {/* Text Style */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Estilo
                        </label>
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              updateElement(selected.id, {
                                fontWeight: selected.fontWeight === "700" ? "400" : "700",
                              })
                            }
                            className={`p-2 rounded-lg border ${
                              selected.fontWeight === "700"
                                ? "bg-indigo-100 border-indigo-300"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                          >
                            <Bold className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              updateElement(selected.id, { textAlign: "left" })
                            }
                            className={`p-2 rounded-lg border ${
                              selected.textAlign === "left"
                                ? "bg-indigo-100 border-indigo-300"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                          >
                            <AlignLeft className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              updateElement(selected.id, { textAlign: "center" })
                            }
                            className={`p-2 rounded-lg border ${
                              selected.textAlign === "center"
                                ? "bg-indigo-100 border-indigo-300"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                          >
                            <AlignCenter className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              updateElement(selected.id, { textAlign: "right" })
                            }
                            className={`p-2 rounded-lg border ${
                              selected.textAlign === "right"
                                ? "bg-indigo-100 border-indigo-300"
                                : "border-gray-200 hover:bg-gray-50"
                            }`}
                          >
                            <AlignRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Color */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Color
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {colorPresets.map((color) => (
                            <button
                              key={color}
                              onClick={() => updateElement(selected.id, { color })}
                              className={`w-8 h-8 rounded-lg border-2 ${
                                selected.color === color
                                  ? "border-indigo-500"
                                  : "border-gray-200"
                              }`}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Rotation */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Rotacion ({selected.rotation}°)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={selected.rotation}
                          onChange={(e) =>
                            updateElement(selected.id, {
                              rotation: parseInt(e.target.value),
                            })
                          }
                          className="w-full"
                        />
                      </div>
                    </div>
                  )}

                  {selected.type === "image" && (
                    <div className="space-y-4">
                      {/* Width */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Ancho ({selected.width}px)
                        </label>
                        <input
                          type="range"
                          min="20"
                          max="400"
                          value={selected.width}
                          onChange={(e) =>
                            updateElement(selected.id, {
                              width: parseInt(e.target.value),
                              height: parseInt(e.target.value),
                            })
                          }
                          className="w-full"
                        />
                      </div>

                      {/* Rotation */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Rotacion ({selected.rotation}°)
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={selected.rotation}
                          onChange={(e) =>
                            updateElement(selected.id, {
                              rotation: parseInt(e.target.value),
                            })
                          }
                          className="w-full"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-4">
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Move className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500 text-sm">
                      Selecciona un elemento para editarlo o agrega uno nuevo
                      con las herramientas de la izquierda
                    </p>
                  </div>
                </div>
              )}

              {/* Background Color Picker */}
              {showColorPicker && (
                <div className="p-4 border-t">
                  <h3 className="font-semibold text-gray-900 mb-3">Color de Fondo</h3>
                  <div className="flex flex-wrap gap-2">
                    {colorPresets.map((color) => (
                      <button
                        key={color}
                        onClick={() => setBackgroundColor(color)}
                        className={`w-8 h-8 rounded-lg border-2 ${
                          backgroundColor === color
                            ? "border-indigo-500"
                            : "border-gray-200"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="p-4 border-t mt-auto">
                <h3 className="font-semibold text-gray-900 mb-4">Resumen del Pedido</h3>

                {/* Quantity */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cantidad (min. {template.minQuantity})
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(template.minQuantity, quantity - 50))}
                      className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.max(template.minQuantity, parseInt(e.target.value) || 0)
                        )
                      }
                      className="flex-1 text-center py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 50)}
                      className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Precio unitario</span>
                    <span className="font-medium">€{unitPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Cantidad</span>
                    <span className="font-medium">{quantity} uds</span>
                  </div>
                  <div className="border-t pt-2 mt-2 flex justify-between">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="font-bold text-xl text-indigo-600">
                      €{totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Add to Cart */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCartClick}
                  className="w-full py-4 bg-indigo-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Agregar al Carrito
                </motion.button>

                <button className="w-full py-3 mt-2 border border-gray-200 text-gray-700 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
                  <Save className="w-5 h-5" />
                  Guardar Diseno
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
