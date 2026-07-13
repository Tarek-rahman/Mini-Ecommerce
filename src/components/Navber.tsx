import { useContext } from 'react';
import sopping from '../assets/sopping.png';
import { FaBoxOpen } from 'react-icons/fa';
import { ProductsContext } from '../hooks/ProductsProvider';
import { NavLink } from 'react-router-dom';

const Navber = () => {
  const context = useContext(ProductsContext);
  if (!context) return null;
  const { search, setSearch, carts } = context;

  return (
    <div className="flex justify-between px-25 items-center bg-gray-100 sticky top-0 shadow">
      <NavLink to={'/'} className="flex items-center">
        <img src={sopping} alt="sopping" className="w-18" />
        <h2 className="font-bold text-2xl">Ecommerce</h2>
      </NavLink>
      <div className="">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          type="text"
          placeholder="Search your product..."
          className="bg-white p-2 w-100 border-none rounded-2xl shadow"
        />
      </div>
      <NavLink to={'/carts'}>
        <div className="relative w-10 h-17 flex justify-center items-center">
          <p className="absolute top-0 font-bold text-red-700 rounded-full text-xl">
            {carts.length}
          </p>
          <FaBoxOpen className="text-3xl text-blue-800" />
        </div>
      </NavLink>
    </div>
  );
};

export default Navber;
