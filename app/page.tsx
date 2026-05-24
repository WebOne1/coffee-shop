"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { FaInstagram, FaFacebookF } from "react-icons/fa";
import { MdEmail } from "react-icons/md";


export default function Home() {

  const slides = [
  {
    title: {
      sr: "Premium kafa",
      en: "Premium Coffee",
      de: "Premium Kaffee",
      it: "Caffè Premium",
      es: "Café Premium",
      fr: "Café Premium",
    },

    text: {
      sr: "Bogata aroma i pažljivo birana zrna za savršen početak dana.",
      en: "Rich aroma and carefully selected beans for a perfect start.",
      de: "Reiches Aroma und sorgfältig ausgewählte Bohnen.",
      it: "Aroma ricca e chicchi selezionati.",
      es: "Aroma intensa y granos seleccionados.",
      fr: "Arôme riche et grains soigneusement sélectionnés.",
    },

    image: "/images/coffee.jpg",
  },

  {
    title: {
      sr: "Prirodni šećer",
      en: "Natural Sugar",
      de: "Natürlicher Zucker",
      it: "Zucchero Naturale",
      es: "Azúcar Natural",
      fr: "Sucre Naturel",
    },

    text: {
      sr: "Braon sugar i prirodni zaslađivači za pun ukus.",
      en: "Brown sugar and natural sweeteners.",
      de: "Brauner Zucker und natürliche Süßstoffe.",
      it: "Zucchero di canna e dolcificanti naturali.",
      es: "Azúcar moreno y edulcorantes naturales.",
      fr: "Sucre brun et édulcorants naturels.",
    },

    image: "/images/sugar.jpg",
  },

  {
    title: {
      sr: "Čokoladice",
      en: "Chocolate Treats",
      de: "Schokolade",
      it: "Cioccolatini",
      es: "Chocolates",
      fr: "Chocolats",
    },

    text: {
      sr: "Savršen slatki dodatak uz tvoju omiljenu kafu.",
      en: "Perfect sweet companion with your coffee.",
      de: "Perfekte süße Ergänzung zum Kaffee.",
      it: "Perfetto accompagnamento al caffè.",
      es: "Perfecto acompañamiento dulce.",
      fr: "Accompagnement parfait pour le café.",
    },

    image: "/images/chocco.jpg",
  },
];

  const translations = {
  sr: {
    home: "Početna",
    products: "Proizvodi",
    about: "O nama",
    contact: "Kontakt",
    order: "Poruči",
    premium: "PREMIUM PONUDA",
    hero: "Premium kafa za svaki dan",
    heroText:
      "Pažljivo odabrana kafa, prirodni šećer i čokoladice za savršen trenutak uživanja.",
    buy: "Kupi odmah",
    view: "Pogledaj proizvode",
    productsTitle: "Naši proizvodi",

  why: "Zašto mi?",
  q1:"✔ Premium kvalitet",
  q2:"✔ Brza dostava",
  q3:"✔ Provereni dobavljači",

  ready:"Spreman za svoju kafu?",

  whatsapp:
  "Poruči direktno preko WhatsApp-a i mi te kontaktiramo odmah.",
  coffee: "☕ Kafa",
coffeeText: "Premium zrna za savršen ukus i aromu.",

sugar: "🍬 Šećer",
sugarText: "Prirodni i braon sugar za savršen balans ukusa.",

chocolate: "🍫 Čokoladice",
chocolateText: "Slatki dodatak koji savršeno ide uz kafu.",

footer: "Kontakt: Instagram | WhatsApp | Email",
},

  en: {
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    order: "Order",
    premium: "PREMIUM OFFER",
    hero: "Premium coffee every day",
    heroText:
      "Carefully selected coffee, natural sugar and chocolate treats.",
    buy: "Buy now",
    view: "View products",
    productsTitle: "Our products",

why: "Why us?",
q1: "✔ Premium quality",
q2: "✔ Fast delivery",
q3: "✔ Trusted suppliers",

ready: "Ready for your coffee?",
whatsapp:
"Order directly through WhatsApp and we contact you immediately.",
coffee: "☕ Coffee",
coffeeText: "Premium beans for perfect taste and aroma.",

sugar: "🍬 Sugar",
sugarText: "Natural and brown sugar for a perfect balance.",

chocolate: "🍫 Chocolate Treats",
chocolateText: "The perfect sweet addition to your coffee.",

footer: "Contact: Instagram | WhatsApp | Email",
  },

  de: {
    home: "Start",
    products: "Produkte",
    about: "Über uns",
    contact: "Kontakt",
    order: "Bestellen",
    premium: "PREMIUM ANGEBOT",
    hero: "Premium Kaffee für jeden Tag",
    heroText:
      "Sorgfältig ausgewählter Kaffee.",
    buy: "Jetzt kaufen",
    view: "Produkte ansehen",
    productsTitle: "Unsere Produkte",

why: "Warum wir?",
q1: "✔ Premium Qualität",
q2: "✔ Schnelle Lieferung",
q3: "✔ Geprüfte Lieferanten",

ready: "Bereit für deinen Kaffee?",
whatsapp:
"Bestelle direkt über WhatsApp.",
coffee: "☕ Kaffee",
coffeeText: "Premiumbohnen für perfekten Geschmack und Aroma.",

sugar: "🍬 Zucker",
sugarText: "Natürlicher und brauner Zucker für perfekte Balance.",

chocolate: "🍫 Schokolade",
chocolateText: "Die perfekte süße Ergänzung zum Kaffee.",

footer: "Kontakt: Instagram | WhatsApp | Email",
  },

  it: {
    home: "Home",
    products: "Prodotti",
    about: "Chi siamo",
    contact: "Contatto",
    order: "Ordina",
    premium: "OFFERTA PREMIUM",
    hero: "Caffè premium ogni giorno",
    heroText:
      "Caffè selezionato con cura.",
    buy: "Acquista",
    view: "Visualizza prodotti",
    productsTitle: "I nostri prodotti",

why: "Perché noi?",
q1: "✔ Qualità premium",
q2: "✔ Consegna veloce",
q3: "✔ Fornitori affidabili",

ready: "Pronto per il tuo caffè?",
whatsapp:
"Ordina direttamente tramite WhatsApp e ti contatteremo subito.",
coffee: "☕ Caffè",
coffeeText: "Chicchi premium per un gusto e aroma perfetti.",

sugar: "🍬 Zucchero",
sugarText: "Zucchero naturale e di canna per un equilibrio perfetto.",

chocolate: "🍫 Cioccolatini",
chocolateText: "Il perfetto accompagnamento dolce per il tuo caffè.",

footer: "Contatto: Instagram | WhatsApp | Email",
  },

  es: {
    home: "Inicio",
    products: "Productos",
    about: "Nosotros",
    contact: "Contacto",
    order: "Ordenar",
    premium: "OFERTA PREMIUM",
    hero: "Café premium cada día",
    heroText:
      "Café cuidadosamente seleccionado.",
    buy: "Comprar",
    view: "Ver productos",
    productsTitle: "Nuestros productos",

why: "¿Por qué nosotros?",
q1: "✔ Calidad premium",
q2: "✔ Entrega rápida",
q3: "✔ Proveedores confiables",

ready: "¿Listo para tu café?",
whatsapp:
"Ordena directamente por WhatsApp y te contactaremos de inmediato.",
coffee: "☕ Café",
coffeeText: "Granos premium para un sabor y aroma perfectos.",

sugar: "🍬 Azúcar",
sugarText: "Azúcar natural y moreno para un equilibrio perfecto.",

chocolate: "🍫 Chocolates",
chocolateText: "El complemento dulce perfecto para tu café.",

footer: "Contacto: Instagram | WhatsApp | Email",
  },

  fr: {
    home: "Accueil",
    products: "Produits",
    about: "À propos",
    contact: "Contact",
    order: "Commander",
    premium: "OFFRE PREMIUM",
    hero: "Café premium chaque jour",
    heroText:
      "Café soigneusement sélectionné.",
    buy: "Acheter",
    view: "Voir produits",
    productsTitle: "Nos produits",

why: "Pourquoi nous ?",
q1: "✔ Qualité premium",
q2: "✔ Livraison rapide",
q3: "✔ Fournisseurs fiables",

ready: "Prêt pour votre café ?",
whatsapp:
"Commandez directement via WhatsApp et nous vous contacterons immédiatement.",
coffee: "☕ Café",
coffeeText: "Grains premium pour un goût et un arôme parfaits.",

sugar: "🍬 Sucre",
sugarText: "Sucre naturel et brun pour un équilibre parfait.",

chocolate: "🍫 Chocolats",
chocolateText: "L’accompagnement parfait pour votre café.",

footer: "Contact : Instagram | WhatsApp | Email",
  },
};

const [lang, setLang] = useState("sr");

const t =
translations[lang as keyof typeof translations];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % 3);
  }, 6000);

  return () => clearInterval(interval);
}, []);

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-[#f5efe6]">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-[#f5efe6]/10 backdrop-blur-md z-50 px-8 py-4">

        <div className="max-w-6xl mx-auto flex justify-between items-center">

          {/*<h1 className="text-2xl font-bold text-[#c9a66b] flex items-center gap-3">
  <Image 
    src="/images/logo2.png" 
    alt="AtomicBean Logo" 
    width={70} 
    height={70} 
    className="object-contain"
  />
    AtomicBean
</h1> */}

          <div className="flex gap-8 md:gap-12 text-sm md:text-lg font-medium">

            <a href="#" className="hover:text-[#c9a66b] hover:scale-110 transition-all duration-300">
              {t.home}
            </a>

            <a href="#products" className="hover:text-[#c9a66b] hover:scale-110 transition-all duration-300">
              {t.products}
            </a>

            <a href="#about" className="hover:text-[#c9a66b] hover:scale-110 transition-all duration-300">
              {t.about}
            </a>

            <a href="#contact" className="hover:text-[#c9a66b] hover:scale-110 transition-all duration-300">
              {t.contact}
            </a>

          </div>

          <div className="flex items-center gap-4">

  <div className="flex items-center gap-4 bg-[#1f1f1f] border border-gray-700 rounded-full px-5 py-3">

  <button
    onClick={() => setLang("sr")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="sr"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇷🇸
  </button>

  <button
    onClick={() => setLang("en")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="en"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇬🇧
  </button>

  <button
    onClick={() => setLang("de")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="de"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇩🇪
  </button>

  <button
    onClick={() => setLang("it")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="it"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇮🇹
  </button>

  <button
    onClick={() => setLang("es")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="es"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇪🇸
  </button>

  <button
    onClick={() => setLang("fr")}
    className={`text-xl transition-all duration-200 hover:scale-125 ${
lang==="fr"
? "scale-125 text-[#c9a66b] opacity-100"
: "opacity-40"
}`}
  >
    🇫🇷
  </button>

</div>

  <button className="bg-[#c9a66b] text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
    {t.order}
  </button>

</div>

        </div>

      </nav>


     {/* PREMIUM BANNER */}
<section className="relative mt-20 w-full min-h-[420px] sm:min-h-[500px] md:h-[45vh] overflow-hidden">

  {/* SLIKE SA MEKIM PRELAZOM */}
  {slides.map((slide, i) => (
    <Image
      key={i}
      src={slide.image}
      alt={slide.title.sr}
      fill
      priority
      className={`
        object-cover
        absolute
        transition-all
        duration-[2500ms]
        ease-in-out
        ${current === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}
      `}
    />
  ))}

  {/* overlay */}
  <div className="absolute inset-0 bg-black/35"></div>

  {/* gradient */}
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>

  {/* NOVO: Dodatni gradijent samo za gornju ivicu */}
<div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent h-32"></div>


  {/* TEKST SA ISTIM PRELAZOM */}
<div className="absolute inset-0 flex items-center py-10">

  {slides.map((slide, i) => (

    <div
      key={i}
      className={`
        absolute
        px-8 md:px-20
        max-w-6xl
        w-full
        transition-all
        duration-[2500ms]
        ease-in-out
        flex flex-col md:flex-row items-center gap-8 md:gap-16
        ${current === i ? "opacity-100" : "opacity-0 pointer-events-none"}
      `}
    >

      {/* LEVA STRANA: Veliki logo na baneru */}
      <div className="flex-shrink-0 w-[150px] h-[150px] sm:w-[250px] sm:h-[250px] md:w-[300px] md:h-[300px] relative">
        <Image
          src="/images/logo.png"
          alt="AtomicBean Premium Logo"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* DESNA STRANA: Tekst i dugmići */}
      <div className="flex-1 text-center md:text-left">

        <p className="text-[#c9a66b] uppercase tracking-[6px] text-xs mb-3">
          {t.premium}
        </p>

        <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight min-h-[80px] md:min-h-[120px] flex items-center">
          {slide.title[lang as keyof typeof slide.title]}
        </h2>

        <p className="text-gray-300 text-base md:text-lg mt-5 min-h-[60px]">
          {slide.text[lang as keyof typeof slide.text]}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">

          <button className="bg-[#c9a66b] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition">
            {t.buy}
          </button>

          <button
            onClick={() =>
              document
                .getElementById("products")
                ?.scrollIntoView({
                  behavior: "smooth"
                })
            }
            className="border border-white px-8 py-4 rounded-full"
          >
            {t.view}
          </button>

        </div>

      </div>

    </div>

  ))}

</div>

  {/* indikator */}
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">

    {slides.map((_, i) => (
      <button
        key={i}
        onClick={() => setCurrent(i)}
        className={`transition-all rounded-full ${
          current === i
            ? "w-10 h-2 bg-[#c9a66b]"
            : "w-2 h-2 bg-white/60"
        }`}
      />
    ))}

  </div>

</section>


      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 pt-12 pb-28">

        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          {t.hero}
        </h1>

        <p className="mt-6 text-lg text-gray-300 max-w-xl">
          {t.heroText}
        </p>

        <div className="mt-8 flex gap-4">

          <button className="bg-[#c9a66b] text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
            {t.buy}
          </button>

          <a
            href="#products"
            className="border border-[#c9a66b] px-6 py-3 rounded-full hover:bg-[#c9a66b] hover:text-black transition"
          >
            {t.view}
          </a>

        </div>

      </section>


      {/* PRODUCTS */}
      <section
        id="products"
        className="px-6 py-16 max-w-6xl mx-auto"
      >

        <h2 className="text-3xl font-bold text-center mb-10">
          {t.productsTitle}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-[#1a1a1a] p-6 rounded-2xl hover:scale-105 transition">

            <div className="relative aspect-[3/4] w-full mb-4 overflow-hidden rounded-xl">
  <Image
    src="/images/coffee.jpg"
    fill
    alt="coffee"
    className="object-cover"
  />
</div>

            <h3 className="text-xl font-semibold">
              ☕ {t.coffee}
            </h3>

            <p className="text-gray-400 mt-2">
              {t.coffeeText}
            </p>

          </div>


          <div className="bg-[#1a1a1a] p-6 rounded-2xl hover:scale-105 transition">

            <div className="relative aspect-[3/4] w-full mb-4 overflow-hidden rounded-xl">
  <Image
    src="/images/sugar.jpg"
    fill
    alt="sugar"
    className="object-cover"
  />
</div>

            <h3 className="text-xl font-semibold">
              🍬 {t.sugar}  
            </h3>

            <p className="text-gray-400 mt-2">
              {t.sugarText}
            </p>

          </div>


          <div className="bg-[#161616] p-6 rounded-2xl hover:scale-105 transition">

            <div className="relative aspect-[3/4] w-full mb-4 overflow-hidden rounded-xl">
  <Image
    src="/images/chocco.jpg"
    fill
    alt="chocco"
    className="object-cover"
  />
</div>

            <h3 className="text-xl font-semibold">
              🍫 {t.chocolate}
            </h3>

            <p className="text-gray-400 mt-2">
              {t.chocolateText}
            </p>

          </div>

        </div>

      </section>


      {/* WHY US */}
      <section id="about" className="bg-black py-16 text-center px-6">

        <h2 className="text-3xl font-bold mb-6">
          {t.why}
        </h2>

        <div className="space-y-4 text-lg md:text-2xl font-medium">

  <p className="flex items-center justify-center gap-3">
    <span className="text-[#39ff14] text-2xl">✔</span>
    {t.q1.replace("✔", "")}
  </p>

  <p className="flex items-center justify-center gap-3">
    <span className="text-[#39ff14] text-2xl">✔</span>
    {t.q2.replace("✔", "")}
  </p>

  <p className="flex items-center justify-center gap-3">
    <span className="text-[#39ff14] text-2xl">✔</span>
    {t.q3.replace("✔", "")}
  </p>

</div>

      </section>


      {/* CTA */}
      <section
        id="contact"
        className="px-6 py-20 text-center bg-black"
      >

        <h2 className="text-3xl font-bold mb-4">
          {t.ready}
        </h2>

        <p className="text-gray-400 mb-8">
          {t.whatsapp}
        </p>

        <a
          href="https://wa.me/381600000000"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-black px-8 py-4 rounded-full font-bold inline-block hover:scale-105 transition"
        >
          📲 Poruči preko WhatsApp-a
        </a>

      </section>

      <footer className="bg-[#f5efe6]/10 mt-20 py-14 px-6">

  <div className="max-w-6xl mx-auto">

    <div className="grid md:grid-cols-3 gap-10 items-start">

      {/* LEVO */}
      <div>

        <h3 className="text-[#c9a66b] text-2xl font-bold mb-5">
          AtomicBean D.O.O.
        </h3>

        <div className="space-y-3 text-[#d8c6b0]">

          <p>
            📍 Bulevar Oslobođenja 12,
            Novi Sad, Srbija
          </p>

          <p>
            PIB: 123456789
          </p>

          <p>
            ☎ +381 60 1234567
          </p>

        </div>

      </div>


      {/* SREDINA */}
      <div className="flex flex-col items-center justify-center h-full">

        <h3 className="text-1xl font-normal text-[#424242]">
          
        </h3>

        <p className="text-gray-500 mt-2">
          roVad team @ 2026
        </p>

      </div>


      {/* DESNO */}
<div className="flex justify-center md:justify-end items-center gap-8 h-full">

  <a
    href="https://instagram.com/tvojprofil"
    target="_blank"
    rel="noopener noreferrer"
    className="
      text-white/80
      text-4xl
      hover:text-[#c9a66b]
      hover:scale-125
      transition-all duration-300
    "
  >
    <FaInstagram />
  </a>

  <a
    href="https://facebook.com/tvojprofil"
    target="_blank"
    rel="noopener noreferrer"
    className="
      text-white/80
      text-4xl
      hover:text-[#c9a66b]
      hover:scale-125
      transition-all duration-300
    "
  >
    <FaFacebookF />
  </a>

  <a
    href="mailto:info@atomicbean.rs"
    className="
      text-white/80
      text-4xl
      hover:text-[#c9a66b]
      hover:scale-125
      transition-all duration-300
    "
  >
    <MdEmail />
  </a>

</div>

    </div>

  </div>

</footer> 

    </main>
  );
}