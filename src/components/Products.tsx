import { useContext } from 'react';
import Categorys from './Categorys';
import { ProductsContext, type ProductProps } from '../hooks/ProductsProvider';

const Products = () => {
  const context = useContext(ProductsContext);
  if (!context) return null;
  const { filteredProducts, error, isLoading, carts, setCarts } = context;

  // update and add cart
  const handleClick = (product: ProductProps) => {
    const exists = carts.find(cart => cart.id === product.id);

    if (exists) {
      setCarts(
        carts.map(cart =>
          cart.id === product.id
            ? { ...cart, quentity: cart.quentity + 1 }
            : cart,
        ),
      );
    } else {
      setCarts([...carts, { ...product, quentity: 1 }]);
    }
  };

  // catch loading...
  if (isLoading)
    return (
      <div className="h-screen flex justify-center items-cente">
        <h2 className="text-5xl font-semibold">Loading...</h2>
      </div>
    );
  // catch error
  if (error)
    return (
      <div className="h-screen flex justify-center items-cente">
        <h2 className="text-5xl font-semibold">{error}</h2>
      </div>
    );

  return (
    <div className="py-10 px-20">
      <h1 className="text-center text-4xl font-bold mb-5">Shopping Now</h1>
      <hr className="mb-10" />
      <div className="mb-15">
        <Categorys />
      </div>
      <div className="grid grid-cols-3 gap-5">
        {filteredProducts?.map(product => (
          <div
            key={product.id}
            className="h-auto flex flex-col justify-between border p-5 rounded-lg shadow-lg"
          >
            <div className="">
              <div className="h-45 mb-2 flex justify-center">
                <img src={product.image} alt="product-img" className="h-auto" />
              </div>
              <h2 className="text-lg font-semibold mb-1">{product.title}</h2>
              <p className="text-sm mb-2">{product.description.slice(0, 60)}</p>
              <div className="flex justify-between mb-1">
                <p>Count : {product.rating.count}</p>
                <p>Rate : {product.rating.rate}</p>
              </div>
              <hr className="mb-2" />
              <p className="font-semibold mb-5">Price : {product.price}$</p>
            </div>
            <div className="flex justify-center">
              <button
                onClick={() => handleClick(product)}
                className="bg-green-700 text-white py-1 px-8 rounded-lg cursor-pointer"
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
