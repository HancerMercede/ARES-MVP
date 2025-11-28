import axios from 'axios';

const API_URL = 'http://localhost:5150/api';

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  currentPrice: number;
}

export const api = {
  getStocks: async (): Promise<Stock[]> => {
    const response = await axios.get(`${API_URL}/stocks`);
    return response.data;
  },

  getStock: async (symbol: string): Promise<Stock> => {
    const response = await axios.get(`${API_URL}/stocks/${symbol}`);
    return response.data;
  },
};
