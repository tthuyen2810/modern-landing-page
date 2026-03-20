"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  Layers,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: <Zap size={30} />,
    title: "Tốc độ cao",
    desc: "Tối ưu hiệu suất giúp website tải nhanh và mượt mà hơn.",
  },
  {
    icon: <Shield size={30} />,
    title: "Bảo mật tốt",
    desc: "Đảm bảo an toàn thông tin và trải nghiệm ổn định cho người dùng.",
  },
  {
    icon: <Smartphone size={30} />,
    title: "Responsive",
    desc: "Hiển thị đẹp trên điện thoại, máy tính bảng và máy tính.",
  },
  {
    icon: <Globe size={30} />,
    title: "Dễ triển khai",
    desc: "Kết nối tên miền và xuất bản nhanh chóng chỉ với vài bước.",
  },
  {
    icon: <Layers size={30} />,
    title: "Dễ tùy chỉnh",
    desc: "Thay đổi nội dung, màu sắc và bố cục theo phong cách riêng.",
  },
  {
    icon: <Headphones size={30} />,
    title: "Hỗ trợ tốt",
    desc: "Dễ bảo trì, dễ mở rộng và thuận tiện cho quá trình phát triển.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Features() {
  return (
    <section
      id="features"
      className="bg-white py-24 transition-colors duration-300 dark:bg-gray-900"
    >
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
          Tính năng nổi bật
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
          Bộ giao diện hiện đại, trực quan và thân thiện giúp em hoàn thành bài
          landing page đẹp hơn.
        </p>

        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-left shadow-sm transition hover:-translate-y-2 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-400">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
                {feature.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}