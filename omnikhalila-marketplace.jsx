import { useState } from "react";

// ── Brand tokens (Victaulic palette adapted for Omni Khalila) ──────────────
const T = {
  orange:  "#E91E8C",
  black:   "#000000",
  white:   "#FFFFFF",
  gDark:   "#787878",
  gMed:    "#AAAAAA",
  gLight:  "#DCDCDC",
  font:    "Arial, 'Helvetica Neue', Helvetica, sans-serif",
};

// ── Data ────────────────────────────────────────────────────────────────────
const PLATFORMS = [
  {
    id: "shoes",
    icon: "👟",
    label: "Trendy-Soles",
    tagline: "Premium Footwear Marketplace",
    desc: "Wholesale & retail shoe sourcing, bulk orders, and branded footwear partnerships for businesses.",
    color: T.orange,
    products: [
      { id:1, name:"Classic White Sneaker",  price:45,  sizes:[6,7,8,9,10,11,12], moq:12, img:"👟", category:"Sneakers"  },
      { id:2, name:"Executive Oxford",        price:89,  sizes:[7,8,9,10,11],      moq:6,  img:"👞", category:"Formal"    },
      { id:3, name:"Urban Runner",            price:62,  sizes:[5,6,7,8,9,10,11,12,13], moq:10, img:"🏃", category:"Athletic"  },
      { id:4, name:"Slip-On Canvas",          price:38,  sizes:[5,6,7,8,9,10,11,12,13,14,15], moq:20, img:"🥿", category:"Casual"    },
      { id:5, name:"Chelsea Boot",            price:110, sizes:[7,8,9,10,11,12],   moq:4,  img:"🥾", category:"Boots"     },
      { id:6, name:"Sport Sandal",            price:29,  sizes:[5,6,7,8,9,10,11,12,13], moq:24, img:"👡", category:"Sandals"   },
    ],
  },
  {
    id: "realty",
    icon: "🏠",
    label: "Khalila Realty",
    tagline: "Commercial & Residential Property Services",
    desc: "Corporate relocations, commercial leasing, investor portfolios, and SMB property consulting.",
    color: T.black,
    products: [
      { id:7,  name:"Commercial Lease Consult", price:299,  sizes:[], moq:1, img:"🏢", category:"Commercial" },
      { id:8,  name:"Investor Portfolio Review", price:499, sizes:[], moq:1, img:"📈", category:"Investment"  },
      { id:9,  name:"Relocation Package",        price:799, sizes:[], moq:1, img:"🚚", category:"Corporate"   },
      { id:10, name:"Property Market Report",    price:149, sizes:[], moq:1, img:"📊", category:"Research"    },
      { id:11, name:"SMB Office Sourcing",        price:399, sizes:[], moq:1, img:"🏗️", category:"Commercial" },
      { id:12, name:"Home Staging B2B Bundle",    price:599, sizes:[], moq:1, img:"🛋️", category:"Staging"    },
    ],
  },
  {
    id: "wellness",
    icon: "🌿",
    label: "Omni Wellness",
    tagline: "Spiritual Growth & Community Health",
    desc: "Corporate wellness programs, team coaching, community health workshops, and spiritual development sessions.",
    color: T.gDark,
    products: [
      { id:13, name:"Corporate Wellness Program",  price:1200, sizes:[], moq:1, img:"🧘", category:"Corporate"  },
      { id:14, name:"Team Coaching Session (x5)",  price:750,  sizes:[], moq:1, img:"🤝", category:"Coaching"   },
      { id:15, name:"Community Health Workshop",   price:350,  sizes:[], moq:1, img:"💚", category:"Community"  },
      { id:16, name:"1-on-1 Insight Consultation", price:150,  sizes:[], moq:1, img:"✨", category:"Personal"   },
      { id:17, name:"Annual Wellness Retainer",     price:4800, sizes:[], moq:1, img:"📅", category:"Corporate"  },
      { id:18, name:"Digital Mindfulness Bundle",  price:99,   sizes:[], moq:1, img:"📱", category:"Digital"    },
    ],
  },
];

