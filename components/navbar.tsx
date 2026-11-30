"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/portefolio", label: "Portefólio" },
  { href: "/blog", label: "Blog" },
  { href: "/#metodo", label: "Método" },
  { href: "/#ecossistema", label: "Ecossistema" },
  { href: "/jobs", label: "Vagas" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-4xl"
    >
      <nav className="flex h-14 items-center justify-between rounded-full border border-white/10 bg-noite-2/75 pl-5 pr-2 text-gelo shadow-[0_10px_40px_-10px_rgb(47_91_255/0.35)] backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Starting Point, início">
          <Image src="/logo-symbol.png" alt="" width={117} height={150} className="logo-claro h-7 w-auto" priority />
          <span className="font-semibold tracking-tight">Starting Point</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-bruma lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          ))}
          <Link
            href="/orcamento"
            className="rounded-full bg-eletrico px-5 py-2.5 font-medium text-white transition-shadow hover:shadow-[0_0_24px_rgb(47_91_255/0.8)]"
          >
            Pedir orçamento
          </Link>
        </div>

        <button
          onClick={() => setIsOpen((v) => !v)}
          className="rounded-full p-2.5 lg:hidden"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mt-2 flex flex-col gap-1 rounded-3xl border border-white/10 bg-noite-2/95 p-4 text-lg text-gelo backdrop-blur-xl lg:hidden"
          >
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setIsOpen(false)} className="rounded-xl px-3 py-3">
                {l.label}
              </Link>
            ))}
            <Link
              href="/orcamento"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-eletrico py-3 text-center font-medium text-white"
            >
              Pedir orçamento
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
