import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import axios, { AxiosError, CanceledError } from 'axios';

export interface ProductProps {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  price: number;
  quentity: number;
  rating: { count: number; rate: number };
}

interface ProductsContextType {
  products: ProductProps[];
  filteredProducts: ProductProps[];
  setProducts: Dispatch<SetStateAction<ProductProps[]>>;
  isLoading: boolean;
  error: string;
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  setCategorys: Dispatch<SetStateAction<string>>;
  setCarts: Dispatch<SetStateAction<ProductProps[]>>;
  carts: ProductProps[];
}

export const ProductsContext = createContext<ProductsContextType | null>(null);

interface ProductsProviderProps {
  children: ReactNode;
}

const ProductsProvider = ({ children }: ProductsProviderProps) => {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [categorys, setCategorys] = useState('');
  const [carts, setCarts] = useState<ProductProps[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    axios
      .get('https://fakestoreapi.com/products', { signal: controller.signal })
      .then(res => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch((error: AxiosError) => {
        if (error instanceof CanceledError) return;
        setError(error.message);
        setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  // search product
  const filteredProducts = products.filter(product => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = categorys === '' || product.category === categorys;

    return matchSearch && matchCategory;
  });

  return (
    <ProductsContext.Provider
      value={{
        products,
        filteredProducts,
        setProducts,
        isLoading,
        error,
        search,
        setSearch,
        setCategorys,
        carts,
        setCarts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export default ProductsProvider;
