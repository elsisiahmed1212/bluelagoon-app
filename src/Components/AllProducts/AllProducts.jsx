import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import c1 from '../../../src/assets/1.png';
import c2 from '../../../src/assets/2.png';
import c3 from '../../../src/assets/3.png';

// المكون الرئيسي لعرض جميع المنتجات
const AllProducts = () => {
  // حالة تخزين قائمة المنتجات - باستخدام الصور المحلية
  const [products] = useState([
    {
      id: 1,
      name: "Water Pump (Chargable)",
      price: "Dhs. 48.00",
      originalPrice: "Dhs. 60.00",
      image: c1,
      description: "High-quality rechargeable water pump designed for efficient water transfer and distribution.",
      brand: "AQUA TECH",
      availability: "In Stock",
      features: ["Rechargeable", "Portable", "High Pressure"],
      category: "Pumps",
      rating: 4.5,
      reviews: 128,
      isNew: true,
      isSale: true
    },
    {
      id: 2,
      name: "250 ML *12 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 7.00",
      image: c2,
      description: "12 bottles of 250ml purified water. Perfect for daily hydration.",
      brand: "PURE WATER",
      availability: "In Stock",
      features: ["Purified", "12 Pack", "250ml each"],
      category: "Bottled Water",
      rating: 4.3,
      reviews: 256,
      isNew: false,
      isSale: true
    },
    {
      id: 3,
      name: "330 ML *12 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 7.00",
      image: c1,
      description: "12 bottles of 330ml purified water from natural springs.",
      brand: "BLUE LAGOON",
      availability: "In Stock",
      features: ["Purified", "12 Pack", "330ml each"],
      category: "Bottled Water",
      rating: 4.2,
      reviews: 189,
      isNew: false,
      isSale: true
    },
    {
      id: 4,
      name: "1500 ML*6 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 8.00",
      image: c3,
      description: "6 bottles of 1500ml purified water. Ideal for family use.",
      brand: "AQUA PURE",
      availability: "In Stock",
      features: ["Purified", "6 Pack", "1.5L each"],
      category: "Bottled Water",
      rating: 4.4,
      reviews: 167,
      isNew: true,
      isSale: true
    },
    {
      id: 5,
      name: "500 ML *24 Bottled Water",
      price: "Dhs. 12.00",
      originalPrice: "Dhs. 15.00",
      image: c2,
      description: "24 bottles of 500ml purified water. Great value pack.",
      brand: "FRESH SPRING",
      availability: "In Stock",
      features: ["Purified", "24 Pack", "500ml each"],
      category: "Bottled Water",
      rating: 4.6,
      reviews: 342,
      isNew: false,
      isSale: true
    },
    {
      id: 6,
      name: "Water Filter System",
      price: "Dhs. 89.00",
      originalPrice: "Dhs. 99.00",
      image: c1,
      description: "Advanced 5-stage home water filtration system.",
      brand: "FILTER PRO",
      availability: "In Stock",
      features: ["5-Stage Filtration", "Easy Installation", "LED Indicator"],
      category: "Filtration Systems",
      rating: 4.8,
      reviews: 94,
      isNew: true,
      isSale: true
    },
    {
      id: 7,
      name: "Water Dispenser",
      price: "Dhs. 120.00",
      originalPrice: "Dhs. 150.00",
      image: c3,
      description: "Modern water dispenser with hot and cold water options.",
      brand: "AQUA COOL",
      availability: "In Stock",
      features: ["Hot & Cold Water", "Child Lock", "Energy Efficient"],
      category: "Dispensers",
      rating: 4.4,
      reviews: 178,
      isNew: true,
      isSale: true
    },
    {
      id: 8,
      name: "Water Testing Kit",
      price: "Dhs. 25.00",
      originalPrice: "Dhs. 35.00",
      image: c2,
      description: "Complete water testing kit for home use.",
      brand: "TEST PRO",
      availability: "In Stock",
      features: ["Easy to Use", "Accurate Results", "Multiple Tests"],
      category: "Testing Kits",
      rating: 4.1,
      reviews: 203,
      isNew: false,
      isSale: true
    }
  ]);

  // حالات التطبيق
  const [filteredProducts, setFilteredProducts] = useState(products); // المنتجات بعد التصفية
  const [selectedCategory, setSelectedCategory] = useState('All'); // التصنيف المحدد

  // تحميل المفضلة والمشتريات من localStorage
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // حفظ المفضلة والمشتريات في localStorage عند أي تغيير
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // قائمة التصنيفات المتاحة
  const categories = ['All', 'Pumps', 'Bottled Water', 'Filtration Systems', 'Dispensers', 'Testing Kits'];

  // دالة تصفية المنتجات حسب التصنيف
  const filterProducts = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      // عرض جميع المنتجات
      setFilteredProducts(products);
    } else {
      // تصفية المنتجات حسب التصنيف المحدد
      setFilteredProducts(products.filter(product => product.category === category));
    }
  };

  // إنشاء معرف فريد للمنتج في السلة
  const getProductUniqueId = (product) => {
    return `${product.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  };

  // التحقق من وجود المنتج في المفضلة
  const isProductInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  // التحقق من وجود المنتج في السلة
  const isProductInCart = (productId) => {
    return cart.some(item => item.id === productId);
  };

  // تبديل المفضلة
  const toggleWishlist = (productId, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    let updatedWishlist;
    if (isProductInWishlist(productId)) {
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

  // إضافة إلى السلة
  const addToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const productToAdd = {
      ...product,
      quantity: 1,
      addedAt: new Date().toISOString(),
      uniqueId: getProductUniqueId(product) // إضافة معرف فريد
    };

    // التحقق إذا كان المنتج موجود بالفعل في السلة
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    let updatedCart;
    if (existingProductIndex !== -1) {
      // تحديث الكمية إذا المنتج موجود
      updatedCart = cart.map((item, index) => 
        index === existingProductIndex 
          ? { 
              ...item, 
              quantity: item.quantity + 1,
              addedAt: new Date().toISOString(), // تحديث الطابع الزمني
              uniqueId: getProductUniqueId(product) // تحديث المعرف الفريد
            }
          : item
      );
    } else {
      // إضافة منتج جديد
      updatedCart = [...cart, productToAdd];
    }

    setCart(updatedCart);
    alert(`${product.name} added to cart`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        
        {/* عنوان الصفحة الرئيسي */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Water Products</h1>
        </div>

        {/* قسم التصنيفات - أزرار التصفية */}
        <div className="bg-white rounded-lg  p-6 mb-8">
          <div className="flex justify-center">
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => filterProducts(category)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white '
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* عداد المنتجات المعروضة */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} water products
          </p>
        </div>

        {/* شبكة عرض المنتجات */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredProducts.map(product => (
              <Link 
                key={product.id} 
                to={`/productdetails`}
                state={{ product }}
                className="block"
              >
                {/* كارد المنتج */}
                <div className="bg-white rounded-xl  overflow-hidden  transition-all duration-500 group border border-gray-100 h-full flex flex-col">
                  
                  {/* قسم الصورة */}
                  <div className="relative w-full aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* علامات المنتج (جديد - عرض) */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      {product.isNew && (
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold ">
                          NEW
                        </span>
                      )}
                      {product.isSale && (
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold ">
                          SALE
                        </span>
                      )}
                    </div>

                    {/* العلامة التجارية */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
                        {product.brand}
                      </span>
                    </div>

                    {/* زر الإعجاب (المفضلة) */}
                    <button 
                      className={`absolute bottom-3 right-3 p-2 rounded-full transition-all duration-300 hover:scale-110 ${
                        isProductInWishlist(product.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/90 hover:bg-white text-gray-600'
                      }`}
                      onClick={(e) => toggleWishlist(product.id, e)}
                    >
                      <svg 
                        className="w-5 h-5" 
                        fill={isProductInWishlist(product.id) ? "currentColor" : "none"} 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>

                  {/* قسم معلومات المنتج */}
                  <div className="p-4 flex-1 flex flex-col">
                    {/* تصنيف المنتج */}
                    <div className="mb-3">
                      <span className="text-sm text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
                        {product.category}
                      </span>
                    </div>
                    
                    {/* اسم المنتج */}
                    <h3 className="font-bold text-lg text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 flex-1">
                      {product.name}
                    </h3>

                    {/* سعر المنتج */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-2xl font-bold text-gray-800">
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
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        {product.availability}
                      </span>
                    </div>

                    {/* زر إضافة للسلة */}
                    <button 
                      className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 mt-auto ${
                        isProductInCart(product.id)
                          ? 'bg-green-600 hover:bg-green-700 text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                      onClick={(e) => addToCart(product, e)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      {isProductInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          // حالة عدم وجود منتجات بعد التصفية
          <div className="text-center py-16 bg-white rounded-xl ">
            <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Water Products Found</h3>
            <p className="text-gray-500 mb-6">Try selecting a different category</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setFilteredProducts(products);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Show All Products
            </button>
          </div>
        )}

        {/* ترقيم الصفحات */}
        <div className="flex justify-center gap-2">
          {[1, 2, 3].map(page => (
            <button
              key={page}
              className={`w-10 h-10 rounded-lg font-semibold transition-all duration-300 ${
                page === 1
                  ? 'bg-blue-600 text-white '
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllProducts;