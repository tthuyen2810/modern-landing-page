"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gray-50 pb-20 pt-32 transition-colors duration-300 dark:bg-gray-950 lg:pb-32 lg:pt-44"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
            Phiên bản mới đã ra mắt
          </div>

          <h1 className="mb-6 text-5xl font-extrabold leading-tight text-gray-900 dark:text-white lg:text-7xl">
            Xây dựng website
            <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              hiện đại
            </span>
          </h1>

          <p className="mb-8 max-w-xl text-lg text-gray-600 dark:text-gray-400">
            Landing page chuyên nghiệp, giao diện đẹp, tối ưu hiển thị trên mọi
            thiết bị và dễ dàng tùy chỉnh theo nhu cầu của bạn.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-8 py-4 text-lg font-semibold text-white transition hover:scale-105 hover:bg-indigo-700">
              Dùng thử ngay <ArrowRight size={20} />
            </button>

            <button className="flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-4 text-lg font-semibold text-gray-900 transition hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700">
              <PlayCircle size={20} />
              Xem video
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-gray-200 shadow-2xl dark:border-gray-800">
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop"
              alt="Dashboard preview"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <div className="absolute -right-6 -bottom-6 -z-10 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl"></div>
          <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
}