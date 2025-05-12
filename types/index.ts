import { ViewStyle } from "react-native";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
  rating?: number;
};
export interface ProductImage {
  url: string;
  id: number;
  image: string;
  product: number;
}
export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  images: ProductImage[];
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair' | 'poor';
  location: string;
  postedDate: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  views: number;        
  discount?: number;     
  isFavorite: boolean;
  isFree?: boolean;
};

export type Category = {
  id: number;
  name: string;
  color: string;
  gradient: string[];
  icon: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  productId: string;
  productTitle: string;
  productImage: string;
  content: string;
  timestamp: string;
  isRead: boolean;
};

export type Conversation = {
  name: any;
  unread: unknown;
  timestamp: string | number | Date;
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
  productId: string;
  productTitle: string;
  productImage: string;
};

// Add these to your types file
export type CategoryItemProps = {
  category: Category;
  isSelected: boolean;
  onPress: (category: Category) => void;
  isFirst?: boolean;
  isLast?: boolean;
  style?: ViewStyle | ViewStyle[];
};

