export interface Product {
  id: string;
  name: string;
  arabicName: string;
  category: 'smartphones' | 'accessories' | 'smartwatches';
  price: number;
  originalPrice?: number;
  description: string;
  arabicDescription: string;
  image: string;
  rating: number;
  brand: string;
  isNew?: boolean;
  inStock: boolean;
  colors?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface RepairBooking {
  name: string;
  phone: string;
  wilaya: string;
  phoneModel: string;
  issueType: string;
  details: string;
  bookingDate: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  wilaya: string;
  address: string;
  deliveryType: 'home' | 'desk';
  items: CartItem[];
  shippingCost: number;
  total: number;
  date: string;
}
