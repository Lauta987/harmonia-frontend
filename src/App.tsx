import { useEffect, useState } from "react";
import type { Product } from "./types/Product";
import { getFeaturedProducts, getProducts } from "./services/productService";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import AromaModal from "./components/AromaModal";
import CartButton from "./components/CartButton";
import CartDrawer from "./components/CartDrawer";
import CatalogFilters from "./components/CatalogFilters";

import logo from "./assets/logo.webp";
import heroSummerDesktop from "./assets/hero-summer-desktop.webp";
import heroSummerCompact from "./assets/hero-summer-compact.webp";
import heroSummerMobile from "./assets/hero-summer-mobile.webp";
import SummerSun from "./components/SummerSun";
import cursoVelas from "./assets/cursoVelas.png";

import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaEnvelope
} from "react-icons/fa";

import {
  Leaf,
  HeartHandshake,
  Truck,
  Tag,
  BookOpen,
  PlayCircle,
  Monitor,
  Users,
  Gift,
  MessageCircle,
  ShoppingBag,
  ArrowRight
} from "lucide-react";

import aromaFrutales from "./assets/aromaFrutales.webp";
import aromaIntensos from "./assets/aromaIntensos.webp";
import aromaDulces from "./assets/aromaDulces.webp";
import aromaFlorales from "./assets/aromaFlorales.webp";

import VelaOsito1 from "./assets/VelaOsito1.png";
import VelaOsito2 from "./assets/VelaOsito2.png";
import VelaOsito3 from "./assets/VelaOsito3.png";

import VelaMacarron1 from "./assets/VelaMacarron1.png";
import VelaMacarron2 from "./assets/VelaMacarron2.png";
import VelaMacarron3 from "./assets/VelaMacarron3.png";

import VelaFrutilla1 from "./assets/VelaFrutilla1.png";
import VelaFrutilla2 from "./assets/VelaFrutilla2.png";
import VelaFrutilla3 from "./assets/VelaFrutilla3.png";

import VelaMinicircul1 from "./assets/VelaMinicircul1.png";
import VelaMinicircul2 from "./assets/VelaMinicircul2.png";
import VelaMinicircul3 from "./assets/VelaMinicircul3.png";

import VelaReluciente1 from "./assets/VelaReluciente1.png";
import VelaReluciente2 from "./assets/VelaReluciente2.png";
import VelaReluciente3 from "./assets/VelaReluciente3.png";

import VelaSol1 from "./assets/VelaSol1.png";
import VelaSol2 from "./assets/VelaSol2.png";
import VelaSol3 from "./assets/VelaSol3.png";

import VelaRusticaCorazon1 from "./assets/VelaRusticaCorazon1.png";
import VelaRusticaCorazon2 from "./assets/VelaRusticaCorazon2.png";
import VelaRusticaCorazon3 from "./assets/VelaRusticaCorazon3.png";

import "./index.css";
import "./SummerHero.css";

type CatalogCategory = NonNullable<Product["category"]>;

const SHOW_COURSE_SECTION = false;

const productImages: Record<string, string[]> = {
  "Vela Osito": [VelaOsito1, VelaOsito2, VelaOsito3],
  "Vela Macarron": [VelaMacarron1, VelaMacarron2, VelaMacarron3],
  "Vela Frutilla": [VelaFrutilla1, VelaFrutilla2, VelaFrutilla3],
  "Vela Minicircul": [VelaMinicircul1, VelaMinicircul2, VelaMinicircul3],
  "Vela Reluciente": [VelaReluciente1, VelaReluciente2, VelaReluciente3],
  "Vela Sol": [VelaSol1, VelaSol2, VelaSol3],
  "Vela Rústica Corazon": [
    VelaRusticaCorazon1,
    VelaRusticaCorazon2,
    VelaRusticaCorazon3
  ]
};

const aromaCategories = [
  {
    title: "Frutales",
    description: "Frescos, dulces y vibrantes.",
    image: aromaFrutales,
    aromas: [
      "Mandarina",
      "Coco",
      "Frutilla",
      "Frutos rojos",
      "Limón",
      "Maracuyá"
    ]
  },
  {
    title: "Intensos",
    description: "Profundos y envolventes.",
    image: aromaIntensos,
    aromas: ["Café", "Capuccino", "Chocolate", "Pitanga maracuyá"]
  },
  {
    title: "Dulces",
    description: "Suaves, cálidos y reconfortantes.",
    image: aromaDulces,
    aromas: ["Dulce de leche", "Vainilla", "Vainilla coco", "Cherry"]
  },
  {
    title: "Florales",
    description: "Delicados y elegantes.",
    image: aromaFlorales,
    aromas: ["Orquídeas", "Jazmín", "Lavanda", "Flores blancas"]
  }
];

