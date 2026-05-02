import React, { useMemo, useState } from "react";

type IconProps = {
  size?: number;
  className?: string;
};

function Icon({ size = 20, className = "", children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </Icon>
  );
}

function CartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L23 6H6" />
    </Icon>
  );
}

function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Icon>
  );
}

function MinusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 12h14" />
    </Icon>
  );
}

function TrashIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </Icon>
  );
}

function PackageIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M21 8a2 2 0 0 0-1-1.73L13 2.27a2 2 0 0 0-2 0L4 6.27A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.3 7 12 12l8.7-5" />
      <path d="M12 22V12" />
    </Icon>
  );
}

function CreditCardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" />
    </Icon>
  );
}

function DashboardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </Icon>
  );
}

function StoreIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10h16" />
      <path d="M5 10l1-6h12l1 6" />
      <path d="M6 10v10h12V10" />
      <path d="M9 20v-6h6v6" />
    </Icon>
  );
}

function TruckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 7h11v10H3z" />
      <path d="M14 10h4l3 3v4h-7" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </Icon>
  );
}

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  description: string;
};

type CartItem = Product & {
  quantity: number;
};

type OrderStatus = "Pendiente" | "Pagado" | "Enviado" | "Entregado";

type Order = {
  id: string;
  customer: string;
  total: number;
  status: OrderStatus;
  payment: string;
  items: string;
};

type NewProductForm = {
  name: string;
  category: string;
  price: string;
  stock: string;
  image: string;
  description: string;
};

const orderStatuses: OrderStatus[] = ["Pendiente", "Pagado", "Enviado", "Entregado"];

const fallbackProductImage =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop";

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Luxury Perfume 100ml",
    category: "Perfumes",
    price: 49.99,
    stock: 12,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
    description: "Aroma premium, elegante y duradero para uso diario o regalo.",
  },
  {
    id: 2,
    name: "Designer Wallet",
    category: "Accessories",
    price: 34.99,
    stock: 8,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
    description: "Cartera moderna con acabado premium y diseño minimalista.",
  },
  {
    id: 3,
    name: "Premium Watch",
    category: "Watches",
    price: 89.99,
    stock: 5,
    image: fallbackProductImage,
    description: "Reloj elegante para ocasiones casuales o formales.",
  },
];

const initialOrders: Order[] = [
  {
    id: "EG-1001",
    customer: "Carlos M.",
    total: 49.99,
    status: "Pagado",
    payment: "Tarjeta",
    items: "Luxury Perfume 100ml",
  },
  {
    id: "EG-1002",
    customer: "Maria R.",
    total: 124.98,
    status: "Pendiente",
    payment: "PayPal",
    items: "Designer Wallet, Premium Watch",
  },
];

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function isOrderStatus(value: string): value is OrderStatus {
  return orderStatuses.includes(value as OrderStatus);
}

function getNextCartQuantity(currentQuantity: number, stock: number, change: number) {
  return Math.max(0, Math.min(stock, currentQuantity + change));
}

function getProductImage(image: string) {
  return image.trim() || fallbackProductImage;
}

function runLogicTests() {
  console.assert(formatMoney(49.99) === "$49.99", "formatMoney should format USD correctly");
  console.assert(getNextCartQuantity(1, 5, 1) === 2, "Cart quantity should increase by 1");
  console.assert(getNextCartQuantity(5, 5, 1) === 5, "Cart quantity should not exceed stock");
  console.assert(getNextCartQuantity(1, 5, -1) === 0, "Cart quantity should not go below 0");
  console.assert(getNextCartQuantity(0, 5, -1) === 0, "Cart quantity should stay at 0 when decreasing below 0");
  console.assert(getNextCartQuantity(2, 2, 10) === 2, "Cart quantity should stay capped at stock with large increase");
  console.assert(isOrderStatus("Pagado") === true, "Pagado should be a valid order status");
  console.assert(isOrderStatus("Cancelado") === false, "Cancelado should not be a valid order status yet");
  console.assert(getProductImage("") === fallbackProductImage, "Empty image should use fallback image");
  console.assert(getProductImage("  ") === fallbackProductImage, "Whitespace image should use fallback image");
  console.assert(getProductImage("https://example.com/a.png") === "https://example.com/a.png", "Valid image should be kept");
}

if (typeof window !== "undefined") {
  runLogicTests();
}

