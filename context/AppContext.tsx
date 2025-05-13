import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockUser, mockProducts } from '@/data/mockData';
import { Product, User } from '@/types';
import api from '../app/api';

type AppContextType = {
  user: User | null;
  isAuthenticated: boolean;
  authToken: string | null;
  favoriteProducts: string[];
  login: (token: string) => void;
  logout: () => void;
  toggleFavorite: (productId: string) => void;
  getProductById: (id: string) => Promise<Product | undefined>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(mockUser);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [favoriteProducts, setFavoriteProducts] = useState<string[]>(
    mockProducts
      .filter(product => product.isFavorite)
      .map(product => product.id)
  );

  const isAuthenticated = !!user;

  const login = (token: string) => {
    setUser(mockUser);
    setAuthToken(token);
  };

  const logout = () => {
    setUser(null);
    setAuthToken(null);
  };

  const toggleFavorite = (productId: string) => {
    setFavoriteProducts(prevFavorites =>
      prevFavorites.includes(productId)
        ? prevFavorites.filter(id => id !== productId)
        : [...prevFavorites, productId]
    );
  };

  const getProductById = async (id: string) => {
    try {
      const response = await api.get(`/product/${id}`);
      if (response.status !== 200) throw new Error('Produit introuvable');
      return response.data;
    } catch (error) {
      return undefined;
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        authToken,
        favoriteProducts,
        login,
        logout,
        toggleFavorite,
        getProductById,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
