import React, { useState } from 'react'
import logof from '../../../src/assets/brand.webp'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  // حالة فتح/إغلاق القائمة في الجوال
  const [openNav, setOpenNav] = useState(false)
  // عدد المنتجات في السلة - يمكن ربطه بالحالة الفعلية لاحقاً
  const [cartItems] = useState(3)

  return (
    <nav className="bg-white py-2 text-black relative ">
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* الشعار مع تأثيرات تفاعلية */}
        <div className="logo group relative">
          <img
            src={logof}
            alt="Logo"
            className="w-10 h-10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover: -xl group-hover: -blue-300/50 rounded-lg"
          />
          {/* تأثير تموج الماء */}
          <div className="absolute inset-0 rounded-lg bg-linear-to-r from-blue-200/0 via-blue-400/30 to-blue-200/0 opacity-0 group-hover:opacity-100 transition-all duration-1000 group-hover:animate-pulse"></div>
        </div>

        {/* قائمة سطح المكتب - تظهر في الشاشات المتوسطة فما فوق */}
        <div className="hidden md:flex items-center gap-6">
          {/* روابط التنقل الرئيسية */}
          <ul className="flex space-x-4">
            <li className="cursor-pointer group relative">
              <NavLink
                to={''}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg transition-all duration-500 group-hover:text-blue-600 font-medium relative text-sm ${isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                  }`
                }
              >
                Home
                {/* خط تأثير الماء */}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500 group-hover: -lg group-hover: -blue-400/50 rounded-full"></div>
              </NavLink>
            </li>

            <li className="cursor-pointer group relative">
              <NavLink
                to={'ourstory'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg transition-all duration-500 group-hover:text-blue-600 font-medium relative text-sm ${isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                  }`
                }
              >
                Our Story
                {/* خط تأثير الماء */}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500 group-hover: -lg group-hover: -blue-400/50 rounded-full"></div>
              </NavLink>
            </li>

            <li className="cursor-pointer group relative">
              <NavLink
                to={'AllProducts'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg transition-all duration-500 group-hover:text-blue-600 font-medium relative text-sm ${isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                  }`
                }
              >
                Products
                {/* خط تأثير الماء */}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500 group-hover: -lg group-hover: -blue-400/50 rounded-full"></div>
              </NavLink>
            </li>
            <li className="cursor-pointer group relative">
              <NavLink
                to={'wishlist'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg transition-all duration-500 group-hover:text-blue-600 font-medium relative text-sm ${isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                  }`
                }
              >
                Wish List
                {/* خط تأثير الماء */}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-linear-to-r from-blue-400 to-cyan-400 group-hover:w-full transition-all duration-500 group-hover: -lg group-hover: -blue-400/50 rounded-full"></div>
              </NavLink>
            </li>
          </ul>

          {/* أيقونة سلة المشتريات */}
          <Link to={'Cart'} className="cursor-pointer group relative">
            <div className="px-3 py-2 flex items-center justify-center rounded-full bg-transparent border-2 border-amber-400 group-hover:bg-linear-to-r group-hover:from-amber-400 group-hover:to-orange-400 transition-all duration-500 group-hover:scale-105 group-hover: -lg group-hover: -amber-400/30 relative">
              {/* أيقونة السلة */}
              <svg
                className="w-5 h-5 text-amber-600 group-hover:text-white transition-colors duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              {/* عداد المنتجات في السلة */}
              {cartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse text-[10px]">
                  {cartItems}
                </span>
              )}

              {/* تأثير التموج */}
              <div className="absolute inset-0 rounded-full bg-amber-400/0 group-hover:bg-amber-400/10 animate-ping duration-1000"></div>
            </div>
          </Link>

          {/* أزرار تسجيل الدخول والتسجيل */}
          <ul className="flex space-x-3">
            {/* زر تسجيل الدخول */}
            <Link to={'Login'} className="cursor-pointer group relative">
              <div className="px-4 py-2 flex items-center justify-center rounded-full bg-transparent border-2 border-blue-400 group-hover:bg-linear-to-r group-hover:from-blue-400 group-hover:to-cyan-400 transition-all duration-500 group-hover:scale-105 group-hover: -lg group-hover: -blue-400/30">
                <span className="text-blue-600 group-hover:text-white font-semibold transition-colors duration-500 text-sm">
                  Login
                </span>
                {/* تأثير التموج */}
                <div className="absolute inset-0 rounded-full bg-blue-400/0 group-hover:bg-blue-400/10 animate-ping duration-1000"></div>
              </div>
            </Link>

            {/* زر إنشاء حساب جديد */}
            <Link to={'Signup'} className="cursor-pointer group relative">
              <div className="px-4 py-2 flex items-center justify-center rounded-full bg-linear-to-r from-blue-400 to-cyan-400 group-hover:from-blue-500 group-hover:to-cyan-500 transition-all duration-500 group-hover:scale-105 group-hover: -lg group-hover: -blue-400/50">
                <span className="text-white font-semibold transition-colors duration-500 text-sm">
                  Sing up
                </span>
                {/* تأثير التموج */}
                <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/10 animate-ping duration-1000"></div>
              </div>
            </Link>
          </ul>
        </div>

        {/* زر القائمة للجوال - يظهر في الشاشات الصغيرة */}
        <button
          onClick={() => setOpenNav(!openNav)}
          className="md:hidden bg-linear-to-r from-blue-400 to-cyan-400 text-white px-3 py-1.5 rounded-lg  -md hover: -lg hover:scale-105 transition-all duration-500 relative overflow-hidden group flex items-center gap-2 text-sm"
        >
          {openNav ? 'Close' : 'Menu'}

          {/* عداد السلة للجوال */}
          {cartItems > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse text-[10px]">
              {cartItems}
            </span>
          )}

          {/* تأثير الخلفية */}
          <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </button>
      </div>

      {/* القائمة المنسدلة للجوال */}
      {openNav && (
        <div className="absolute top-full left-0 w-full bg-linear-to-br from-white via-blue-50 to-cyan-50/80 p-4 flex flex-col gap-3 md:hidden z-50  -2xl border-t border-blue-200/60 backdrop-blur-lg animate-slideIn">

          {/* روابط التنقل للجوال */}
          <ul className="flex flex-col gap-2 text-center">
            <li className="group">
              <NavLink
                to={''}
                onClick={() => setOpenNav(false)}
                className="block py-3 px-4 rounded-xl bg-white/90 backdrop-blur-sm group-hover:bg-linear-to-r group-hover:from-blue-500/10 group-hover:to-cyan-500/10 group-hover:text-blue-700 transition-all duration-500 border border-blue-100/50 group-hover:border-blue-300/70  -md group-hover: -lg relative font-medium text-sm"
              >
                Home
                {/* خط تأثير الماء للجوال */}
                <div className="absolute bottom-1.5 left-1/4 w-0 h-1 bg-linear-to-r from-blue-500 to-cyan-500 group-hover:w-1/2 transition-all duration-500 rounded-full"></div>
              </NavLink>
            </li>

            <li className="group">
              <NavLink
                to={'ourstory'}
                onClick={() => setOpenNav(false)}
                className="block py-3 px-4 rounded-xl bg-white/90 backdrop-blur-sm group-hover:bg-linear-to-r group-hover:from-blue-500/10 group-hover:to-cyan-500/10 group-hover:text-blue-700 transition-all duration-500 border border-blue-100/50 group-hover:border-blue-300/70  -md group-hover: -lg relative font-medium text-sm"
              >
                Our Story
                {/* خط تأثير الماء للجوال */}
                <div className="absolute bottom-1.5 left-1/4 w-0 h-1 bg-linear-to-r from-blue-500 to-cyan-500 group-hover:w-1/2 transition-all duration-500 rounded-full"></div>
              </NavLink>
            </li>

            <li className="group">
              <NavLink
                to={'AllProducts'}
                onClick={() => setOpenNav(false)}
                className="block py-3 px-4 rounded-xl bg-white/90 backdrop-blur-sm group-hover:bg-linear-to-r group-hover:from-blue-500/10 group-hover:to-cyan-500/10 group-hover:text-blue-700 transition-all duration-500 border border-blue-100/50 group-hover:border-blue-300/70  -md group-hover: -lg relative font-medium text-sm"
              >
                Products
                {/* خط تأثير الماء للجوال */}
                <div className="absolute bottom-1.5 left-1/4 w-0 h-1 bg-linear-to-r from-blue-500 to-cyan-500 group-hover:w-1/2 transition-all duration-500 rounded-full"></div>
              </NavLink>
            </li>
            <li className="group">
              <NavLink
                to={'wishlist'}
                onClick={() => setOpenNav(false)}
                className="block py-3 px-4 rounded-xl bg-white/90 backdrop-blur-sm group-hover:bg-linear-to-r group-hover:from-blue-500/10 group-hover:to-cyan-500/10 group-hover:text-blue-700 transition-all duration-500 border border-blue-100/50 group-hover:border-blue-300/70  -md group-hover: -lg relative font-medium text-sm"
              >
                Wish List
                {/* خط تأثير الماء للجوال */}
                <div className="absolute bottom-1.5 left-1/4 w-0 h-1 bg-linear-to-r from-blue-500 to-cyan-500 group-hover:w-1/2 transition-all duration-500 rounded-full"></div>
              </NavLink>
            </li>

            {/* سلة المشتريات للجوال */}
            <li className="group">
              <Link
                to={'Cart'}
                onClick={() => setOpenNav(false)}
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/90 backdrop-blur-sm group-hover:bg-linear-to-r group-hover:from-amber-500/10 group-hover:to-orange-500/10 group-hover:text-amber-700 transition-all duration-500 border border-amber-100/50 group-hover:border-amber-300/70  -md group-hover: -lg relative font-medium text-sm"
              >
                <svg
                  className="w-4 h-4 text-amber-600 group-hover:text-amber-700 transition-colors duration-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                Shopping Cart
                {cartItems > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center animate-pulse text-[10px]">
                    {cartItems}
                  </span>
                )}
                {/* خط تأثير الماء للجوال */}
                <div className="absolute bottom-1.5 left-1/4 w-0 h-1 bg-linear-to-r from-amber-500 to-orange-500 group-hover:w-1/2 transition-all duration-500 rounded-full"></div>
              </Link>
            </li>
          </ul>

          {/* أزرار التسجيل للجوال */}
          <div className="flex flex-col gap-2 mt-2">
            {/* زر تسجيل الدخول للجوال */}
            <div className="cursor-pointer group relative">
              <Link to={'Login'} onClick={() => setOpenNav(false)} className="block w-full">
                <div className="w-full py-2.5 flex items-center justify-center rounded-xl bg-white/95 border-2 border-blue-500/80 group-hover:bg-linear-to-r group-hover:from-blue-500 group-hover:to-cyan-500 transition-all duration-500 group-hover:scale-[1.02] group-hover: -lg group-hover: -blue-400/40 backdrop-blur-sm">
                  <span className="text-blue-600 group-hover:text-white font-semibold transition-colors duration-500 text-sm">
                    Login
                  </span>
                  {/* تأثير التموج */}
                  <div className="absolute inset-0 rounded-xl bg-blue-400/0 group-hover:bg-blue-400/10 animate-ping duration-1000"></div>
                </div>
              </Link>
            </div>

            {/* زر إنشاء حساب للجوال */}
            <div className="cursor-pointer group relative">
              <Link to={'Signup'} onClick={() => setOpenNav(false)} className="block w-full">
                <div className="w-full py-2.5 flex items-center justify-center rounded-xl bg-linear-to-r from-blue-500 to-cyan-500 group-hover:from-blue-600 group-hover:to-cyan-600 transition-all duration-500 group-hover:scale-[1.02] group-hover: -xl group-hover: -blue-400/50 backdrop-blur-sm">
                  <span className="text-white font-semibold transition-colors duration-500 text-sm">
                    Sing up
                  </span>
                  {/* تأثير التموج */}
                  <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 animate-ping duration-1000"></div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}