export default function EGSellerStoreApp() {
  const [view, setView] = useState<"store" | "admin">("store");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [newProduct, setNewProduct] = useState<NewProductForm>({
    name: "",
    category: "",
    price: "",
    stock: "",
    image: "",
    description: "",
  });

  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || product.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, category]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addToCart(product: Product) {
    if (product.stock <= 0) return;

    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: getNextCartQuantity(item.quantity, product.stock, 1) }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateCartQuantity(id: number, change: number) {
    setCart((current) =>
      current
        .map((item) => {
          if (item.id !== id) return item;

          return {
            ...item,
            quantity: getNextCartQuantity(item.quantity, item.stock, change),
          };
        })
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id: number) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function placeOrder() {
    if (cart.length === 0) return;

    const order: Order = {
      id: `EG-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: "Cliente Web",
      total: cartTotal,
      status: "Pagado",
      payment: "Checkout simulado",
      items: cart.map((item) => `${item.name} x${item.quantity}`).join(", "),
    };

    setOrders((current) => [order, ...current]);
    setProducts((current) =>
      current.map((product) => {
        const cartItem = cart.find((item) => item.id === product.id);
        if (!cartItem) return product;
        return { ...product, stock: product.stock - cartItem.quantity };
      })
    );
    setCart([]);
    setCheckoutOpen(false);
    alert("Pedido creado correctamente. Después puedes conectar Stripe o PayPal para pagos reales.");
  }

  function addProduct() {
    const price = Number(newProduct.price);
    const stock = Number(newProduct.stock);

    if (!newProduct.name.trim() || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      alert("Agrega un nombre, precio válido y stock válido.");
      return;
    }

    setProducts((current) => [
      {
        id: Date.now(),
        name: newProduct.name.trim(),
        category: newProduct.category.trim() || "General",
        price,
        stock,
        image: getProductImage(newProduct.image),
        description: newProduct.description.trim() || "Producto premium disponible en EG SELLER.",
      },
      ...current,
    ]);

    setNewProduct({ name: "", category: "", price: "", stock: "", image: "", description: "" });
  }

  function updateOrderStatus(id: string, status: OrderStatus) {
    setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
  }

  return (
    <div className="min-h-screen bg-[#050505] text-amber-100">
      <header className="sticky top-0 z-40 border-b border-amber-500/30 bg-black/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <button onClick={() => setView("store")} className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-400 bg-gradient-to-br from-amber-300 to-yellow-700 text-black shadow-lg shadow-amber-500/20">
              <StoreIcon size={20} />
            </div>
            <div className="text-left">
              <p className="text-lg font-black tracking-[0.18em] text-amber-300">EG SELLER</p>
              <p className="text-xs tracking-[0.25em] text-amber-500">Premium Online Store</p>
            </div>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            <button
              onClick={() => setView("store")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                view === "store" ? "bg-gradient-to-r from-amber-300 to-yellow-700 text-black shadow-lg shadow-amber-500/20" : "text-amber-300 hover:bg-amber-400 hover:text-black"
              }`}
            >
              Tienda
            </button>
            <button
              onClick={() => setView("admin")}
              className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                view === "admin" ? "bg-gradient-to-r from-amber-300 to-yellow-700 text-black shadow-lg shadow-amber-500/20" : "text-amber-300 hover:bg-amber-400 hover:text-black"
              }`}
            >
              Admin
            </button>
          </nav>

          <button
            onClick={() => setCheckoutOpen(true)}
            className="relative rounded-2xl border border-amber-400 bg-gradient-to-br from-amber-300 to-yellow-700 px-4 py-3 text-black shadow-lg shadow-amber-500/20 transition hover:scale-105"
            aria-label="Abrir carrito"
          >
            <CartIcon size={20} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {view === "store" ? (
        <main className="mx-auto max-w-7xl px-4 py-8">
          <section className="grid gap-6 rounded-[2rem] border border-amber-500/40 bg-[radial-gradient(circle_at_top_left,#3a2604,transparent_35%),linear-gradient(135deg,#050505,#111111)] p-6 text-amber-100 shadow-2xl shadow-amber-900/20 md:grid-cols-2 md:p-10">
            <div className="flex flex-col justify-center">
              <p className="mb-3 w-fit rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-sm tracking-wide text-amber-300">
                Compra fácil, rápida y segura
              </p>
              <h1 className="text-4xl font-black tracking-tight text-amber-200 md:text-6xl">
                Productos premium listos para vender.
              </h1>
              <p className="mt-4 max-w-xl text-amber-100/70">
                Catálogo moderno, carrito interactivo, checkout y pedidos organizados para que tus clientes compren sin
                complicaciones.
              </p>
              <button
                onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}
                className="mt-6 w-fit rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-500 to-amber-700 px-5 py-3 font-black tracking-wide text-black shadow-lg shadow-amber-500/20 transition hover:scale-105"
              >
                Ver productos
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {products.slice(0, 4).map((product) => (
                <img
                  key={product.id}
                  src={product.image}
                  alt={product.name}
                  className="h-44 w-full rounded-3xl border border-amber-500/30 object-cover shadow-lg shadow-black/40"
                />
              ))}
            </div>
          </section>

          <section id="catalog" className="mt-8">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-wide text-amber-300">Catálogo</h2>
                <p className="text-sm text-amber-300">Busca productos, filtra por categoría y agrega al carrito.</p>
              </div>
              <div className="flex flex-col gap-2 md:flex-row">
                <div className="relative">
                  <SearchIcon className="absolute left-3 top-3 text-zinc-400" size={18} />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar producto..."
                    className="rounded-2xl border border-amber-500/40 bg-black py-3 pl-10 pr-4 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {categories.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-[2rem] border border-amber-500/30 bg-[#090909] shadow-xl shadow-black/40 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-amber-700/20"
                >
                  <img src={product.image} alt={product.name} className="h-64 w-full object-cover opacity-95" />
                  <div className="p-5">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                        {product.category}
                      </span>
                      <span className={`text-xs font-bold ${product.stock > 0 ? "text-emerald-600" : "text-red-500"}`}>
                        {product.stock > 0 ? `${product.stock} disponibles` : "Agotado"}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-amber-200">{product.name}</h3>
                    <p className="mt-2 min-h-10 text-sm text-amber-100/60">{product.description}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <p className="text-2xl font-black tracking-wide text-amber-300">{formatMoney(product.price)}</p>
                      <button
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product)}
                        className="rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-700 px-4 py-3 text-sm font-black text-black shadow-md shadow-amber-500/20 transition hover:scale-105 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:from-zinc-700 disabled:to-zinc-700 disabled:text-zinc-400"
                      >
                        Agregar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      ) : (
        <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-[2rem] border border-amber-500/30 bg-[#090909] p-5 shadow-xl shadow-black/40">
            <div className="mb-5 flex items-center gap-2">
              <DashboardIcon size={20} />
              <h2 className="font-black">Panel Admin</h2>
            </div>
            <div className="grid gap-3">
              <div className="rounded-2xl border border-amber-500/20 bg-black p-4 shadow-inner shadow-amber-950/20">
                <p className="text-sm text-amber-300">Ventas registradas</p>
                <p className="text-2xl font-black tracking-wide text-amber-300">
                  {formatMoney(orders.reduce((sum, order) => sum + order.total, 0))}
                </p>
              </div>
              <div className="rounded-2xl border border-amber-500/20 bg-black p-4 shadow-inner shadow-amber-950/20">
                <p className="text-sm text-amber-300">Pedidos</p>
                <p className="text-2xl font-black tracking-wide text-amber-300">{orders.length}</p>
              </div>
              <div className="rounded-2xl border border-amber-500/20 bg-black p-4 shadow-inner shadow-amber-950/20">
                <p className="text-sm text-amber-300">Productos</p>
                <p className="text-2xl font-black tracking-wide text-amber-300">{products.length}</p>
              </div>
            </div>
          </aside>

          <section className="grid gap-6">
            <div className="rounded-[2rem] border border-amber-500/30 bg-[#090909] p-5 shadow-xl shadow-black/40">
              <div className="mb-4 flex items-center gap-2">
                <PackageIcon size={20} />
                <h2 className="text-xl font-black">Agregar producto</h2>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  value={newProduct.name}
                  onChange={(event) => setNewProduct({ ...newProduct, name: event.target.value })}
                  placeholder="Nombre del producto"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  value={newProduct.category}
                  onChange={(event) => setNewProduct({ ...newProduct, category: event.target.value })}
                  placeholder="Categoría"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(event) => setNewProduct({ ...newProduct, price: event.target.value })}
                  placeholder="Precio"
                  min="0"
                  step="0.01"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(event) => setNewProduct({ ...newProduct, stock: event.target.value })}
                  placeholder="Stock"
                  min="0"
                  step="1"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400"
                />
                <input
                  value={newProduct.image}
                  onChange={(event) => setNewProduct({ ...newProduct, image: event.target.value })}
                  placeholder="URL de imagen"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400 md:col-span-2"
                />
                <textarea
                  value={newProduct.description}
                  onChange={(event) => setNewProduct({ ...newProduct, description: event.target.value })}
                  placeholder="Descripción"
                  className="rounded-2xl border border-amber-500/40 bg-black px-4 py-3 text-amber-100 placeholder:text-amber-700 outline-none focus:ring-2 focus:ring-amber-400 md:col-span-2"
                />
              </div>
              <button onClick={addProduct} className="mt-4 rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-700 px-5 py-3 font-black text-black shadow-lg shadow-amber-500/20 transition hover:scale-105">
                Agregar producto
              </button>
            </div>

            <div className="rounded-[2rem] border border-amber-500/30 bg-[#090909] p-5 shadow-xl shadow-black/40">
              <div className="mb-4 flex items-center gap-2">
                <TruckIcon size={20} />
                <h2 className="text-xl font-black">Pedidos</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-amber-500/30 text-amber-500">
                      <th className="py-3">Pedido</th>
                      <th>Cliente</th>
                      <th>Productos</th>
                      <th>Total</th>
                      <th>Pago</th>
                      <th>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-b border-amber-500/20 last:border-0">
                        <td className="py-4 font-bold">{order.id}</td>
                        <td>{order.customer}</td>
                        <td className="max-w-xs truncate">{order.items}</td>
                        <td className="font-bold">{formatMoney(order.total)}</td>
                        <td>{order.payment}</td>
                        <td>
                          <select
                            value={order.status}
                            onChange={(event) => {
                              if (isOrderStatus(event.target.value)) {
                                updateOrderStatus(order.id, event.target.value);
                              }
                            }}
                            className="rounded-xl border border-amber-500/40 bg-black px-3 py-2 text-amber-100"
                          >
                            {orderStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 p-4 backdrop-blur-sm" onClick={() => setCheckoutOpen(false)}>
          <div
            onClick={(event) => event.stopPropagation()}
            className="ml-auto flex h-full max-w-md flex-col rounded-[2rem] border border-amber-500/40 bg-[#080808] p-5 shadow-2xl shadow-amber-900/20"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-black">Carrito</h2>
              <button onClick={() => setCheckoutOpen(false)} className="rounded-xl bg-amber-400 px-3 py-2 font-bold text-black transition hover:bg-amber-300">
                Cerrar
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center text-amber-300">
                  <CartIcon size={40} />
                  <p className="mt-3 font-semibold">Tu carrito está vacío.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3 rounded-2xl border border-amber-500/30 bg-black p-3">
                    <img src={item.image} alt={item.name} className="h-20 w-20 rounded-xl border border-amber-500/30 object-cover" />
                    <div className="flex-1">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-amber-300">{formatMoney(item.price)}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="rounded-lg bg-amber-400 p-1 text-black transition hover:bg-amber-300"
                          aria-label={`Quitar una unidad de ${item.name}`}
                        >
                          <MinusIcon size={16} />
                        </button>
                        <span className="font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="rounded-lg bg-amber-400 p-1 text-black transition hover:bg-amber-300"
                          aria-label={`Agregar una unidad de ${item.name}`}
                        >
                          <PlusIcon size={16} />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-auto rounded-lg bg-red-950/40 p-1 text-red-400 transition hover:bg-red-900/60"
                          aria-label={`Eliminar ${item.name} del carrito`}
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-amber-500/30 pt-4">
              <div className="mb-4 flex items-center justify-between text-lg font-black">
                <span>Total</span>
                <span>{formatMoney(cartTotal)}</span>
              </div>
              <button
                disabled={cart.length === 0}
                onClick={placeOrder}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-yellow-700 px-5 py-4 font-black text-black shadow-lg shadow-amber-500/20 transition hover:scale-[1.02] disabled:bg-zinc-700 disabled:from-zinc-700 disabled:to-zinc-700 disabled:text-zinc-400"
              >
                <CreditCardIcon size={20} />
                Finalizar pedido
              </button>
              <p className="mt-3 text-center text-xs text-amber-300">
                Pago simulado. Conecta Stripe/PayPal para pagos reales.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