// ── Helpers ─────────────────────────────────────────────────────────────────
const fmt = (n) => `$${n.toLocaleString()}`;

// ── Components ───────────────────────────────────────────────────────────────
function NavBar({ activePlatform, setActivePlatform, cartCount, setView }) {
  return (
    <nav style={{
      background: T.black, color: T.white,
      fontFamily: T.font, position: "sticky", top: 0, zIndex: 100,
      boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", height: 60 }}>
        {/* Logo */}
        <div
          onClick={() => { setActivePlatform(null); setView("home"); }}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10, flex: 1 }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: T.orange, display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: "bold", fontSize: 16, color: T.white,
          }}>OK</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: "bold", letterSpacing: 1 }}>OMNI KHALILA</div>
            <div style={{ fontSize: 10, color: T.gMed, letterSpacing: 2 }}>B2B MARKETPLACE</div>
          </div>
        </div>

        {/* Platform tabs */}
        <div style={{ display: "flex", gap: 4 }}>
          {PLATFORMS.map(p => (
            <button key={p.id}
              onClick={() => { setActivePlatform(p.id); setView("platform"); }}
              style={{
                background: activePlatform === p.id ? T.orange : "transparent",
                color: T.white, border: "none", borderRadius: 4,
                padding: "6px 14px", cursor: "pointer", fontFamily: T.font,
                fontSize: 13, fontWeight: activePlatform === p.id ? "bold" : "normal",
                transition: "background 0.2s",
              }}
            >{p.icon} {p.label}</button>
          ))}
        </div>

        {/* Cart */}
        <button
          onClick={() => setView("cart")}
          style={{
            marginLeft: 16, background: "transparent", border: `1px solid ${T.gMed}`,
            color: T.white, borderRadius: 4, padding: "6px 14px",
            cursor: "pointer", fontFamily: T.font, fontSize: 13, display: "flex", alignItems: "center", gap: 6,
          }}
        >
          🛒 <span style={{ background: T.orange, borderRadius: "50%", width: 20, height: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: "bold" }}>{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}

