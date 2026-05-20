'use client';

import ReactStars from 'react-stars';
import Link from 'next/link';
import BackButton from '../components/Button';
import useCartStore from '../../store/useCartStore';

interface CartItem {
  id: string | number;
  title: string;
  price: number;
  quantity: number;
  thumbnail?: string;
  rating?: number;
  description?: string;
  shippingInformation?: string;
  warrantyInformation?: string;
}

export default function Cart(): React.ReactNode {

  const { cart, removeItem, addItem, decreaseItem } = useCartStore() as {
    cart: CartItem[];
    removeItem: (id: string | number) => void;
    addItem: (item: CartItem) => void;
    decreaseItem: (id: string | number) => void;
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      <BackButton />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-center text-3xl font-semibold mb-8">Your Cart</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-semibold text-gray-900">Your cart is empty</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by adding some awesome products.</p>
                <div className="mt-6">
                  <Link href="/product">
                    <button
                      type="button"
                      className="inline-flex items-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                      <svg
                        className="-ml-0.5 mr-1.5 h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                      </svg>
                      Browse Products
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              cart.map((item: CartItem) => (
                <div key={item.id} className="border-2 rounded-xl p-5 shadow-lg relative bg-white">
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 text-sm font-semibold"
                    >
                      Remove Item
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">

                    <img
                      src={item.thumbnail || ''}
                      alt={item.title}
                      className="w-full sm:w-40 h-40 object-contain rounded-lg"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <h2 className="text-xl font-bold">{item.title}</h2>
                        <p className="text-sm text-gray-500">ID: {item.id}</p>
                        {item.rating !== undefined && (
                          <ReactStars
                            count={5}
                            value={item.rating}
                            size={20}
                            color2={'#ffd700'}
                            edit={false}
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm text-gray-700 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between text-sm font-semibold bg-gray-100 w-[130px] p-1 rounded-lg border border-gray-200 mt-3">
                        <button
                          onClick={() => decreaseItem(item.id)}
                          className="bg-white text-orange-500 px-3 py-1 rounded-md shadow"
                        >
                          -
                        </button>
                        <span className="text-gray-800">{item.quantity}</span>
                        <button
                          onClick={() => addItem(item)}
                          className="bg-white text-orange-500 px-3 py-1 rounded-md shadow"
                        >
                          +
                        </button>
                      </div>
                      {item.shippingInformation && (
                        <p className="mt-2 text-sm text-gray-700 line-clamp-2">
                          {item.shippingInformation}
                        </p>
                      )}
                      {item.warrantyInformation && (
                        <p className="mt-2 text-sm text-gray-700 line-clamp-2">
                          {item.warrantyInformation}
                        </p>
                      )}
                      <p className="text-lg font-bold text-green-600 mt-3">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div className="w-full lg:w-80 h-fit sticky top-6 bg-white border p-5 rounded-xl shadow-md">
              <h2 className="text-gray-500 font-bold border-b pb-2 uppercase tracking-wide">
                Price Details
              </h2>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between">
                  <span>
                    Price ({cart.reduce((a: number, b: CartItem) => a + b.quantity, 0)} items)
                  </span>
                  <span className="font-semibold">${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total Amount</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/checkout">
                <button className="w-full mt-6 bg-orange-500 text-white font-bold py-3 rounded-lg uppercase hover:bg-orange-600 transition">
                  Place Order
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
