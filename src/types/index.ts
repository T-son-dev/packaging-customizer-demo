export interface PackagingTemplate {
  id: string;
  name: string;
  nameEs: string;
  category: string;
  description: string;
  descriptionEs: string;
  imageUrl: string;
  flatImageUrl: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
    unit: string;
  };
  printableAreas: PrintableArea[];
  basePrice: number;
  minQuantity: number;
}

export interface PrintableArea {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextElement {
  id: string;
  type: 'text';
  content: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  fontWeight: string;
  textAlign: 'left' | 'center' | 'right';
  rotation: number;
}

export interface ImageElement {
  id: string;
  type: 'image';
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export type DesignElement = TextElement | ImageElement;

export interface Design {
  id: string;
  templateId: string;
  elements: DesignElement[];
  backgroundColor: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  template: PackagingTemplate;
  design: Design;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Font {
  name: string;
  family: string;
  category: string;
}
