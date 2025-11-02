import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // تحميل المفضلة من localStorage
  useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    console.log('المفضلة المحملة:', savedWishlist); // سجل للتdebug
    
    if (savedWishlist) {
      try {
        const wishlistIds = JSON.parse(savedWishlist);
        console.log('أرقام المنتجات في المفضلة:', wishlistIds); // سجل للتdebug
        
        // هنا يجب جلب المنتجات من مصدر البيانات الرئيسي
        // حالياً سنستخدم بيانات افتراضية للاختبار
        loadWishlistProducts(wishlistIds);
      } catch (error) {
        console.error('خطأ في تحميل المفضلة:', error);
      }
    }
  }, []);

  // تحميل منتجات المفضلة
  const loadWishlistProducts = (wishlistIds) => {
    // بيانات المنتجات الافتراضية - يجب أن تتطابق مع بيانات Products.js
    const allProducts = [
      {
        id: 1,
        name: "Water Pump (Chargable)",
        price: "Dhs. 48.00",
        originalPrice: "Dhs. 60.00",
        image: "https://images.unsplash.com/photo-1581093458791-8a84191bafba?w=300&h=300&fit=crop",
        description: "High-quality rechargeable water pump",
        brand: "AQUA TECH",
        availability: "In Stock",
        features: ["Rechargeable", "Portable", "High Pressure"]
      },
      {
        id: 2,
        name: "250 ML *12 Bottled Water",
        price: "Dhs. 6.00",
        originalPrice: "Dhs. 7.00",
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop",
        description: "12 bottles of 250ml purified water",
        brand: "PURE WATER",
        availability: "In Stock",
        features: ["Purified", "12 Pack", "250ml each"]
      },
      {
        id: 3,
        name: "Water Filter System",
        price: "Dhs. 89.00",
        originalPrice: "Dhs. 99.00",
        image: "https://images.unsplash.com/photo-1542736667-069246bdbc6d?w=300&h=300&fit=crop",
        description: "Advanced home water filtration system",
        brand: "FILTER PRO",
        availability: "In Stock",
        features: ["5-Stage Filtration", "Easy Installation", "LED Indicator"]
      },
      {
        id: 4,
        name: "1500 ML*6 Bottled Water",
        price: "Dhs. 6.00",
        originalPrice: "Dhs. 8.00",
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop",
        description: "6 bottles of 1500ml purified water",
        brand: "AQUA PURE",
        availability: "In Stock",
        features: ["Purified", "6 Pack", "1.5L each"]
      },
      {
        id: 5,
        name: "500 ML *24 Bottled Water",
        price: "Dhs. 12.00",
        originalPrice: "Dhs. 15.00",
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=300&fit=crop",
        description: "24 bottles of 500ml purified water",
        brand: "FRESH SPRING",
        availability: "In Stock",
        features: ["Purified", "24 Pack", "500ml each"]
      },
      {
        id: 6,
        name: "Water Dispenser",
        price: "Dhs. 120.00",
        originalPrice: "Dhs. 150.00",
        image: "https://images.unsplash.com/photo-1581093458791-8a84191bafba?w=300&h=300&fit=crop",
        description: "Modern water dispenser with hot and cold water options",
        brand: "AQUA COOL",
        availability: "In Stock",
        features: ["Hot & Cold Water", "Child Lock", "Energy Efficient"]
      }
    ];

    // تصفية المنتجات الموجودة في المفضلة
    const wishlistProducts = allProducts.filter(product => 
      wishlistIds.includes(product.id)
    );
    
    console.log('المنتجات في المفضلة:', wishlistProducts); // سجل للتdebug
    setWishlistItems(wishlistProducts);
  };

  // إزالة منتج من المفضلة
  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlistItems.filter(item => item.id !== productId);
    setWishlistItems(updatedWishlist);
    
    // تحديث localStorage
    const updatedWishlistIds = updatedWishlist.map(item => item.id);
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlistIds));
    
    alert('Product removed from wishlist');
  };

  // إضافة إلى سلة التسوق
  const addToCart = (product) => {
    const savedCart = localStorage.getItem('cart');
    let cart = savedCart ? JSON.parse(savedCart) : [];
    
    const productToAdd = {
      ...product,
      quantity: 1,
      addedAt: new Date().toISOString(),
      uniqueId: `${product.id}-${Date.now()}`
    };

    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    let updatedCart;
    if (existingProductIndex !== -1) {
      updatedCart = cart.map((item, index) => 
        index === existingProductIndex 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart = [...cart, productToAdd];
    }

    localStorage.setItem('cart', JSON.stringify(updatedCart));
    alert(`${product.name} added to cart`);
  };

  // إفراغ المفضلة بالكامل
  const clearWishlist = () => {
    setWishlistItems([]);
    localStorage.setItem('wishlist', JSON.stringify([]));
    alert('Wishlist cleared');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* عنوان الصفحة */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">My Wishlist</h1>
          <div className="flex items-center justify-center text-sm text-gray-600">
            <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Wishlist</span>
          </div>
        </div>

        {/* محتوى المفضلة */}
        <div className="max-w-6xl mx-auto bg-white rounded-lg    -md overflow-hidden">
          {/* حالة المفضلة الفارغة */}
          {wishlistItems.length === 0 && (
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
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-700 mb-4">Your Wishlist is Empty!</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                You haven't added any products to your wishlist yet. Start browsing products and add your favorites.
              </p>
              
              {/* أزرار الإجراءات */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/products"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105    -lg hover:   -xl"
                >
                  Browse Products
                </Link>
                <button
                  onClick={clearWishlist}
                  disabled
                  className="bg-gray-300 text-gray-500 px-8 py-3 rounded-lg font-semibold transition-all duration-300 cursor-not-allowed opacity-70"
                >
                  Clear Wishlist
                </button>
              </div>
            </div>
          )}

          {/* المفضلة تحتوي على عناصر */}
          {wishlistItems.length > 0 && (
            <div className="p-6">
              {/* رأس معلومات المفضلة */}
              <div className="mb-6 p-4 bg-pink-50 rounded-lg">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                  <div className="text-lg font-semibold text-pink-800">
                    {wishlistItems.length} {wishlistItems.length === 1 ? 'product' : 'products'} in wishlist
                  </div>
                  <button
                    onClick={clearWishlist}
                    className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Clear Wishlist
                  </button>
                </div>
              </div>

              {/* شبكة عرض المنتجات */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistItems.map((product) => (
                  <div 
                    key={product.id}
                    className="bg-white rounded-xl    -md overflow-hidden border border-gray-200 hover:   -lg transition-all duration-300 group"
                  >
                    {/* صورة المنتج */}
                    <div className="relative w-full aspect-square overflow-hidden bg-gray-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                        }}
                      />
                      
                      {/* زر الإزالة من المفضلة */}
                      <button 
                        className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white text-red-500 rounded-full transition-all duration-300 hover:scale-110    -md"
                        onClick={() => removeFromWishlist(product.id)}
                        title="Remove from wishlist"
                      >
                        <svg 
                          className="w-5 h-5" 
                          fill="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>

                      {/* العلامة التجارية */}
                      {product.brand && (
                        <div className="absolute top-3 left-3">
                          <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
                            {product.brand}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* معلومات المنتج */}
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">
                        {product.name}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {product.description}
                      </p>

                      {/* السعر */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-xl font-bold text-gray-800">
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>

                      {/* حالة التوفر */}
                      <div className="mb-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          product.availability === 'In Stock' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.availability}
                        </span>
                      </div>

                      {/* أزرار الإجراءات */}
                      <div className="flex gap-2">
                        <button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                          onClick={() => addToCart(product)}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          Add to Cart
                        </button>
                        
                        <button 
                          className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
                          onClick={() => removeFromWishlist(product.id)}
                          title="Remove from wishlist"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* قسم الاستمرار في التسوق */}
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
                    
                    <Link
                      to="/cart"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      View Cart
                    </Link>
                  </div>
                  
                  <div className="text-center md:text-right">
                    <p className="text-gray-600 mb-2">
                      You have {wishlistItems.length} products in wishlist
                    </p>
                    <button
                      onClick={clearWishlist}
                      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
                    >
                      Clear Wishlist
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

export default Wishlist;