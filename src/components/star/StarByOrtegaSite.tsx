import {
  BarChart3,
  Check,
  ChevronRight,
  Heart,
  Lock,
  LogOut,
  Menu,
  Minus,
  Package,
  Plus,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import type { ChangeEvent, ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  DifferentiatedScroll,
  HorizontalGalleryScroll,
  ImmersiveVideoTransition,
  SplitTextScrollReveal,
} from "@/components/lando-effects";
import "@/components/lando-effects/lando-effects.css";
import "./star-site.css";

type View = "home" | "shop" | "product" | "cart" | "checkout" | "login" | "account" | "admin";
type Finish = "Matte" | "Velvet" | "Gloss" | "Nude";

type Product = {
  id: string;
  name: string;
  shade: string;
  finish: Finish;
  category: string;
  price: number;
  stock: number;
  description: string;
  image?: string;
};

type CartLine = {
  productId: string;
  quantity: number;
};

type Order = {
  id: string;
  total: number;
  createdAt: string;
  items: CartLine[];
};

const whatsappUrl = "https://wa.me/5500000000000";

const assets = {
  logo: "/assets/star-logo.png",
  hero: "/assets/star-hero-campaign.png",
  collection: "/assets/star-collection-banner.png",
  immersive: "/assets/star-immersive-texture.png",
  product: "/assets/star-product-mockup.png",
};

const initialProducts: Product[] = [
  {
    id: "star-rouge",
    name: "Star Rouge",
    shade: "Rouge assinatura",
    finish: "Matte",
    category: "Premium Collection",
    price: 119.9,
    stock: 18,
    description: "Vermelho profundo com acabamento matte elegante e presenca de campanha.",
  },
  {
    id: "midnight-star",
    name: "Midnight Star",
    shade: "Vinho noturno",
    finish: "Velvet",
    category: "Velvet",
    price: 129.9,
    stock: 12,
    description: "Um tom vinho sofisticado, criado para looks fortes e memoraveis.",
  },
  {
    id: "golden-kiss",
    name: "Golden Kiss",
    shade: "Champagne quente",
    finish: "Gloss",
    category: "Gloss",
    price: 109.9,
    stock: 9,
    description: "Brilho dourado sutil, com acabamento luxuoso e reflexo editorial.",
  },
  {
    id: "velvet-wine",
    name: "Velvet Wine",
    shade: "Vinho intenso",
    finish: "Velvet",
    category: "Velvet",
    price: 139.9,
    stock: 15,
    description: "Textura aveludada, pigmento marcante e uma leitura sensual.",
  },
  {
    id: "ruby-ortega",
    name: "Ruby Ortega",
    shade: "Rubi classico",
    finish: "Matte",
    category: "Matte",
    price: 124.9,
    stock: 22,
    description: "Rubi poderoso para mulheres que chegam antes mesmo de falar.",
  },
  {
    id: "black-cherry",
    name: "Black Cherry",
    shade: "Cereja escura",
    finish: "Velvet",
    category: "Premium Collection",
    price: 149.9,
    stock: 8,
    description: "Escuro, sofisticado e magnetico, com acabamento de alto impacto.",
  },
  {
    id: "nude-glow",
    name: "Nude Glow",
    shade: "Nude champagne",
    finish: "Nude",
    category: "Nude",
    price: 99.9,
    stock: 26,
    description: "Nude aquecido para uma beleza elegante, natural e luminosa.",
  },
  {
    id: "aurora-matte",
    name: "Aurora Matte",
    shade: "Rosado elegante",
    finish: "Matte",
    category: "Matte",
    price: 114.9,
    stock: 17,
    description: "Matte confortavel com toque feminino, moderno e fotografavel.",
  },
];

function currency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  });

  const setPersisted = (next: T | ((current: T) => T)) => {
    setValue((current) => {
      const resolved = typeof next === "function" ? (next as (current: T) => T)(current) : next;
      window.localStorage.setItem(key, JSON.stringify(resolved));
      return resolved;
    });
  };

  return [value, setPersisted] as const;
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="brand-mark flex items-center gap-3">
      <img
        src={assets.logo}
        alt="STAR BY ORTEGA"
        className={compact ? "h-10 w-auto" : "h-14 w-auto"}
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <div className="leading-none">
        <p className="brand-script text-3xl text-star-gold">STAR</p>
        <p className="text-[0.58rem] uppercase tracking-[0.42em] text-star-white/75">by Ortega</p>
      </div>
    </div>
  );
}

