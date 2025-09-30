import { createContext } from 'react';
import { AuthContextType, CartContextType, CurrencyContextType } from "../types";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const CartContext = createContext<CartContextType | undefined>(undefined);
export const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Re-export LanguageContext for convenience
export { LanguageProvider, useLanguage } from './LanguageContext';


