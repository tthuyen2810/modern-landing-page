"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Nguyễn Minh Anh",
    role: "Designer",
    content:
      "Giao diện rất đẹp, dễ dùng và giúp tôi tạo landing page nhanh hơn rất nhiều.",
  },
  {
    name: "Trần Quốc Bảo",
    role: "Marketing",
    content:
      "Hiệu ứng mượt, bố cục hiện đại, rất phù hợp cho website giới thiệu sản phẩm.",
  },
  {
    name: "Lê Thanh Hà",
    role: "Developer",
    content:
      "Code rõ ràng, chia component tốt và dễ mở rộng cho các dự án sau này.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-gray-50 py-24 transition-colors duration-300 dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
            Khách hàng nói gì
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Một vài phản hồi tích cực từ người dùng về sản phẩm của chúng tôi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-gray-700 dark:bg-gray-900"
            >
              <div className="mb-4 flex gap-1 text-yellow-500">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
              </div>

              <p className="mb-6 text-gray-600 dark:text-gray-400">
                “{item.content}”
              </p>

              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}