function ProductVisual({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.image) {
    return <img className="h-full w-full object-cover" src={product.image} alt={product.name} />;
  }

  return (
    <div className={`product-mockup ${large ? "product-mockup-large" : ""}`}>
      <img
        src={assets.product}
        alt=""
        onError={(event) => {
          event.currentTarget.style.display = "none";
        }}
      />
      <div className="lipstick-shell">
        <span className="lipstick-bullet" />
        <span className="lipstick-band" />
        <span className="lipstick-body" />
      </div>
      <span className="product-glow" />
    </div>
  );
}

function ProductCard({
  product,
  wished,
  onAdd,
  onOpen,
  onWish,
}: {
  product: Product;
  wished: boolean;
  onAdd: () => void;
  onOpen: () => void;
  onWish: () => void;
}) {
  return (
    <motion.article
      layout
      whileHover={{ y: -8 }}
      className="group overflow-hidden border border-star-gold/15 bg-black/45 shadow-wine"
    >
      <button className="block h-72 w-full overflow-hidden bg-star-charcoal" onClick={onOpen}>
        <ProductVisual product={product} />
      </button>
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-star-gold">{product.finish}</p>
            <h3 className="mt-2 font-display text-3xl text-star-white">{product.name}</h3>
            <p className="mt-1 text-sm text-stone-400">{product.shade}</p>
          </div>
          <button
            className={`icon-button ${wished ? "text-star-gold" : "text-star-white"}`}
            onClick={onWish}
            aria-label="Favoritar produto"
          >
            <Heart className={wished ? "fill-current" : ""} size={18} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-semibold text-star-white">{currency(product.price)}</span>
          <span className="text-xs uppercase tracking-[0.22em] text-emerald-300">
            {product.stock > 0 ? "Em estoque" : "Esgotado"}
          </span>
        </div>
        <button className="star-button w-full" onClick={onAdd} disabled={product.stock <= 0}>
          <ShoppingBag size={17} />
          Adicionar
        </button>
      </div>
    </motion.article>
  );
}

