export type Category = 'Новинки' | 'Бургери' | 'Меню' | 'Курка' | 'Картопля' | 'Напої' | 'Десерти';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  price: number;
  category: Category;
  imageUrl: string;
  calories?: number;
  weight?: string;
  deliveryTime?: string;
}

export interface Voucher {
  id: string;
  title: string;
  description: string;
  discount: number;
  code: string;
  validUntil: string;
  imageUrl: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Очікується' | 'Готується' | 'В дорозі' | 'Доставлено' | 'Готове до видачі';
  items: CartItem[];
  deliveryDetails?: DeliveryDetails;
}

export interface DeliveryDetails {
  type: 'delivery' | 'pickup';
  city: string;
  street: string;
  building: string;
  apartment?: string;
  entrance?: string;
  floor?: string;
  intercom?: string;
  recipientName: string;
  recipientPhone: string;
  notes?: string;
  restaurantId?: string;
  restaurantName?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  distance: string;
  isOpen: boolean;
  closingTime: string;
  position?: {
    lat: number;
    lng: number;
  };
}
