import axios from 'axios';
import { Product } from '../types';

const BASE_URL = 'https://fakestoreapi.com/products';

export const fetchProductApi = async (): Promise<Product[]> => {
  const res = await axios.get<Product[]>(BASE_URL);
  return res.data;
};