export function StarByOrtegaSite() {
  const [view, setView] = useState<View>("home");
  const [selectedId, setSelectedId] = useState(initialProducts[0].id);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [role, setRole] = usePersistentState<"guest" | "customer" | "admin">("star-role", "guest");
  const [products, setProducts] = usePersistentState<Product[]>("star-products", initialProducts);
  const [cart, setCart] = usePersistentState<CartLine[]>("star-cart", []);
  const [wishlist, setWishlist] = usePersistentState<string[]>("star-wishlist", []);
  const [orders, setOrders] = usePersistentState<Order[]>("star-orders", []);
  const [banner, setBanner] = usePersistentState<string>("star-banner", assets.hero);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [finish, setFinish] = useState("Todos");
  const [sort, setSort] = useState("featured");

  const selectedProduct = products.find((product) => product.id === selectedId) ?? products[0];
  const cartProducts = cart
    .map((line) => ({ line, product: products.find((product) => product.id === line.productId) }))
    .filter((item): item is { line: CartLine; product: Product } => Boolean(item.product));
  const subtotal = cartProducts.reduce(
    (sum, item) => sum + item.product.price * item.line.quantity,
    0
  );

  const filteredProducts = useMemo(() => {
    let next = products.filter((product) => {
      const text = `${product.name} ${product.shade} ${product.category}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());
      const matchesCategory = category === "Todos" || product.category === category;
      const matchesFinish = finish === "Todos" || product.finish === finish;
      return matchesSearch && matchesCategory && matchesFinish;
    });

    if (sort === "price-low") next = [...next].sort((a, b) => a.price - b.price);
    if (sort === "price-high") next = [...next].sort((a, b) => b.price - a.price);
    if (sort === "stock") next = [...next].sort((a, b) => b.stock - a.stock);
    return next;
  }, [category, finish, products, search, sort]);

  const navigate = (next: View) => {
    setView(next);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openProduct = (id: string) => {
    setSelectedId(id);
    navigate("product");
  };

  const addToCart = (productId: string, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...current, { productId, quantity }];
    });
  };

  const updateCart = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.productId !== productId));
      return;
    }
    setCart((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  };

  const toggleWish = (productId: string) => {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((item) => item !== productId)
        : [...current, productId]
    );
  };

  const login = (type: "customer" | "admin") => {
    setRole(type);
    navigate(type === "admin" ? "admin" : "account");
  };

  const finishOrder = () => {
    if (!cart.length) return;
    const order: Order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      total: subtotal,
      createdAt: new Date().toLocaleDateString("pt-BR"),
      items: cart,
    };
    setOrders((current) => [order, ...current]);
    setCart([]);
    navigate("account");
  };

  const uploadImage = (
    event: ChangeEvent<HTMLInputElement>,
    onLoaded: (image: string) => void
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onLoaded(String(reader.result));
    reader.readAsDataURL(file);
  };

  const nav = (
    <>
      <button onClick={() => navigate("shop")}>Colecao</button>
      <button onClick={() => navigate("product")}>Lancamento</button>
      <button onClick={() => navigate("account")}>Conta</button>
      <button onClick={() => navigate("login")}>Login</button>
      {role === "admin" && <button onClick={() => navigate("admin")}>Admin</button>}
    </>
  );

  return (
    <div className="min-h-screen bg-star-black font-sans text-star-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-star-gold/10 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button onClick={() => navigate("home")} aria-label="Ir para home">
            <BrandMark compact />
          </button>
          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.24em] text-stone-300 md:flex">
            {nav}
          </nav>
          <div className="flex items-center gap-3">
            <button className="icon-button" onClick={() => navigate("cart")} aria-label="Abrir carrinho">
              <ShoppingBag size={19} />
              {cart.length > 0 && <span className="cart-dot">{cart.length}</span>}
            </button>
            <button className="icon-button md:hidden" onClick={() => setMobileMenu((open) => !open)}>
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {mobileMenu && (
          <div className="grid gap-4 border-t border-star-gold/10 bg-black px-6 py-5 text-sm uppercase tracking-[0.22em] md:hidden">
            {nav}
          </div>
        )}
      </header>

      <main>
        {view === "home" && (
          <>
            <Hero banner={banner} onShop={() => navigate("shop")} />
            <CampaignCarousel onShop={() => navigate("shop")} />
            <BrandStory />
            <ImmersiveVideoTransition
              eyebrow="star campaign"
              title="O batom vira presenca."
              subtitle="Uma campanha visual em preto, vinho e dourado, criada para transformar produto em desejo."
              mediaUrl={assets.immersive}
            />
            <FeaturedCollection
              products={products.slice(0, 4)}
              wishlist={wishlist}
              onAdd={addToCart}
              onOpen={openProduct}
              onWish={toggleWish}
            />
            <HorizontalGalleryScroll
              items={["Matte", "Velvet", "Gloss", "Nude", "Premium Collection", "Golden Drop"]}
            />
            <SplitTextScrollReveal top="STAR" bottom="ORTEGA" kicker="brand signature" />
            <DifferentiatedScroll
              items={[
                {
                  label: "01 / desejo",
                  title: "Uma marca construida para ser lembrada.",
                  description: "Visual editorial, composicoes fortes e uma compra que parece lancamento.",
                },
                {
                  label: "02 / produto",
                  title: "Batons com presenca de colecao.",
                  description: "Cada tom parece exclusivo, fotografavel e pronto para campanha.",
                },
                {
                  label: "03 / ritual",
                  title: "Do primeiro olhar ao ultimo detalhe.",
                  description: "Uma jornada de compra feita para parecer exclusiva, fluida e desejavel.",
                },
              ]}
            />
            <CategoryDrops onShop={() => navigate("shop")} />
            <Footer />
          </>
        )}

        {view === "shop" && (
          <ShopPage
            products={filteredProducts}
            wishlist={wishlist}
            search={search}
            category={category}
            finish={finish}
            sort={sort}
            setSearch={setSearch}
            setCategory={setCategory}
            setFinish={setFinish}
            setSort={setSort}
            onAdd={addToCart}
            onOpen={openProduct}
            onWish={toggleWish}
          />
        )}

        {view === "product" && (
          <ProductPage
            product={selectedProduct}
            related={products.filter((item) => item.id !== selectedProduct.id).slice(0, 3)}
            wished={wishlist.includes(selectedProduct.id)}
            onAdd={addToCart}
            onWish={toggleWish}
            onOpen={openProduct}
          />
        )}

        {view === "cart" && (
          <CartPage
            items={cartProducts}
            subtotal={subtotal}
            updateCart={updateCart}
            onCheckout={() => navigate("checkout")}
            onShop={() => navigate("shop")}
          />
        )}

        {view === "checkout" && (
          <CheckoutPage
            items={cartProducts}
            subtotal={subtotal}
            onFinish={finishOrder}
            onCart={() => navigate("cart")}
          />
        )}

        {view === "login" && <LoginPage onLogin={login} />}

        {view === "account" && (
          <AccountPage
            role={role}
            orders={orders}
            wishlist={products.filter((product) => wishlist.includes(product.id))}
            onShop={() => navigate("shop")}
            onLogout={() => {
              setRole("guest");
              navigate("home");
            }}
          />
        )}

        {view === "admin" && (
          <AdminPage
            role={role}
            products={products}
            orders={orders}
            banner={banner}
            setProducts={setProducts}
            setBanner={setBanner}
            uploadImage={uploadImage}
            onLogin={() => navigate("login")}
            onLogout={() => {
              setRole("guest");
              navigate("home");
            }}
          />
        )}
      </main>

      {cart.length > 0 && (
        <button className="mobile-cart-shortcut md:hidden" onClick={() => navigate("cart")}>
          <ShoppingBag size={18} />
          Carrinho
          <span>{currency(subtotal)}</span>
        </button>
      )}
    </div>
  );
}

function CampaignCarousel({ onShop }: { onShop: () => void }) {
  const slides = [
    {
      image: assets.collection,
      kicker: "new drop",
      title: "Tons que entram como assinatura.",
      copy: "Vinho, vermelho e nude champagne em uma colecao feita para presenca.",
    },
    {
      image: assets.hero,
      kicker: "editorial",
      title: "Uma beleza que parece campanha.",
      copy: "Visual escuro, dourado no detalhe e produto como objeto de desejo.",
    },
    {
      image: assets.immersive,
      kicker: "acabamento",
      title: "Pigmento, brilho e profundidade.",
      copy: "Cada tela foi pensada para vender sensacao antes do clique.",
    },
  ];

  return (
    <section className="overflow-hidden border-y border-star-gold/10 bg-star-black px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">
              nova colecao
            </p>
            <h2 className="font-display text-5xl leading-none text-star-white sm:text-7xl">
              Lancamento com cara de desejo.
            </h2>
          </div>
          <button className="star-button-secondary" onClick={onShop}>
            Ver colecao
          </button>
        </div>
        <div className="campaign-carousel">
          {slides.map((slide, index) => (
            <article className="campaign-slide" key={slide.title}>
              <img
                src={slide.image}
                alt=""
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="campaign-slide-copy">
                <p>{slide.kicker}</p>
                <h3>{slide.title}</h3>
                <span>{slide.copy}</span>
              </div>
              <strong>{String(index + 1).padStart(2, "0")}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hero({ banner, onShop }: { banner: string; onShop: () => void }) {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(212,175,55,0.18),transparent_28%),radial-gradient(circle_at_80%_36%,rgba(122,0,8,0.55),transparent_36%),linear-gradient(135deg,#000,#180004_60%,#000)]" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-star-wine/35 lg:block" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-star-black to-transparent" />
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-7 text-xs font-bold uppercase tracking-[0.48em] text-star-gold">
            luxury beauty launch
          </p>
          <BrandMark />
          <h1 className="mt-10 font-display text-6xl font-semibold leading-[0.88] text-star-white sm:text-8xl lg:text-9xl">
            Beleza que deixa marca.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-stone-300 sm:text-xl">
            Batom, elegancia e atitude em uma experiencia criada para mulheres que brilham.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button className="star-button" onClick={onShop}>
              Comprar Agora
              <ChevronRight size={18} />
            </button>
            <button className="star-button-secondary" onClick={onShop}>
              Ver Colecao
            </button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 60 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 min-h-[520px]"
        >
          <div className="hero-product-frame">
            <img
              src={banner}
              alt=""
              className="h-full w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <ProductVisual product={initialProducts[0]} large />
          </div>
          <div className="hero-logo-plate">
            <img src={assets.logo} alt="Logo STAR BY ORTEGA" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BrandStory() {
  return (
    <section className="border-y border-star-gold/10 bg-star-black px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr]">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">manifesto</p>
          <h2 className="font-display text-5xl leading-none text-star-white sm:text-7xl">
            A assinatura de quem nasceu para brilhar.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {[
            "STAR BY ORTEGA nasce como uma marca de presenca: sensual sem excesso, forte sem perder elegancia.",
            "Cada produto foi pensado como objeto de desejo, uma peca de beleza para completar atitude, noite e memoria.",
            "Preto, vinho e dourado criam uma linguagem de luxo direto, dramatico e impossivel de ignorar.",
            "A experiencia digital acompanha a marca: editorial, premium, fluida e pronta para vender desejo.",
          ].map((text) => (
            <article key={text} className="border border-star-gold/15 bg-star-wine/15 p-7">
              <Sparkles className="mb-8 text-star-gold" size={24} />
              <p className="text-lg leading-8 text-stone-200">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCollection(props: {
  products: Product[];
  wishlist: string[];
  onAdd: (id: string) => void;
  onOpen: (id: string) => void;
  onWish: (id: string) => void;
}) {
  return (
    <section className="px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">
              featured collection
            </p>
            <h2 className="font-display text-5xl text-star-white sm:text-7xl">Drop de estreia</h2>
          </div>
          <p className="max-w-md text-lg leading-8 text-stone-400">
            Tons criados para parecerem colecionaveis, com embalagem preta, detalhe dourado e atitude de campanha.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {props.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wished={props.wishlist.includes(product.id)}
              onAdd={() => props.onAdd(product.id)}
              onOpen={() => props.onOpen(product.id)}
              onWish={() => props.onWish(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryDrops({ onShop }: { onShop: () => void }) {
  return (
    <section className="px-4 py-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">collections</p>
        <div className="grid gap-4 md:grid-cols-5">
          {["Matte", "Velvet", "Gloss", "Nude", "Premium"].map((item, index) => (
            <button key={item} className="category-drop" onClick={onShop}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ShopPage(props: {
  products: Product[];
  wishlist: string[];
  search: string;
  category: string;
  finish: string;
  sort: string;
  setSearch: (value: string) => void;
  setCategory: (value: string) => void;
  setFinish: (value: string) => void;
  setSort: (value: string) => void;
  onAdd: (id: string) => void;
  onOpen: (id: string) => void;
  onWish: (id: string) => void;
}) {
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">shop</p>
            <h1 className="font-display text-6xl text-star-white">Colecao STAR</h1>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="filter-field">
              <Search size={16} />
              <input value={props.search} onChange={(e) => props.setSearch(e.target.value)} placeholder="Buscar tom" />
            </label>
            <select className="filter-field" value={props.category} onChange={(e) => props.setCategory(e.target.value)}>
              {["Todos", "Matte", "Velvet", "Gloss", "Nude", "Premium Collection"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select className="filter-field" value={props.finish} onChange={(e) => props.setFinish(e.target.value)}>
              {["Todos", "Matte", "Velvet", "Gloss", "Nude"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <select className="filter-field" value={props.sort} onChange={(e) => props.setSort(e.target.value)}>
              <option value="featured">Destaques</option>
              <option value="price-low">Menor preco</option>
              <option value="price-high">Maior preco</option>
              <option value="stock">Estoque</option>
            </select>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {props.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              wished={props.wishlist.includes(product.id)}
              onAdd={() => props.onAdd(product.id)}
              onOpen={() => props.onOpen(product.id)}
              onWish={() => props.onWish(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductPage(props: {
  product: Product;
  related: Product[];
  wished: boolean;
  onAdd: (id: string, quantity?: number) => void;
  onWish: (id: string) => void;
  onOpen: (id: string) => void;
}) {
  const [quantity, setQuantity] = useState(1);
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="min-h-[620px] overflow-hidden border border-star-gold/15 bg-star-charcoal">
          <ProductVisual product={props.product} large />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.45em] text-star-gold">{props.product.finish}</p>
          <h1 className="mt-5 font-display text-6xl text-star-white sm:text-8xl">{props.product.name}</h1>
          <p className="mt-4 text-2xl text-star-gold">{currency(props.product.price)}</p>
          <p className="mt-8 text-lg leading-8 text-stone-300">{props.product.description}</p>
          <div className="mt-8 grid gap-3 text-sm uppercase tracking-[0.18em] text-stone-300 sm:grid-cols-2">
            <span>Shade: {props.product.shade}</span>
            <span>Stock: {props.product.stock}</span>
            <span>Category: {props.product.category}</span>
            <span>Ingredientes: formula premium placeholder</span>
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <div className="quantity-control">
              <button onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                <Minus size={16} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)}>
                <Plus size={16} />
              </button>
            </div>
            <button className="star-button flex-1" onClick={() => props.onAdd(props.product.id, quantity)}>
              <ShoppingBag size={18} />
              Add to cart
            </button>
            <button className="star-button-secondary" onClick={() => props.onWish(props.product.id)}>
              <Heart size={18} className={props.wished ? "fill-current" : ""} />
            </button>
          </div>
          <a className="mt-4 inline-flex text-sm uppercase tracking-[0.22em] text-star-gold" href={whatsappUrl}>
            Duvida pelo WhatsApp
          </a>
        </div>
      </div>
      <div className="mx-auto mt-20 max-w-7xl">
        <h2 className="mb-8 font-display text-4xl">Related products</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {props.related.map((product) => (
            <button key={product.id} className="related-card" onClick={() => props.onOpen(product.id)}>
              <ProductVisual product={product} />
              <span>{product.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function CartPage(props: {
  items: { line: CartLine; product: Product }[];
  subtotal: number;
  updateCart: (id: string, quantity: number) => void;
  onCheckout: () => void;
  onShop: () => void;
}) {
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="mb-8 font-display text-6xl">Carrinho</h1>
          {props.items.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={34} />
              <p>Seu carrinho ainda esta vazio.</p>
              <button className="star-button" onClick={props.onShop}>Continuar comprando</button>
            </div>
          ) : (
            <div className="space-y-4">
              {props.items.map(({ line, product }) => (
                <article key={product.id} className="cart-line">
                  <div className="h-24 w-24 overflow-hidden bg-star-charcoal">
                    <ProductVisual product={product} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-3xl">{product.name}</h3>
                    <p className="text-stone-400">{currency(product.price)}</p>
                  </div>
                  <div className="quantity-control">
                    <button onClick={() => props.updateCart(product.id, line.quantity - 1)}>
                      <Minus size={16} />
                    </button>
                    <span>{line.quantity}</span>
                    <button onClick={() => props.updateCart(product.id, line.quantity + 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <button className="icon-button" onClick={() => props.updateCart(product.id, 0)}>
                    <Trash2 size={18} />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
        <OrderSummary subtotal={props.subtotal} action="Checkout" onAction={props.onCheckout} />
      </div>
    </section>
  );
}

function CheckoutPage(props: {
  items: { line: CartLine; product: Product }[];
  subtotal: number;
  onFinish: () => void;
  onCart: () => void;
}) {
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <h1 className="mb-8 font-display text-6xl">Checkout</h1>
          <div className="grid gap-5 md:grid-cols-2">
            {["Nome completo", "E-mail", "Telefone", "CEP", "Endereco", "Cidade"].map((field) => (
              <label key={field} className="checkout-field">
                <span>{field}</span>
                <input placeholder={field} />
              </label>
            ))}
            <label className="checkout-field md:col-span-2">
              <span>Metodo de pagamento</span>
              <select>
                <option>Pix</option>
                <option>Cartao de credito</option>
                <option>Pagamento combinado</option>
              </select>
            </label>
          </div>
          <a className="mt-6 inline-flex text-sm uppercase tracking-[0.22em] text-star-gold" href={whatsappUrl}>
            Suporte pelo WhatsApp
          </a>
        </div>
        <OrderSummary
          subtotal={props.subtotal}
          action={props.items.length ? "Finalizar pedido" : "Voltar ao carrinho"}
          onAction={props.items.length ? props.onFinish : props.onCart}
        />
      </div>
    </section>
  );
}

function OrderSummary({
  subtotal,
  action,
  onAction,
}: {
  subtotal: number;
  action: string;
  onAction: () => void;
}) {
  return (
    <aside className="h-fit border border-star-gold/15 bg-star-wine/15 p-6">
      <h2 className="font-display text-4xl">Resumo</h2>
      <div className="mt-6 space-y-3 text-stone-300">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <strong>{currency(subtotal)}</strong>
        </div>
        <div className="flex justify-between">
          <span>Frete</span>
          <strong>A calcular</strong>
        </div>
        <div className="border-t border-star-gold/15 pt-4 text-xl text-star-white">
          <div className="flex justify-between">
            <span>Total</span>
            <strong>{currency(subtotal)}</strong>
          </div>
        </div>
      </div>
      <button className="star-button mt-7 w-full" onClick={onAction}>{action}</button>
    </aside>
  );
}

function LoginPage({ onLogin }: { onLogin: (type: "customer" | "admin") => void }) {
  return (
    <section className="grid min-h-screen place-items-center px-4 pt-24">
      <div className="w-full max-w-5xl border border-star-gold/15 bg-black/55 p-6 shadow-wine md:grid md:grid-cols-2">
        <div className="bg-star-wine/25 p-8">
          <BrandMark />
          <h1 className="mt-14 font-display text-6xl">Entrar na experiencia STAR.</h1>
          <p className="mt-6 text-stone-300">Admin demo: admin@starbyortega.com / 123456</p>
        </div>
        <div className="space-y-5 p-8">
          <label className="checkout-field">
            <span>Email</span>
            <input placeholder="admin@starbyortega.com" />
          </label>
          <label className="checkout-field">
            <span>Senha</span>
            <input type="password" placeholder="123456" />
          </label>
          <button className="star-button w-full" onClick={() => onLogin("admin")}>
            <Shield size={18} />
            Entrar como admin
          </button>
          <button className="star-button-secondary w-full" onClick={() => onLogin("customer")}>
            <User size={18} />
            Entrar como cliente
          </button>
        </div>
      </div>
    </section>
  );
}

function AccountPage(props: {
  role: string;
  orders: Order[];
  wishlist: Product[];
  onShop: () => void;
  onLogout: () => void;
}) {
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.45em] text-star-gold">account</p>
            <h1 className="font-display text-6xl">Minha conta</h1>
          </div>
          <button className="star-button-secondary" onClick={props.onLogout}>
            <LogOut size={18} />
            Sair
          </button>
        </div>
        {props.role === "guest" ? (
          <div className="empty-state">
            <Lock size={34} />
            <p>Entre para ver seus pedidos, favoritos e dados pessoais.</p>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-3">
            <AccountPanel title="Dados pessoais" icon={<User />}>
              <p>Cliente STAR BY ORTEGA</p>
              <p className="text-stone-400">Email salvo para demo local.</p>
            </AccountPanel>
            <AccountPanel title="Pedidos" icon={<Package />}>
              {props.orders.length ? (
                props.orders.map((order) => (
                  <p key={order.id}>{order.id} - {currency(order.total)} - {order.createdAt}</p>
                ))
              ) : (
                <p>Nenhum pedido ainda.</p>
              )}
            </AccountPanel>
            <AccountPanel title="Favoritos" icon={<Heart />}>
              {props.wishlist.length ? props.wishlist.map((item) => <p key={item.id}>{item.name}</p>) : <p>Nenhum favorito.</p>}
            </AccountPanel>
          </div>
        )}
        <button className="star-button mt-8" onClick={props.onShop}>Continuar comprando</button>
      </div>
    </section>
  );
}

function AccountPanel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <article className="min-h-64 border border-star-gold/15 bg-star-wine/10 p-6">
      <div className="mb-8 flex items-center gap-3 text-star-gold">
        {icon}
        <h2 className="font-display text-3xl text-star-white">{title}</h2>
      </div>
      <div className="space-y-3 text-stone-300">{children}</div>
    </article>
  );
}

function AdminPage(props: {
  role: string;
  products: Product[];
  orders: Order[];
  banner: string;
  setProducts: (next: Product[] | ((current: Product[]) => Product[])) => void;
  setBanner: (next: string) => void;
  uploadImage: (event: ChangeEvent<HTMLInputElement>, onLoaded: (image: string) => void) => void;
  onLogin: () => void;
  onLogout: () => void;
}) {
  const [draft, setDraft] = useState<Product>({
    id: "",
    name: "",
    shade: "",
    finish: "Matte",
    category: "Matte",
    price: 99.9,
    stock: 1,
    description: "",
  });

  if (props.role !== "admin") {
    return (
      <section className="grid min-h-screen place-items-center px-4 pt-24">
        <div className="empty-state max-w-xl">
          <Shield size={36} />
          <p>Apenas administradores podem acessar o dashboard.</p>
          <button className="star-button" onClick={props.onLogin}>Fazer login admin</button>
        </div>
      </section>
    );
  }

  const saveProduct = () => {
    if (!draft.name.trim()) return;
    const id = draft.id || draft.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    props.setProducts((current) => {
      const next = { ...draft, id };
      return current.some((product) => product.id === id)
        ? current.map((product) => (product.id === id ? next : product))
        : [next, ...current];
    });
    setDraft({ ...draft, id: "", name: "", shade: "", description: "" });
  };

  return (
    <section className="min-h-screen px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="admin-sidebar">
          <BrandMark compact />
          {["Dashboard", "Produtos", "Pedidos", "Clientes", "Estoque", "Analytics", "Configuracoes"].map((item) => (
            <button key={item}>
              {item === "Analytics" ? <BarChart3 size={18} /> : <Settings size={18} />}
              {item}
            </button>
          ))}
          <button onClick={props.onLogout}>
            <LogOut size={18} />
            Sair
          </button>
        </aside>
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-4">
            <AdminKpi label="Produtos" value={props.products.length} />
            <AdminKpi label="Pedidos" value={props.orders.length} />
            <AdminKpi label="Estoque" value={props.products.reduce((sum, item) => sum + item.stock, 0)} />
            <AdminKpi label="Receita demo" value={currency(props.orders.reduce((sum, order) => sum + order.total, 0))} />
          </div>

          <div className="admin-panel">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-star-gold">homepage</p>
                <h2 className="font-display text-4xl">Banner principal</h2>
              </div>
              <label className="star-button-secondary cursor-pointer">
                <Upload size={18} />
                Upload banner
                <input
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={(event) => props.uploadImage(event, props.setBanner)}
                />
              </label>
            </div>
            <img className="mt-5 max-h-72 w-full object-cover" src={props.banner} alt="Banner atual" />
          </div>

          <div className="admin-panel">
            <h2 className="mb-5 font-display text-4xl">Criar ou editar produto</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <input className="admin-input" placeholder="Nome" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              <input className="admin-input" placeholder="Tom" value={draft.shade} onChange={(e) => setDraft({ ...draft, shade: e.target.value })} />
              <input className="admin-input" type="number" placeholder="Preco" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} />
              <input className="admin-input" type="number" placeholder="Estoque" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })} />
              <select className="admin-input" value={draft.finish} onChange={(e) => setDraft({ ...draft, finish: e.target.value as Finish })}>
                <option>Matte</option>
                <option>Velvet</option>
                <option>Gloss</option>
                <option>Nude</option>
              </select>
              <input className="admin-input" placeholder="Categoria" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} />
              <textarea className="admin-input md:col-span-3" placeholder="Descricao" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              <label className="star-button-secondary cursor-pointer">
                <Upload size={18} />
                Upload produto
                <input hidden type="file" accept="image/*" onChange={(event) => props.uploadImage(event, (image) => setDraft({ ...draft, image }))} />
              </label>
              <button className="star-button md:col-span-2" onClick={saveProduct}>
                <Check size={18} />
                Salvar produto
              </button>
            </div>
          </div>

          <div className="admin-panel">
            <h2 className="mb-5 font-display text-4xl">Produtos</h2>
            <div className="space-y-3">
              {props.products.map((product) => (
                <article key={product.id} className="admin-product-line">
                  <span>{product.name}</span>
                  <span>{currency(product.price)}</span>
                  <span>{product.stock} un.</span>
                  <button onClick={() => setDraft(product)}>Editar</button>
                  <button onClick={() => props.setProducts((current) => current.filter((item) => item.id !== product.id))}>
                    Remover
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdminKpi({ label, value }: { label: string; value: string | number }) {
  return (
    <article className="border border-star-gold/15 bg-star-wine/10 p-5">
      <p className="text-xs uppercase tracking-[0.28em] text-star-gold">{label}</p>
      <strong className="mt-3 block font-display text-4xl">{value}</strong>
    </article>
  );
}

function Footer() {
  return (
    <footer className="border-t border-star-gold/10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <BrandMark compact />
        <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.24em] text-stone-400">
          <a href={whatsappUrl}>WhatsApp</a>
          <a href="#top">Instagram</a>
          <a href="#top">Politica de troca</a>
        </div>
      </div>
    </footer>
  );
}
