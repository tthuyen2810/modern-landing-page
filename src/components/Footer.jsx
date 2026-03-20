"use client";

import { Rocket, Facebook, Instagram, Linkedin, Send } from "lucide-react";
import { Link } from "react-scroll";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-gray-200 bg-gray-50 py-16 transition-colors duration-300 dark:border-gray-800 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Rocket className="text-indigo-600 dark:text-indigo-400" size={28} />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                NextGen
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Landing page hiện đại, đẹp mắt, responsive và dễ nâng cấp.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Điều hướng
            </h3>
            <div className="space-y-3">
              <Link
                to="hero"
                smooth={true}
                duration={500}
                offset={-80}
                className="block cursor-pointer text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                Trang chủ
              </Link>
              <Link
                to="features"
                smooth={true}
                duration={500}
                offset={-80}
                className="block cursor-pointer text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                Tính năng
              </Link>
              <Link
                to="testimonials"
                smooth={true}
                duration={500}
                offset={-80}
                className="block cursor-pointer text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                Khách hàng
              </Link>
              <Link
                to="footer"
                smooth={true}
                duration={500}
                offset={-80}
                className="block cursor-pointer text-gray-600 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                Liên hệ
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Mạng xã hội
            </h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="rounded-full border border-gray-300 p-3 text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="rounded-full border border-gray-300 p-3 text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="rounded-full border border-gray-300 p-3 text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Đăng ký nhận tin
            </h3>
            <p className="mb-4 text-gray-600 dark:text-gray-400">
              Nhập email để nhận thông tin mới nhất.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Nhập email của bạn"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Gửi <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          © 2026 NextGen. All rights reserved.
        </div>
      </div>
    </footer>
  );
}