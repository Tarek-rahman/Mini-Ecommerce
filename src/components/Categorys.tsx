import { useContext } from 'react';
import { ProductsContext } from '../hooks/ProductsProvider';

const Categorys = () => {
  const context = useContext(ProductsContext);
  if (!context) return null;
  const { setCategorys } = context;
  return (
    <select
      className=" py-3 rounded-xl px-2 w-100 shadow-sm border"
      onChange={e => setCategorys(e.target.value)}
    >
      <option value="">All Categorys</option>
      <option value="men's clothing">Men's clothing</option>
      <option value="jewelery">Jewelery</option>
      <option value="electronics">Electronics</option>
      <option value="women's clothing">Women's clothing</option>
    </select>
  );
};

export default Categorys;
