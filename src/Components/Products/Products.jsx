import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import c1 from '../../../src/assets/1.png';
import c2 from '../../../src/assets/2.png';
import c3 from '../../../src/assets/3.png';

const Products = () => {
  const navigate = useNavigate();

  // قائمة المنتجات
  const [products] = useState([
    {
      id: 1,
      name: "Water Pump (Chargable)",
      price: "Dhs. 48.00",
      originalPrice: "Dhs. 60.00",
      image: c1,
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
      image: c2,
      description: "12 bottles of 250ml purified water",
      brand: "PURE WATER",
      availability: "In Stock",
      features: ["Purified", "12 Pack", "250ml each"]
    },
    {
      id: 3,
      name: "330 ML *12 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 7.00",
      image: c1,
      description: "12 bottles of 330ml purified water",
      brand: "BLUE LAGOON",
      availability: "In Stock",
      features: ["Purified", "12 Pack", "330ml each"]
    },
    {
      id: 4,
      name: "1500 ML*6 Bottled Water",
      price: "Dhs. 6.00",
      originalPrice: "Dhs. 8.00",
      image: c3,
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
      image: c2,
      description: "24 bottles of 500ml purified water",
      brand: "FRESH SPRING",
      availability: "In Stock",
      features: ["Purified", "24 Pack", "500ml each"]
    },
    {
      id: 6,
      name: "Water Filter System",
      price: "Dhs. 89.00",
      originalPrice: "Dhs. 99.00",
      image: c1,
      description: "Advanced home water filtration system",
      brand: "FILTER PRO",
      availability: "In Stock",
      features: ["5-Stage Filtration", "Easy Installation", "LED Indicator"]
    }
  ]);

  // تحميل القوائم من التخزين المحلي
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);
  const sliderRef = useRef(null);

  // حفظ التغييرات في التخزين المحلي
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // إنشاء معرف فريد للمنتج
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

  // إضافة أو إزالة من المفضلة
  const toggleWishlist = (productId, e) => {
    e.stopPropagation();
    
    let updatedWishlist;
    if (isProductInWishlist(productId)) {
      updatedWishlist = wishlist.filter(id => id !== productId);
      setWishlist(updatedWishlist);
      alert('Product removed from wishlist');
    } else {
      updatedWishlist = [...wishlist, productId];
      setWishlist(updatedWishlist);
      alert('Product added to wishlist');
    }
    
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
  };

  // إضافة المنتج إلى سلة المشتريات - هنا قد تكون المشكلة
  const addToCart = (product, e) => {
    e.stopPropagation();
    
    // إنشاء كائن المنتج مع جميع البيانات
    const productToAdd = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image, // تأكد من أن الصورة مضيفة بشكل صحيح
      description: product.description,
      brand: product.brand,
      availability: product.availability,
      features: product.features,
      quantity: 1,
      addedAt: new Date().toISOString(),
      uniqueId: getProductUniqueId(product)
    };

    // التحقق إذا كان المنتج موجود مسبقاً في السلة
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    let updatedCart;
    if (existingProductIndex !== -1) {
      // زيادة الكمية إذا المنتج موجود
      updatedCart = cart.map((item, index) => 
        index === existingProductIndex 
          ? { 
              ...item, 
              quantity: item.quantity + 1,
              addedAt: new Date().toISOString()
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

  // الانتقال إلى صفحة تفاصيل المنتج
  const handleProductClick = (product) => {
    navigate('/productdetails', {
      state: { product }
    });
  };

  // ضبط عدد الشرائح المعروضة حسب حجم الشاشة
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 768) {
        setSlidesToShow(2);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalSlides = Math.ceil(products.length / slidesToShow);

  // التمرير التلقائي للشرائح
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) =>
        prevSlide === totalSlides - 1 ? 0 : prevSlide + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  // التمرير إلى الشريحة الحالية
  useEffect(() => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.offsetWidth;
      sliderRef.current.scrollTo({
        left: currentSlide * slideWidth,
        behavior: 'smooth'
      });
    }
  }, [currentSlide]);

  // الشريحة التالية
  const nextSlide = () => {
    setCurrentSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
  };

  // الشريحة السابقة
  const prevSlide = () => {
    setCurrentSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
  };

  // الانتقال إلى شريحة محددة
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // تجميع المنتجات في شرائح
  const productSlides = [];
  for (let i = 0; i < products.length; i += slidesToShow) {
    productSlides.push(products.slice(i, i + slidesToShow));
  }

  return (
    <section className="py-6 sm:py-8 md:py-12 lg:py-16 bg-linear-to-br from-blue-50 to-cyan-100">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">
            Our Products
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-2 sm:px-4">
            Discover our premium collection of water products and accessories
          </p>
        </div>

        <div className="relative">
          <button
            onClick={prevSlide}
            className="hidden sm:flex absolute left-1 md:left-2 lg:left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full   -lg items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <svg className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="hidden sm:flex absolute right-1 md:right-2 lg:right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 w-7 h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 rounded-full   -lg items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <svg className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div
            ref={sliderRef}
            className="flex overflow-x-hidden scroll-smooth snap-x snap-mandatory scrollbar-hide"
          >
            {productSlides.map((slideProducts, slideIndex) => (
              <div
                key={slideIndex}
                className="shrink-0 w-full snap-center px-1 sm:px-2"
              >
                <div className={`grid grid-cols-1 ${slidesToShow >= 2 ? 'sm:grid-cols-2' : ''
                  } ${slidesToShow >= 3 ? 'lg:grid-cols-3' : ''
                  } gap-3 sm:gap-4 md:gap-5 lg:gap-6 justify-center`}>
                  {slideProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className="bg-white rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden border border-gray-200 transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:  -lg cursor-pointer group"
                    >
                      <div className="h-32 sm:h-36 md:h-40 lg:h-48 xl:h-56 bg-linear-to-br from-blue-100 to-cyan-200 relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {product.originalPrice && (
                          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-red-500 text-white px-1 sm:px-2 py-1 rounded-full text-xs font-bold">
                            SALE
                          </div>
                        )}
                      </div>

                      <div className="p-3 sm:p-4 md:p-5 lg:p-6">
                        <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-800 mb-1 sm:mb-2 line-clamp-2 min-h-10 sm:min-h-12">
                          {product.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3 md:mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex items-center gap-2 mb-3 sm:mb-4 md:mb-5 lg:mb-6">
                          <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-blue-600">
                            {product.price}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs sm:text-sm text-gray-500 line-through">
                              {product.originalPrice}
                            </span>
                          )}
                        </div>

                        <div className="flex gap-1 sm:gap-2 md:gap-3">
                          <button
                            onClick={(e) => addToCart(product, e)}
                            className={`flex-1 py-1.5 sm:py-2 md:py-3 px-2 sm:px-3 md:px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-1 text-xs sm:text-sm font-medium hover:  -lg ${
                              isProductInCart(product.id)
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-blue-600 hover:bg-blue-700 text-white'
                            }`}
                          >
                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <span className="hidden xs:inline">
                              {isProductInCart(product.id) ? 'Added to Cart' : 'Add to Cart'}
                            </span>
                            <span className="xs:hidden">
                              {isProductInCart(product.id) ? 'Added' : 'Add'}
                            </span>
                          </button>

                          <button
                            onClick={(e) => toggleWishlist(product.id, e)}
                            className={`p-1.5 sm:p-2 md:p-3 rounded-lg border-2 transition-all duration-200 ${
                              isProductInWishlist(product.id)
                                ? 'bg-red-50 border-red-300 text-red-500'
                                : 'bg-gray-50 border-gray-300 text-gray-500 hover:bg-gray-100'
                            }`}
                          >
                            <svg 
                              className="w-3 h-3 sm:w-4 sm:h-4" 
                              fill={isProductInWishlist(product.id) ? "currentColor" : "none"} 
                              stroke="currentColor" 
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-1 sm:gap-2 mt-4 sm:mt-6 md:mt-8">
            {productSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-blue-600 w-3 sm:w-4 md:w-6'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-6 sm:mt-8 md:mt-10 lg:mt-12">
          <Link to={'/AllProducts'}>
            <button className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold py-2 sm:py-3 md:py-4 px-6 sm:px-8 md:px-12 rounded-lg transition-all duration-200 transform hover:scale-105   -lg hover:  -xl text-xs sm:text-sm md:text-base">
              View All Products
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Products;