function App() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  const [activeCatalogCategory, setActiveCatalogCategory] =
    useState<CatalogCategory>("classic");

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setIsHeroVisible(entry.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const selectSeason = () => {
      const seasonalHashes = ["#coleccion-verano", "#verano", "#christmas", "#navidad", "#coleccion-navidena", "#coleccion-navide%C3%B1a"];
      if (seasonalHashes.includes(window.location.hash)) {
        setActiveCatalogCategory("christmas");
        requestAnimationFrame(() => document.getElementById("catalogo")?.scrollIntoView({ block: "start" }));
      }
    };
    selectSeason();
    window.addEventListener("hashchange", selectSeason);
    return () => window.removeEventListener("hashchange", selectSeason);
  }, []);

  const [selectedAromaCategory, setSelectedAromaCategory] = useState<{
    title: string;
    aromas: string[];
  } | null>(null);

  const isOverlayOpen =
    selectedProduct !== null ||
    selectedAromaCategory !== null ||
    isCartOpen;

  useEffect(() => {
    const fetchData = async () => {
      const featuredData = await getFeaturedProducts();
      const productsData = await getProducts();

      setFeaturedProducts(featuredData);
      setProducts(productsData);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!isOverlayOpen) return;

    const scrollY = window.scrollY;

    const previousBodyPosition = document.body.style.position;
    const previousBodyTop = document.body.style.top;
    const previousBodyLeft = document.body.style.left;
    const previousBodyRight = document.body.style.right;
    const previousBodyWidth = document.body.style.width;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.position = previousBodyPosition;
      document.body.style.top = previousBodyTop;
      document.body.style.left = previousBodyLeft;
      document.body.style.right = previousBodyRight;
      document.body.style.width = previousBodyWidth;
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow =
        previousHtmlOverflow;

      window.scrollTo(0, scrollY);
    };
  }, [isOverlayOpen]);

  const getProductImages = (product: Product) => {
    if (product.images && product.images.length > 0) {
      return product.images.map((image) => {
        if (image.startsWith("http")) return image;

        return `https://harmonia-backend-4uu0.onrender.com${image}`;
      });
    }

    return productImages[product.name] || [
      VelaOsito1,
      VelaOsito2,
      VelaOsito3
    ];
  };

  const filteredProducts = products.filter((product) => {
    const productCategory = product.category || "classic";
    return productCategory === activeCatalogCategory;
  });

  const openCart = () => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(true);
  };

  const openSummerCollection = () => {
    setActiveCatalogCategory("christmas");

    window.requestAnimationFrame(() => {
      document.getElementById("catalogo")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  };

  const refillWhatsAppMessage =
    "¡Hola! 😊 Quiero consultar por el servicio de refill de velas de Harmonia Aromas. Tengo un envase para rellenar y me gustaría saber opciones de aromas, precio y tiempo de preparación.";

  const refillWhatsAppUrl = `https://wa.me/5493465659024?text=${encodeURIComponent(
    refillWhatsAppMessage
  )}`;

  const courseWhatsAppMessage =
    "¡Hola! 😊 Quiero consultar por el curso de velas de soja de Harmonia Aromas. Me gustaría saber modalidad, precio, duración y cómo reservar mi lugar.";

  const courseWhatsAppUrl = `https://wa.me/5493465659024?text=${encodeURIComponent(
    courseWhatsAppMessage
  )}`;

  return (
    <main className="app">
      <nav className={`navbar summer-navbar ${isHeroVisible ? "summer-navbar--hero" : ""}`}>
        <a
          href="#inicio"
          className="brand-logo"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="summer-brand-mark" aria-hidden="true">
            <svg width="0" height="0" className="summer-brand-filter" focusable="false" aria-hidden="true">
              <defs>
                <filter id="summer-logo-cutout" colorInterpolationFilters="sRGB">
                  <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -0.45 -1.5 -0.15 0 1.8" />
                </filter>
              </defs>
            </svg>
            <img src={logo} alt="" width="1080" height="1050" />
          </span>

          <div className="brand-logo-text">
            <span>HARMONIA</span>
            <small>AROMAS</small>
          </div>
        </a>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="public-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div
          id="public-navigation"
          className={`nav-links ${
            isMobileMenuOpen ? "nav-links-open" : ""
          }`}
        >
          <a
            href="#inicio"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Inicio
          </a>

          <a
            href="#destacados"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Destacados
          </a>

          <a
            href="#catalogo"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Catálogo
          </a>

          <a
            href="#refill"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Refill
          </a>

          {SHOW_COURSE_SECTION && (
            <a
              href="#curso"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Curso
            </a>
          )}

          <a
            href="#aromas"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Aromas
          </a>

          <a
            href="#contacto"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Contacto
          </a>
        </div>

        <button
          type="button"
          className="navbar-whatsapp"
          aria-label="Carrito"
          onClick={openCart}
        >
          <ShoppingBag className="summer-nav-bag" aria-hidden="true" size={22} />
          <span>Carrito</span>
        </button>
      </nav>

      <section id="inicio" className="summer-hero">
        <picture className="summer-hero__media">
          <source media="(max-width: 768px)" srcSet={heroSummerMobile} />
          <img
            src={heroSummerDesktop}
            srcSet={`${heroSummerCompact} 1100w, ${heroSummerDesktop} 1672w`}
            sizes="100vw"
            alt="Vela de verano junto a una piscina, con mandarinas y flores"
            width={1672}
            height={941}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <div className="summer-hero__overlay" aria-hidden="true" />
        <div className="summer-hero__content">
          <div className="summer-hero__eyebrow">
            <SummerSun />
            <p>Edición de verano</p>
          </div>
          <h1>Colección<br />de <em>verano</em></h1>
          <p className="summer-hero__description">Aromas frescos para disfrutar cada momento.</p>
          <div className="summer-hero__actions">
            <button type="button" className="summer-hero__button" onClick={openSummerCollection}>
              Descubrir colección
              <span className="summer-hero__arrow"><ArrowRight size={19} strokeWidth={1.5} aria-hidden="true" /></span>
            </button>
            <a className="summer-hero__secondary" href="#aromas">Explorar aromas <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="trust-editorial-section">
        <div className="trust-editorial-grid">
          <article className="trust-editorial-item">
            <Leaf
              className="trust-editorial-icon"
              strokeWidth={1.4}
            />

            <div className="trust-editorial-ornament">
              <span></span>
            </div>

            <h3>Cera vegetal</h3>

            <p>
              Elaboradas con cera de soja y aromas cuidadosamente
              seleccionados.
            </p>
          </article>

          <article className="trust-editorial-item">
            <HeartHandshake
              className="trust-editorial-icon"
              strokeWidth={1.4}
            />

            <div className="trust-editorial-ornament">
              <span></span>
            </div>

            <h3>Hechas a mano</h3>

            <p>
              Cada vela está creada artesanalmente con atención en
              cada detalle.
            </p>
          </article>

          <article className="trust-editorial-item">
            <Truck
              className="trust-editorial-icon"
              strokeWidth={1.4}
            />

            <div className="trust-editorial-ornament">
              <span></span>
            </div>

            <h3>Envíos nacionales</h3>

            <p>
              Preparamos cada pedido para que llegue en perfectas
              condiciones.
            </p>
          </article>

          <article className="trust-editorial-item">
            <Tag
              className="trust-editorial-icon"
              strokeWidth={1.4}
            />

            <div className="trust-editorial-ornament">
              <span></span>
            </div>

            <h3>Ventas mayoristas</h3>

            <p>
              Propuestas para eventos, regalos empresariales y reventa.
            </p>
          </article>
        </div>
      </section>

      <section
        id="destacados"
        className="section featured-carousel-section"
      >
        <p className="section-subtitle">Nuestros favoritos</p>
        <h2>Productos destacados</h2>

        <div className="featured-carousel">
          <div className="featured-carousel-track">
            {[...featuredProducts, ...featuredProducts].map(
              (product, index) => (
                <div
                  className="featured-carousel-item"
                  key={`${product._id}-${index}`}
                >
                  <ProductCard
                    product={product}
                    image={getProductImages(product)[0]}
                    onClick={() => setSelectedProduct(product)}
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section
        id="catalogo"
        className="section catalog-section"
      >
        <p className="section-subtitle">Catálogo</p>
        <h2>Elegí tu línea favorita</h2>

        <CatalogFilters
          activeCategory={activeCatalogCategory}
          onCategoryChange={setActiveCatalogCategory}
        />

        <div className="products-grid">
          {filteredProducts.length === 0 ? (
            <p className="catalog-empty-message">
              {activeCatalogCategory === "christmas"
                ? "Próximamente vas a encontrar nuestra colección de verano acá."
                : "Todavía no hay productos cargados en esta línea."}
            </p>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                image={getProductImages(product)[0]}
                onClick={() => setSelectedProduct(product)}
              />
            ))
          )}
        </div>
      </section>

      <section
        id="refill"
        className="refill-split-section"
      >
        <div className="refill-split-left">
          <div className="refill-split-left-content">
            <h2>
              Servicio
              <br />
              de Refill
            </h2>

            <div className="refill-split-divider"></div>

            <p>
              Dale una nueva vida
              <br />
              a tu vela
            </p>

            <div className="refill-split-line">
              <span></span>
            </div>

            <a
              href={refillWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="refill-split-button refill-split-button-desktop"
            >
              Quiero renovar mi vela
            </a>
          </div>
        </div>

        <div className="refill-split-right">
          <div className="refill-split-steps">
            <article className="refill-split-step">
              <div className="refill-split-number">01</div>

              <div className="refill-split-step-text">
                <h3>Traé tu envase</h3>
                <span></span>

                <p>
                  Acercalo a nuestro espacio
                  <br />
                  o coordiná la entrega.
                </p>
              </div>
            </article>

            <article className="refill-split-step">
              <div className="refill-split-number">02</div>

              <div className="refill-split-step-text">
                <h3>Elegí tu aroma</h3>
                <span></span>

                <p>
                  Seleccioná la fragancia que
                  <br />
                  más te guste.
                </p>
              </div>
            </article>

            <article className="refill-split-step">
              <div className="refill-split-number">03</div>

              <div className="refill-split-step-text">
                <h3>Volvé a encenderlo</h3>
                <span></span>

                <p>
                  Renovamos tu vela con cera de soja
                  <br />
                  y una mecha nueva.
                </p>
              </div>
            </article>
          </div>

          <a
            href={refillWhatsAppUrl}
            target="_blank"
            rel="noreferrer"
            className="refill-split-button refill-split-button-mobile"
          >
            Quiero renovar mi vela
          </a>
        </div>
      </section>

      {SHOW_COURSE_SECTION && (
        <section
          id="curso"
          className="course-section course-full-section"
        >
          <div className="course-full-hero">
            <div className="course-full-content">
              <span className="course-open-badge">
                Inscripciones abiertas
              </span>

              <p className="course-kicker">Taller Harmonia</p>

              <h2>
                Curso de velas
                <br />
                de soja
              </h2>

              <p className="course-description">
                Aprendé desde cero, paso a paso.
              </p>

              <div className="course-cta-row">
                <div className="course-online-seal">
                  <strong>100%</strong>
                  <span>Online</span>
                </div>

                <a
                  href={courseWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="course-button"
                >
                  Quiero saber más
                </a>
              </div>
            </div>

            <div className="course-image">
              <img
                src={cursoVelas}
                alt="Curso de velas de soja"
              />
            </div>
          </div>

          <div className="course-benefits-bar">
            <div className="course-benefit-item">
              <BookOpen
                className="course-benefit-icon"
                strokeWidth={1.5}
              />
              <p>
                PDF completo
                <br />y guiado
              </p>
            </div>

            <div className="course-benefit-item">
              <PlayCircle
                className="course-benefit-icon"
                strokeWidth={1.5}
              />
              <p>
                Videos explicativos
                <br />
                paso a paso
              </p>
            </div>

            <div className="course-benefit-item">
              <Monitor
                className="course-benefit-icon"
                strokeWidth={1.5}
              />
              <p>
                Acceso de por vida
                <br />
                al contenido
              </p>
            </div>

            <div className="course-benefit-item">
              <Users
                className="course-benefit-icon"
                strokeWidth={1.5}
              />
              <p>
                Opción con
                <br />
                clase en vivo
              </p>
            </div>

            <div className="course-benefit-item">
              <Gift
                className="course-benefit-icon"
                strokeWidth={1.5}
              />
              <p>
                Bonus
                <br />
                exclusivos
              </p>
            </div>
          </div>

          <div className="course-details-grid">
            <div className="course-detail-block course-modalities">
              <h3>Modalidades</h3>

              <div className="course-small-divider">
                <span></span>
              </div>

              <div className="course-modalities-grid">
                <div>
                  <h4>Curso digital</h4>

                  <ul>
                    <li>PDF completo</li>
                    <li>Videos paso a paso</li>
                  </ul>
                </div>

                <div>
                  <h4>Curso premium</h4>

                  <ul>
                    <li>PDF completo</li>
                    <li>Videos paso a paso</li>
                    <li>Clase final en vivo por Zoom</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="course-detail-block course-learning">
              <h3>¿Qué vas a aprender?</h3>

              <div className="course-small-divider">
                <span></span>
              </div>

              <ul>
                <li>Materiales y herramientas</li>
                <li>Cálculos y preparación</li>
                <li>Elaboración paso a paso</li>
                <li>Errores frecuentes y soluciones</li>
                <li>
                  Costos, precios y primeros pasos para vender
                </li>
                <li>¡Y mucho más!</li>
              </ul>
            </div>
          </div>

          <div className="course-bottom-cta">
            <p>
              No necesitás experiencia previa.
              <br />
              Solo ganas de aprender y disfrutar del proceso.
            </p>

            <a
              href={courseWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="course-whatsapp-box"
            >
              <MessageCircle strokeWidth={1.6} />

              <span>
                Escribime por WhatsApp para más info y reservar tu
                lugar
              </span>
            </a>
          </div>
        </section>
      )}

      <section
        id="aromas"
        className="aromas-editorial-section"
      >
        <div className="aromas-editorial-header">
          <div className="aromas-editorial-title-block">
            <p>Harmonia Aromas</p>
            <h2>Aromas para elegir</h2>

            <div className="aromas-editorial-divider">
              <span></span>
            </div>
          </div>

          <div className="aromas-editorial-text">
            <p>
              Explorá aromas únicos creados para acompañar cada
              momento.
            </p>
          </div>
        </div>

        <div className="aromas-editorial-grid">
          {aromaCategories.map((category, index) => (
            <article
              key={category.title}
              className="aroma-editorial-card"
              onClick={() => setSelectedAromaCategory(category)}
            >
              <img
                src={category.image}
                alt={`Aromas ${category.title.toLowerCase()} de Harmonia Aromas`}
                loading="lazy"
                decoding="async"
              />

              <div className="aroma-editorial-overlay"></div>

              <div className="aroma-editorial-content">
                <div className="aroma-editorial-middle">
                  <span className="aroma-editorial-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <button
                    type="button"
                    className="aroma-editorial-arrow"
                    aria-label={`Ver aromas ${category.title}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelectedAromaCategory(category);
                    }}
                  >
                    →
                  </button>
                </div>

                <div className="aroma-editorial-bottom">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer
        id="contacto"
        className="footer"
      >
        <p className="section-subtitle">Nuestras redes 🌿</p>

        <h2>Seguinos y contactanos</h2>

        <p className="footer-text">
          Encontranos en nuestras redes y escribinos cuando quieras.
        </p>

        <div className="social-grid">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=harmonia.aromas1@gmail.com"
            className="social-card"
          >
            <FaEnvelope className="social-icon email-icon" />
            <h3>Email</h3>
            <p>Escribinos</p>
          </a>

          <a
            href="https://instagram.com/harmonia_aromass"
            target="_blank"
            rel="noreferrer"
            className="social-card"
          >
            <FaInstagram className="social-icon instagram-icon" />
            <h3>Instagram</h3>
            <p>@harmonia_aromass</p>
          </a>

          <a
            href="https://wa.me/5493465659024"
            target="_blank"
            rel="noreferrer"
            className="social-card"
          >
            <FaWhatsapp className="social-icon whatsapp-icon" />
            <h3>WhatsApp</h3>
            <p>Escribinos</p>
          </a>

          <a
            href="https://www.tiktok.com/@harmonia.aromas2"
            target="_blank"
            rel="noreferrer"
            className="social-card"
          >
            <FaTiktok className="social-icon tiktok-icon" />
            <h3>TikTok</h3>
            <p>@harmonia.aromas2</p>
          </a>
        </div>

        <div className="footer-divider">
          <span>🤎</span>
        </div>

        <p className="footer-copy">
          © 2026 Harmonia Aromas · Hecho con 🤎
        </p>

        <p className="footer-credit">
          Sitio web desarrollado por{" "}
          <a
            href="https://innova-web-mauve.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            Innova
          </a>
        </p>
      </footer>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          images={getProductImages(selectedProduct)}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {selectedAromaCategory && (
        <AromaModal
          title={selectedAromaCategory.title}
          aromas={selectedAromaCategory.aromas}
          onClose={() => setSelectedAromaCategory(null)}
        />
      )}

      {!isOverlayOpen && (
        <CartButton onClick={() => setIsCartOpen(true)} />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </main>
  );
}

export default App; 