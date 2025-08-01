"use client";
import { useState } from "react";
import Link from "next/link";
import Button from "./Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-background text-dark w-full h-fit border-b border-black">
      <div className="flex py-3 px-6 items-center justify-between">
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className="w-6 h-0.5 bg-black rounded"></span>
          <span className="w-6 h-0.5 bg-black rounded"></span>
          <span className="w-6 h-0.5 bg-black rounded"></span>
        </button>
        <div className="w-full">
          <p className="w-full text-center font-semibold text-[24px]">Sabana Real</p>
        </div>
        {/* Desktop menu */}
        <div className="hidden md:flex w-full items-center justify-end">
          <div className="flex gap-6 mr-[10rem]">
            <Link href="#proyectos">Proyectos</Link>
            <Link href="#testimonios">Testimonios</Link>
            <Link href="#nosotros">Nosotros</Link>
          </div>
          <Button href="/" fullWidth={false} children={"Contáctanos"}/>
        </div>
        {/* Hamburger icon */}
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden flex flex-col gap-3 px-6 pb-4 pt-4 absolute top-14 right-0 left-0 bg-background opacity-90 rounded-xl  animate-fade-in z-50"
          style={{ transition: "all 0.3s" }}
        >
          <Link
            href="/proyectos"
            className="text-lg font-medium hover:text-primary transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Proyectos
          </Link>
          <Link
            href="/testimonios"
            className="text-lg font-medium hover:text-primary transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Testimonios
          </Link>
          <Link
            href="/nosotros"
            className="text-lg font-medium hover:text-primary transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Nosotros
          </Link>
        
            <Button href="/" children={"Contáctanos"}  />
          
        </div>
      )}
    </nav>
  );
}
