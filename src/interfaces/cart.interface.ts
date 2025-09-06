import { Document, Types } from 'mongoose';

interface ICartItem {
  //productId: string;
  productId: string | Types.ObjectId; 
  name: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
  note?: string;
}

export interface ICart extends Document {
  sessionId: string;
  //storeId: string;
  storeId: string | Types.ObjectId; 
  items: ICartItem[];
  totalItems: number;
  subtotal: number;
  createdAt: Date;
  updatedAt: Date;
} 