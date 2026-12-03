"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Category } from "@/data/gallery";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[24rem]"
    >
      <Link
        href={category.href}
        className="group relative block min-h-[24rem] overflow-hidden rounded-lg border border-white/10 bg-stone shadow-2xl"
      >
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-sand/40 bg-night/40 text-sand backdrop-blur">
            <ArrowUpRight size={18} />
          </div>
          <h3 className="font-display text-3xl leading-none text-salt sm:text-4xl">{category.title}</h3>
          <p className="mt-3 text-sm leading-6 text-salt/75">{category.text}</p>
        </div>
      </Link>
    </motion.div>
  );
}
