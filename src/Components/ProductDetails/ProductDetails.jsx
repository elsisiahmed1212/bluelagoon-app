import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import c1 from '../../../src/assets/1.png';
import c2 from '../../../src/assets/2.png';
import c3 from '../../../src/assets/3.png';

const ProductDetails = () => {
  const location = useLocation();
  
  // المنتج الافتراضي مع صور متعددة
  const defaultProduct = {
    id: 1,
    name: "330 ml × 12 Bottled Water",
    price: "Dhs. 6.00",
    originalPrice: "Dhs. 7.00",
    description: "Premium quality bottled water from Blue Lagoon. Perfect for hydration at home, office, or on the go. Pack of 12 bottles, each containing 330ml of pure, refreshing water.",
    brand: "FILTER PRO",
    availability: "In Stock",
    images: [c1, c2, c3, c1, c2]
  };

  // دمج المنتج القادم مع الافتراضي لضمان وجود images
  const product = location.state?.product 
    ? { ...defaultProduct, ...location.state.product, images: location.state.product.images || defaultProduct.images }
    : defaultProduct;

  const [quantity, setQuantity] = useState(1);
  
  // تحميل المفضلة والمشتريات من localStorage عند بداية التطبيق
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // بيانات المنتجات ذات الصلة
  const relatedProducts = [
    {
      id: 2,
      name: "250 ML *12 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 7.00",
      image: c2,
      description: "12 bottles of 250ml purified water"
    },
    {
      id: 3,
      name: "500 ML *24 Bottled Water",
      price: "Dhs. 12.00",
      originalPrice: "Dhs. 15.00",
      image: c3,
      description: "24 bottles of 500ml purified water"
    },
    {
      id: 4,
      name: "1500 ML*6 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 8.00",
      image: c1,
      description: "6 bottles of 1500ml purified water"
    },
    {
      id: 5,
      name: "Water Pump (Chargable)",
      price: "Dhs. 48.00",
      originalPrice: "Dhs. 60.00",
      image: c2,
      description: "High-quality rechargeable water pump"
    }
  ];

  // حفظ المفضلة والمشتريات في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // زيادة الكمية
  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  // تقليل الكمية
  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // إضافة إلى السلة
  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      quantity: quantity,
      addedAt: new Date().toISOString()
    };

    // التحقق إذا كان المنتج موجود بالفعل في السلة
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    let updatedCart;
    if (existingProductIndex !== -1) {
      // تحديث الكمية إذا المنتج موجود
      updatedCart = cart.map((item, index) => 
        index === existingProductIndex 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    } else {
      // إضافة منتج جديد
      updatedCart = [...cart, productToAdd];
    }

    setCart(updatedCart);
    alert(`Added ${quantity} ${product.name} to cart`);
    
    // إعادة تعيين الكمية إلى 1 بعد الإضافة
    setQuantity(1);
  };

  // تبديل المفضلة مع حفظ في localStorage
  const toggleWishlist = (productId) => {
    let updatedWishlist;
    if (wishlist.includes(productId)) {
      // إزالة من المفضلة
      updatedWishlist = wishlist.filter(id => id !== productId);
      setWishlist(updatedWishlist);
      alert('Product removed from wishlist');
    } else {
      // إضافة إلى المفضلة
      updatedWishlist = [...wishlist, productId];
      setWishlist(updatedWishlist);
      alert('Product added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  // اختيار صورة معينة
  const handleImageSelect = (index) => {
    setSelectedImageIndex(index);
  };

  // الصورة التالية
  const handleNextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  // الصورة السابقة
  const handlePrevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  // النقر على منتج ذو صلة
  const handleRelatedProductClick = (relatedProduct) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    alert(`Viewing details for: ${relatedProduct.name}`);
  };

  // إضافة منتج ذو صلة إلى السلة
  const addRelatedToCart = (relatedProduct, e) => {
    e.stopPropagation();
    
    const productToAdd = {
      ...relatedProduct,
      quantity: 1,
      addedAt: new Date().toISOString()
    };

    // التحقق إذا كان المنتج موجود بالفعل في السلة
    const existingProductIndex = cart.findIndex(item => item.id === relatedProduct.id);
    
    let updatedCart;
    if (existingProductIndex !== -1) {
      // تحديث الكمية إذا المنتج موجود
      updatedCart = cart.map((item, index) => 
        index === existingProductIndex 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      // إضافة منتج جديد
      updatedCart = [...cart, productToAdd];
    }

    setCart(updatedCart);
    alert(`${relatedProduct.name} added to cart`);
  };

  // التأكد من أن product.images موجود وليس فارغاً
  const productImages = product.images && product.images.length > 0 ? product.images : [c1];

  return (
    <div className="min-h-screen bg-gray-50 py-4 sm:py-8">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* مسار التنقل */}
        <nav className="mb-6 sm:mb-8">
          <ol className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
            <li>
              <Link to="/home" className="hover:text-blue-600 transition-colors duration-200">
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-1 sm:mx-2 text-gray-400">→</span>
              <span className="text-blue-600 font-medium">Product</span>
            </li>
          </ol>
        </nav>

        {/* القسم الرئيسي للمنتج */}
        <div className="bg-white rounded-xl sm:rounded-2xl   -lg overflow-hidden mb-8 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
            {/* معرض صور المنتج */}
            <div className="flex flex-col">
              {/* الصورة الرئيسية */}
              <div className="relative mb-3 sm:mb-4">
                <div className="w-full h-48 sm:h-64 md:h-80 lg:h-96 bg-linear-to-br from-blue-50 to-cyan-100 rounded-xl sm:rounded-2xl overflow-hidden">
                  <img 
                    src={productImages[selectedImageIndex]} 
                    alt={`${product.name} - Image ${selectedImageIndex + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300"
                  />
                </div>

                {/* أسهم التنقل - تظهر فقط إذا كان هناك أكثر من صورة */}
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 sm:w-10 sm:h-10 rounded-full   -lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 w-8 h-8 sm:w-10 sm:h-10 rounded-full   -lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {/* عداد الصور - يظهر فقط إذا كان هناك أكثر من صورة */}
                {productImages.length > 1 && (
                  <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm">
                    {selectedImageIndex + 1} / {productImages.length}
                  </div>
                )}
              </div>

              {/* معرض الصور المصغرة - يظهر فقط إذا كان هناك أكثر من صورة */}
              {productImages.length > 1 && (
                <div className="flex space-x-2 sm:space-x-3 overflow-x-auto py-1 sm:py-2 scrollbar-hide">
                  {productImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => handleImageSelect(index)}
                      className={`shrink-0 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg sm:rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                        selectedImageIndex === index 
                          ? 'border-blue-500 ring-1 sm:ring-2 ring-blue-200' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <img 
                        src={image} 
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* تفاصيل المنتج */}
            <div className="flex flex-col justify-center">
              <div className="mb-4 sm:mb-6">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {product.name}
                </h1>
                
                {/* قسم السعر */}
                <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                  <span className="text-lg sm:text-xl md:text-2xl font-bold text-green-600">{product.price}</span>
                  <span className="text-base sm:text-lg text-gray-500 line-through">{product.originalPrice}</span>
                  <span className="bg-red-100 text-red-600 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                    Save 14%
                  </span>
                </div>

                {/* التوفر */}
                <div className="flex items-center mb-4 sm:mb-6">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-green-600 font-medium text-sm sm:text-base">Availability: {product.availability}</span>
                </div>

                {/* الوصف */}
                <p className="text-gray-700 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base md:text-lg">
                  {product.description}
                </p>

                {/* قسم الميزات */}
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 text-center">Key Features:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8">
                    <div className="flex items-center bg-green-50 rounded-lg p-2 sm:p-3 md:p-4">
                      <span className="text-green-500 text-lg sm:text-xl mr-2 sm:mr-3">✓</span>
                      <span className="text-gray-700 font-medium text-sm sm:text-base">100% Pure Water</span>
                    </div>
                    <div className="flex items-center bg-green-50 rounded-lg p-2 sm:p-3 md:p-4">
                      <span className="text-green-500 text-lg sm:text-xl mr-2 sm:mr-3">✓</span>
                      <span className="text-gray-700 font-medium text-sm sm:text-base">BPA-Free Bottles</span>
                    </div>
                    <div className="flex items-center bg-green-50 rounded-lg p-2 sm:p-3 md:p-4">
                      <span className="text-green-500 text-lg sm:text-xl mr-2 sm:mr-3">✓</span>
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Advanced Filtration</span>
                    </div>
                    <div className="flex items-center bg-green-50 rounded-lg p-2 sm:p-3 md:p-4">
                      <span className="text-green-500 text-lg sm:text-xl mr-2 sm:mr-3">✓</span>
                      <span className="text-gray-700 font-medium text-sm sm:text-base">Eco-Friendly Packaging</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* الكمية والإجراءات */}
              <div className="space-y-4 sm:space-y-6">
                {/* محدد الكمية */}
                <div className="flex items-center">
                  <span className="text-gray-700 mr-3 sm:mr-4 font-medium text-sm sm:text-base md:text-lg">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={decreaseQuantity}
                      className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors text-sm sm:text-base md:text-lg"
                    >
                      -
                    </button>
                    <span className="px-3 sm:px-4 py-2 sm:py-3 text-gray-800 font-medium min-w-8 sm:min-w-12 text-center text-sm sm:text-base md:text-lg border-l border-r border-gray-300">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      className="px-3 sm:px-4 py-2 sm:py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors text-sm sm:text-base md:text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* أزرار الإجراءات */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-3 sm:py-4 px-4 sm:px-8 rounded-lg sm:rounded-xl transition-all duration-200   -lg hover:  -xl text-sm sm:text-base md:text-lg"
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex-1 border-2 font-semibold py-3 sm:py-4 px-4 sm:px-8 rounded-lg sm:rounded-xl transition-all duration-200 flex items-center justify-center text-sm sm:text-base md:text-lg ${
                      wishlist.includes(product.id)
                        ? 'border-red-500 bg-red-50 text-red-600 hover:bg-red-100'
                        : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50'
                    }`}
                  >
                    <svg 
                      className={`w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 mr-2 ${wishlist.includes(product.id) ? 'text-red-500' : 'text-gray-500'}`} 
                      fill={wishlist.includes(product.id) ? "currentColor" : "none"} 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {wishlist.includes(product.id) ? 'In Wishlist' : 'Wishlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;