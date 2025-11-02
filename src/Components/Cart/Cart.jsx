import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  // تحميل العناصر من localStorage عند تحميل المكون
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    console.log(' Data from localStorage:', savedCart);
    
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        console.log('Loaded products:', parsedCart);
        
        // إصلاح البيانات المفقودة في عناصر السلة
        const correctedCart = parsedCart.map(item => ({
          id: item.id || 0,
          name: item.name || 'Unknown product',
          price: item.price || 'Dhs. 0.00',
          image: item.image || '',
          quantity: item.quantity || 1,
          description: item.description || '',
          brand: item.brand || '',
          availability: item.availability || 'Available',
          originalPrice: item.originalPrice || '',
          addedAt: item.addedAt || new Date().toISOString(),
          uniqueId: item.uniqueId || `${item.id || '0'}-${Date.now()}`
        }));
        
        setCartItems(correctedCart);
        console.log('Corrected cart items:', correctedCart);
      } catch (error) {
        console.error('Error loading cart:', error);
        setCartItems([]);
      }
    } else {
      console.log('No cart data in localStorage');
    }
  }, []);

  // حفظ عناصر السلة في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
    console.log('Cart saved to localStorage:', cartItems);
  }, [cartItems]);

  // إنشاء مفتاح فريد لكل عنصر في السلة
  const getUniqueKey = (item) => {
    return item.uniqueId || `${item.id}-${item.addedAt || Date.now()}`;
  };

  // تحديث كمية المنتج
  const updateQuantity = (uniqueKey, newQuantity) => {
    if (newQuantity < 1) return;
    
    const updatedCart = cartItems.map(item =>
      getUniqueKey(item) === uniqueKey ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
  };

  // إزالة عنصر من السلة
  const removeItem = (uniqueKey) => {
    const updatedCart = cartItems.filter(item => getUniqueKey(item) !== uniqueKey);
    setCartItems(updatedCart);
    alert('Product removed from cart');
  };

  // إفراغ السلة بالكامل
  const clearCart = () => {
    setCartItems([]);
    alert('Cart cleared');
  };

  // حساب المجموع الكلي
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('Dhs. ', '')) || 0;
      return total + (price * item.quantity);
    }, 0).toFixed(2);
  };

  // حساب عدد العناصر الإجمالي
  const calculateTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  // إضافة بيانات اختبار إذا كانت السلة فارغة (للتجربة فقط)
  useEffect(() => {
    if (cartItems.length === 0) {
      const savedCart = localStorage.getItem('cart');
      if (!savedCart) {
        console.log('🔧 Adding test data to cart...');
        const testProducts = [
          {
            id: 1,
            name: "Water Pump (Rechargeable)",
            price: "Dhs. 48.00",
            originalPrice: "Dhs. 60.00",
            image: "https://images.unsplash.com/photo-1581093458791-8a84191bafba?w=200&h=200&fit=crop",
            description: "High-quality rechargeable water pump designed for efficient water transfer and distribution.",
            brand: "AQUA TECH",
            availability: "In Stock",
            quantity: 1,
            addedAt: new Date().toISOString(),
            uniqueId: `1-${Date.now()}`
          },
          {
            id: 2,
            name: "250 ML *12 Bottled Water",
            price: "Dhs. 6.00",
            originalPrice: "Dhs. 7.00",
            image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=200&h=200&fit=crop",
            description: "12 bottles of 250ml purified water. Perfect for daily hydration.",
            brand: "PURE WATER",
            availability: "In Stock",
            quantity: 2,
            addedAt: new Date().toISOString(),
            uniqueId: `2-${Date.now()}`
          }
        ];
        setCartItems(testProducts);
      }
    }
  }, [cartItems.length]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">

        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Shopping Cart</h1>
          <div className="flex items-center justify-center text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Shopping Cart</span>
          </div>
        </div>


        <div className="max-w-6xl mx-auto bg-white rounded-lg  overflow-hidden">

          {cartItems.length === 0 && (
            <div className="text-center py-16 px-6">
              <div className="mb-6">
                <svg 
                  className="w-24 h-24 mx-auto text-gray-300" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={1} 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" 
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-700 mb-4">Your cart is empty!</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                There are no items in your shopping cart. Start by adding some products to see them here.
              </p>
              

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 "
                >
                  Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  disabled
                  className="bg-gray-300 text-gray-500 px-8 py-3 rounded-lg font-semibold transition-all duration-300 cursor-not-allowed opacity-70"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="p-6">

              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                  <div className="text-lg font-semibold text-blue-800">
                    {calculateTotalItems()} {calculateTotalItems() === 1 ? 'item' : 'items'} in cart
                  </div>
                  <div className="text-xl font-bold text-blue-900">
                    Total: Dhs. {calculateTotal()}
                  </div>
                </div>
              </div>


              <div className="bg-gray-100 px-6 py-4 border-b border-gray-200 hidden md:grid md:grid-cols-12 gap-4 mb-4">
                <div className="md:col-span-5">
                  <span className="font-semibold text-gray-700">Product</span>
                </div>
                <div className="md:col-span-2 text-center">
                  <span className="font-semibold text-gray-700">Price</span>
                </div>
                <div className="md:col-span-2 text-center">
                  <span className="font-semibold text-gray-700">Quantity</span>
                </div>
                <div className="md:col-span-2 text-center">
                  <span className="font-semibold text-gray-700">Total</span>
                </div>
                <div className="md:col-span-1 text-center">
                  <span className="font-semibold text-gray-700">Action</span>
                </div>
              </div>

              <div className="space-y-4">
                {cartItems.map((item) => {
                  const uniqueKey = getUniqueKey(item);
                  const itemTotal = (parseFloat(item.price.replace('Dhs. ', '')) * item.quantity).toFixed(2);
                  
                  return (
                    <div 
                      key={uniqueKey}
                      className="flex flex-col md:flex-row md:items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >

                      <div className="flex items-center gap-4 md:col-span-5 flex-1">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg border border-gray-200"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                          }}
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-lg mb-1">{item.name}</h3>
                          <p className="text-gray-600 text-sm line-clamp-2">{item.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            {item.brand && (
                              <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded">
                                {item.brand}
                              </span>
                            )}
                            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                              {item.availability}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-center md:col-span-2">
                        <span className="text-lg font-bold text-gray-800">{item.price}</span>
                        {item.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">{item.originalPrice}</div>
                        )}
                      </div>

                      <div className="flex items-center justify-center gap-2 md:col-span-2">
                        <button
                          onClick={() => updateQuantity(uniqueKey, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <span className="text-gray-600">-</span>
                        </button>
                        <span className="w-12 text-center font-semibold text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(uniqueKey, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <span className="text-gray-600">+</span>
                        </button>
                      </div>

                      <div className="text-center md:col-span-2">
                        <span className="text-lg font-bold text-blue-600">Dhs. {itemTotal}</span>
                      </div>

                      <div className="text-center md:col-span-1">
                        <button
                          onClick={() => removeItem(uniqueKey)}
                          className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Remove from cart"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="border-t border-gray-200 pt-6 mt-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/AllProducts"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Continue Shopping
                    </Link>
                    <button
                      onClick={clearCart}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Clear Cart
                    </button>
                  </div>
                  
                  <div className="text-center md:text-right">
                    <div className="text-2xl font-bold text-gray-800 mb-2">
                      Total: Dhs. {calculateTotal()}
                    </div>
                    <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ">
                      Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 

export default Cart;