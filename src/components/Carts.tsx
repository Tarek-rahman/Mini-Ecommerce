import { useContext } from 'react';
import { ProductsContext, type ProductProps } from '../hooks/ProductsProvider';

const Carts = () => {
  const context = useContext(ProductsContext);
  if (!context) return null;
  const { carts, setCarts } = context;

  // handleDecrement quentity
  const handleDecrement = (DecCart: ProductProps) => {
    setCarts(
      carts.map(cart =>
        cart.id === DecCart.id
          ? { ...cart, quentity: cart.quentity - 1 }
          : cart,
      ),
    );
  };

  // handleIncrement quentity
  const handleIncrement = (IncCart: ProductProps) => {
    setCarts(
      carts.map(cart =>
        cart.id === IncCart.id
          ? { ...cart, quentity: cart.quentity + 1 }
          : cart,
      ),
    );
  };

  // handleDelete product
  const handleDelete = (product: ProductProps) => {
    setCarts(carts.filter(cart => cart.id !== product.id));
  };

  return (
    <div className="p-5">
      <div className="p-5 flex flex-col gap-5">
        {carts.map(cart => (
          <div
            key={cart.id}
            className="grid grid-cols-3 gap-10 items-center p-5  rounded-2xl shadow-lg"
          >
            <div className="flex gap-2 items-center w-auto ">
              <img src={cart.image} alt="cart-img" className="h-25" />
              <div className="">
                <h2 className="font-semibold">{cart.title}</h2>
                <p className="font-semibold">Price : {cart.price}$</p>
              </div>
            </div>
            <div className="flex gap-5 items-center">
              <button
                onClick={() => handleDecrement(cart)}
                className="bg-gray-200 px-2.5 rounded-sm text-xl active:scale-95 shadow cursor-pointer"
              >
                -
              </button>
              <p>{cart.quentity}</p>
              <button
                onClick={() => handleIncrement(cart)}
                className="bg-gray-200 px-2.5 rounded-sm text-xl active:scale-95 shadow cursor-pointer"
              >
                +
              </button>
            </div>
            <div className="">
              <button
                onClick={() => handleDelete(cart)}
                className="bg-red-600 text-white py-2 px-6 rounded-sm text-xl active:scale-95 shadow cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <hr />
      <div className=" my-5 border p-5 rounded-2xl">
        <h2 className="font-semibold text-2xl">
          Total Price:{' '}
          {carts
            .reduce((sum, cur) => sum + cur.price * cur.quentity, 0)
            .toFixed(2)}
          $
        </h2>
      </div>
    </div>
  );
};

export default Carts;