function HeroHome({ setActivePlatform, setView }) {
  return (
    <div style={{ fontFamily: T.font, background: T.white }}>
      {/* Hero */}
      <div style={{
        background: T.black, color: T.white, textAlign: "center",
        padding: "80px 20px 60px",
        backgroundImage: "radial-gradient(circle at 70% 50%, #1a1a1a 0%, #000 60%)",
      }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: T.orange, marginBottom: 16 }}>
          ENTREPRENEUR · REALTOR · WELLNESS COACH
        </div>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: "bold", margin: "0 0 16px", lineHeight: 1.1 }}>
          Welcome to the<br />
          <span style={{ color: T.orange }}>Omni Khalila</span> Marketplace
        </h1>
        <p style={{ fontSize: 18, color: T.gMed, maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.6 }}>
          A multi-platform B2B hub for footwear wholesale, real estate services, and corporate wellness solutions.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {PLATFORMS.map(p => (
            <button key={p.id}
              onClick={() => { setActivePlatform(p.id); setView("platform"); }}
              style={{
                background: T.orange, color: T.white, border: "none",
                borderRadius: 4, padding: "14px 28px", fontSize: 15,
                fontWeight: "bold", cursor: "pointer", fontFamily: T.font,
              }}
            >{p.icon} Shop {p.label}</button>
          ))}
        </div>
      </div>

      {/* Platform Cards */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", fontSize: 28, fontWeight: "bold", marginBottom: 40, color: T.black }}>
          Our Three Platforms
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {PLATFORMS.map(p => (
            <div key={p.id}
              onClick={() => { setActivePlatform(p.id); setView("platform"); }}
              style={{
                border: `1px solid ${T.gLight}`, borderRadius: 8, padding: 32,
                cursor: "pointer", transition: "box-shadow 0.2s, transform 0.2s",
                background: T.white,
                borderTop: `4px solid ${p.color}`,
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontSize: 22, fontWeight: "bold", color: T.black, margin: "0 0 8px" }}>{p.label}</h3>
              <div style={{ fontSize: 12, color: p.color, fontWeight: "bold", letterSpacing: 1, marginBottom: 12 }}>{p.tagline}</div>
              <p style={{ color: T.gDark, fontSize: 14, lineHeight: 1.6, margin: "0 0 20px" }}>{p.desc}</p>
              <div style={{ color: T.orange, fontWeight: "bold", fontSize: 14 }}>Browse {p.products.length} listings →</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: T.black, padding: "40px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 24 }}>
          {[["3","Service Platforms"],["18","B2B Listings"],["Sizes 5–15","Footwear Range"],["PA & Beyond","Service Area"]].map(([val, lbl]) => (
            <div key={lbl} style={{ textAlign: "center", color: T.white }}>
              <div style={{ fontSize: 32, fontWeight: "bold", color: T.orange }}>{val}</div>
              <div style={{ fontSize: 13, color: T.gMed, marginTop: 4 }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>Get In Touch</h2>
        <p style={{ color: T.gDark, marginBottom: 24 }}>Ready to partner? Reach out directly.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
          {[["📧","khalila@omnikhalila.com"],["📞","(445) 274-8787"],["📍","Elkins Park, PA 19027"]].map(([ic, val]) => (
            <div key={val} style={{ fontSize: 14, color: T.gDark }}>
              <span style={{ marginRight: 6 }}>{ic}</span>{val}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, platform, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || null);
  const [qty, setQty] = useState(product.moq);

  return (
    <div style={{
      border: `1px solid ${T.gLight}`, borderRadius: 8, background: T.white,
      overflow: "hidden", display: "flex", flexDirection: "column",
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={e => e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.10)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}
    >
      {/* Image area */}
      <div style={{
        background: T.gLight, height: 140, display: "flex", alignItems: "center",
        justifyContent: "center", fontSize: 56, position: "relative",
      }}>
        {product.img}
        <div style={{
          position: "absolute", top: 10, right: 10,
          background: platform.color, color: T.white,
          fontSize: 10, fontWeight: "bold", padding: "3px 8px", borderRadius: 3,
          letterSpacing: 1,
        }}>{product.category}</div>
      </div>

      <div style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column" }}>
        <h4 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: "bold", color: T.black }}>{product.name}</h4>
        <div style={{ fontSize: 13, color: T.gDark, marginBottom: 12 }}>MOQ: {product.moq} units</div>

        {/* Size picker */}
        {product.sizes.length > 0 && (
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: T.gDark, marginBottom: 6, fontWeight: "bold" }}>SIZE</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {product.sizes.map(s => (
                <button key={s} onClick={() => setSelectedSize(s)} style={{
                  width: 34, height: 28, border: `1px solid ${selectedSize === s ? platform.color : T.gMed}`,
                  background: selectedSize === s ? platform.color : T.white,
                  color: selectedSize === s ? T.white : T.black,
                  borderRadius: 3, cursor: "pointer", fontSize: 11, fontFamily: T.font,
                }}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {/* Qty */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: T.gDark, fontWeight: "bold" }}>QTY</div>
          <button onClick={() => setQty(q => Math.max(product.moq, q - 1))} style={{ width: 28, height: 28, border: `1px solid ${T.gMed}`, background: T.white, cursor: "pointer", borderRadius: 3, fontFamily: T.font }}>−</button>
          <span style={{ minWidth: 30, textAlign: "center", fontSize: 14, fontWeight: "bold" }}>{qty}</span>
          <button onClick={() => setQty(q => q + 1)} style={{ width: 28, height: 28, border: `1px solid ${T.gMed}`, background: T.white, cursor: "pointer", borderRadius: 3, fontFamily: T.font }}>+</button>
        </div>

        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: T.black }}>{fmt(product.price * qty)}</div>
            <div style={{ fontSize: 11, color: T.gDark }}>{fmt(product.price)}/unit</div>
          </div>
          <button
            onClick={() => onAddToCart({ ...product, selectedSize, qty, platform: platform.label })}
            style={{
              background: T.orange, color: T.white, border: "none",
              borderRadius: 4, padding: "10px 18px", cursor: "pointer",
              fontFamily: T.font, fontWeight: "bold", fontSize: 13,
            }}
          >Add to Order</button>
        </div>
      </div>
    </div>
  );
}

function PlatformView({ platformId, cart, setCart }) {
  const platform = PLATFORMS.find(p => p.id === platformId);
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(platform.products.map(p => p.category))];

  const visible = filter === "All" ? platform.products : platform.products.filter(p => p.category === filter);

  const addToCart = (item) => {
    setCart(c => {
      const key = `${item.id}-${item.selectedSize}`;
      const existing = c.find(ci => `${ci.id}-${ci.selectedSize}` === key);
      if (existing) return c.map(ci => `${ci.id}-${ci.selectedSize}` === key ? { ...ci, qty: ci.qty + item.qty } : ci);
      return [...c, { ...item, cartKey: key }];
    });
  };

  return (
    <div style={{ fontFamily: T.font, background: T.white, minHeight: "80vh" }}>
      {/* Platform hero */}
      <div style={{ background: platform.color === T.black ? T.black : T.gLight, padding: "40px 20px", borderBottom: `3px solid ${T.orange}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>{platform.icon}</div>
          <h1 style={{ fontSize: 32, fontWeight: "bold", color: platform.color === T.black ? T.white : T.black, margin: "0 0 8px" }}>{platform.label}</h1>
          <div style={{ fontSize: 13, color: T.orange, fontWeight: "bold", letterSpacing: 1, marginBottom: 12 }}>{platform.tagline}</div>
          <p style={{ fontSize: 15, color: platform.color === T.black ? T.gMed : T.gDark, maxWidth: 500, lineHeight: 1.6, margin: 0 }}>{platform.desc}</p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ background: T.gLight, borderBottom: `1px solid ${T.gMed}`, padding: "12px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              background: filter === cat ? T.orange : T.white,
              color: filter === cat ? T.white : T.black,
              border: `1px solid ${filter === cat ? T.orange : T.gMed}`,
              borderRadius: 20, padding: "5px 14px", cursor: "pointer",
              fontFamily: T.font, fontSize: 13, fontWeight: filter === cat ? "bold" : "normal",
            }}>{cat}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {visible.map(p => (
            <ProductCard key={p.id} product={p} platform={platform} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CartView({ cart, setCart, setView }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const remove = (key) => setCart(c => c.filter(i => i.cartKey !== key));
  const updateQty = (key, qty) => {
    if (qty < 1) return;
    setCart(c => c.map(i => i.cartKey === key ? { ...i, qty } : i));
  };

  const [submitted, setSubmitted] = useState(false);

  if (submitted) return (
    <div style={{ fontFamily: T.font, textAlign: "center", padding: "80px 20px" }}>
      <div style={{ fontSize: 64, marginBottom: 24 }}>✅</div>
      <h2 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>Order Request Submitted!</h2>
      <p style={{ color: T.gDark, marginBottom: 24 }}>Khalila will contact you within 24 hours to confirm your B2B order.</p>
      <button onClick={() => { setCart([]); setView("home"); setSubmitted(false); }} style={{
        background: T.orange, color: T.white, border: "none", borderRadius: 4,
        padding: "12px 28px", cursor: "pointer", fontFamily: T.font, fontWeight: "bold", fontSize: 15,
      }}>Back to Marketplace</button>
    </div>
  );

  return (
    <div style={{ fontFamily: T.font, maxWidth: 900, margin: "0 auto", padding: "40px 20px" }}>
      <h2 style={{ fontSize: 28, fontWeight: "bold", marginBottom: 8 }}>Your Order</h2>
      <p style={{ color: T.gDark, marginBottom: 32 }}>Review your B2B selections before submitting a quote request.</p>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: T.gDark }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🛒</div>
          <p>Your cart is empty. Browse the platforms to add items.</p>
          <button onClick={() => setView("home")} style={{
            background: T.orange, color: T.white, border: "none", borderRadius: 4,
            padding: "10px 24px", cursor: "pointer", fontFamily: T.font, fontWeight: "bold", marginTop: 16,
          }}>Browse Marketplace</button>
        </div>
      ) : (
        <>
          {/* Items */}
          <div style={{ border: `1px solid ${T.gLight}`, borderRadius: 8, overflow: "hidden", marginBottom: 24 }}>
            {/* Header */}
            <div style={{ background: T.black, color: T.white, display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 40px", gap: 16, padding: "12px 20px", fontSize: 12, fontWeight: "bold", letterSpacing: 1 }}>
              <div>ITEM</div><div>PLATFORM</div><div>QTY</div><div>SUBTOTAL</div><div></div>
            </div>
            {cart.map(item => (
              <div key={item.cartKey} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 40px", gap: 16, padding: "16px 20px", borderTop: `1px solid ${T.gLight}`, alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "bold", fontSize: 14 }}>{item.img} {item.name}</div>
                  {item.selectedSize && <div style={{ fontSize: 12, color: T.gDark }}>Size: {item.selectedSize}</div>}
                  <div style={{ fontSize: 12, color: T.gDark }}>{fmt(item.price)}/unit</div>
                </div>
                <div style={{ fontSize: 12, color: T.gDark }}>{item.platform}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <button onClick={() => updateQty(item.cartKey, item.qty - 1)} style={{ width: 24, height: 24, border: `1px solid ${T.gMed}`, background: T.white, cursor: "pointer", borderRadius: 3 }}>−</button>
                  <span style={{ fontSize: 14, fontWeight: "bold", minWidth: 24, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.cartKey, item.qty + 1)} style={{ width: 24, height: 24, border: `1px solid ${T.gMed}`, background: T.white, cursor: "pointer", borderRadius: 3 }}>+</button>
                </div>
                <div style={{ fontWeight: "bold", fontSize: 15 }}>{fmt(item.price * item.qty)}</div>
                <button onClick={() => remove(item.cartKey)} style={{ background: "none", border: "none", cursor: "pointer", color: T.gMed, fontSize: 18 }}>×</button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <div style={{ width: 320, border: `1px solid ${T.gLight}`, borderRadius: 8, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14, color: T.gDark }}>
                <span>Subtotal ({cart.length} items)</span><span>{fmt(total)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14, color: T.gDark }}>
                <span>B2B Quote Request</span><span style={{ color: T.orange }}>FREE</span>
              </div>
              <div style={{ borderTop: `1px solid ${T.gLight}`, paddingTop: 12, marginTop: 12, display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: "bold" }}>
                <span>Estimated Total</span><span>{fmt(total)}</span>
              </div>
              <button onClick={() => setSubmitted(true)} style={{
                marginTop: 20, width: "100%", background: T.orange, color: T.white,
                border: "none", borderRadius: 4, padding: "14px", cursor: "pointer",
                fontFamily: T.font, fontWeight: "bold", fontSize: 15,
              }}>Submit Quote Request →</button>
              <div style={{ fontSize: 11, color: T.gMed, textAlign: "center", marginTop: 10 }}>
                Khalila will contact you within 24 hrs to finalize your order.
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("home");
  const [activePlatform, setActivePlatform] = useState(null);
  const [cart, setCart] = useState([]);

  return (
    <div style={{ minHeight: "100vh", background: T.white, fontFamily: T.font }}>
      <NavBar
        activePlatform={activePlatform}
        setActivePlatform={(id) => { setActivePlatform(id); }}
        cartCount={cart.reduce((s, i) => s + i.qty, 0)}
        setView={setView}
      />

      {view === "home" && <HeroHome setActivePlatform={(id) => { setActivePlatform(id); setView("platform"); }} setView={setView} />}
      {view === "platform" && activePlatform && <PlatformView platformId={activePlatform} cart={cart} setCart={setCart} />}
      {view === "cart" && <CartView cart={cart} setCart={setCart} setView={setView} />}
    </div>
  );
}
