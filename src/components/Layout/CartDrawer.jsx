
export const CartDrawer = ({ drawerOpen, setDrawerOpen }) => {
  const cartItems = [
    {
      id: 1,
      name: "Casual Cotton T-Shirt",
      price: 29.99,
      quantity: 2,
      image: "https://placehold.co/80x80",
    },
    {
      id: 2,
      name: "Slim Fit Jeans",
      price: 59.99,
      quantity: 1,
      image: "https://placehold.co/80x80",
    },
    // Add more mock items if needed
  ];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/3 md:w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${
        drawerOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      {/* Header */}
      <div className="p-4 flex justify-between items-center border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Shopping Cart</h2>
        <button
          onClick={() => setDrawerOpen(false)}
          className="text-gray-600 hover:text-red-600 text-2xl font-bold focus:outline-none cursor-pointer border border-gray-300 rounded-full h-8 w-8 flex items-center justify-center transition-colors"
          aria-label="Close cart"
        >
          &times;
        </button>
      </div>

      {/* Scrollable Cart Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500 py-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mb-3 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <p className="text-center">Your cart is empty</p>
            <button
              onClick={() => setDrawerOpen(false)}
              className="mt-4 text-red-600 font-medium hover:underline"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={item.id}
              className="flex space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1 flex flex-col justify-between">
                <h3 className="font-medium text-gray-800 text-sm">
                  {item.name}
                </h3>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-red-600 font-bold">
                    ${item.price.toFixed(2)}
                  </span>
                  <div className="flex items-center space-x-2 bg-white border rounded-md">
                    <button className="px-2 py-1 text-gray-600 hover:text-red-600">
                      −
                    </button>
                    <span className="px-2 py-1 text-sm">{item.quantity}</span>
                    <button className="px-2 py-1 text-gray-600 hover:text-red-600">
                      +
                    </button>
                  </div>
                </div>
              </div>
              <button className="text-gray-400 hover:text-red-600 self-start">
                &times;
              </button>
            </div>
          ))
        )}
      </div>

      {/* Sticky Footer (Checkout Summary + Button) */}
      {cartItems.length > 0 && (
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <div className="flex justify-between text-gray-800 mb-3">
            <span>Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <button className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
            Proceed to Checkout
          </button>
          <button
            onClick={() => setDrawerOpen(false)}
            className="w-full mt-2 text-center text-sm text-gray-600 hover:text-red-600"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};
