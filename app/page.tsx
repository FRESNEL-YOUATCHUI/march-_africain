"use client";

import { useEffect, useMemo, useState } from "react";

type View = "shop" | "orders" | "seller" | "courier" | "admin";
type Category = "Tous" | "Mode" | "Maison" | "Électronique" | "Beauté" | "Épicerie";

type Product = {
  id: number;
  name: string;
  category: Exclude<Category, "Tous">;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  seller: string;
  city: string;
  badge?: string;
  image: string;
  color: string;
};

type CartItem = Product & { quantity: number };

const products: Product[] = [
  { id: 1, name: "Sac Naya en cuir tressé", category: "Mode", price: 28500, oldPrice: 34000, rating: 4.9, reviews: 126, seller: "Atelier Naya", city: "Dakar", badge: "-16%", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80", color: "#d9aa79" },
  { id: 2, name: "Écouteurs sans fil Pulse", category: "Électronique", price: 19900, rating: 4.7, reviews: 89, seller: "Tech360", city: "Abidjan", badge: "Top vente", image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=700&q=80", color: "#dbe4e7" },
  { id: 3, name: "Panier mural Sira", category: "Maison", price: 14500, rating: 4.8, reviews: 64, seller: "Maison Sira", city: "Bamako", badge: "Artisanal", image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=700&q=80", color: "#d4b17d" },
  { id: 4, name: "Beurre de karité pur", category: "Beauté", price: 6500, oldPrice: 8000, rating: 4.9, reviews: 214, seller: "Natura Sahel", city: "Ouagadougou", badge: "Bio", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80", color: "#e8d4af" },
  { id: 5, name: "Chemise Kente moderne", category: "Mode", price: 22000, rating: 4.6, reviews: 48, seller: "Kente Lab", city: "Accra", badge: "Nouveau", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80", color: "#9c4438" },
  { id: 6, name: "Café arabica des collines", category: "Épicerie", price: 8500, rating: 4.8, reviews: 75, seller: "Kivu Origins", city: "Goma", badge: "Commerce juste", image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=700&q=80", color: "#6c4532" },
  { id: 7, name: "Lampe Nomade solaire", category: "Maison", price: 17000, rating: 4.7, reviews: 102, seller: "Sunu Energy", city: "Thiès", badge: "Solaire", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80", color: "#c99e55" },
  { id: 8, name: "Montre connectée Move", category: "Électronique", price: 32500, oldPrice: 39000, rating: 4.5, reviews: 57, seller: "Tech360", city: "Abidjan", badge: "-17%", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80", color: "#b8b9b6" },
];

const formatMoney = (value: number) => new Intl.NumberFormat("fr-FR").format(value) + " F CFA";

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    cart: <><path d="M3 3h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L21 6H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>,
    truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
    rotate: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></>,
    star: <path d="m12 2 3 6 6.6 1-4.8 4.7 1.2 6.6-6-3.1-6 3.1 1.2-6.6L2.4 9 9 8Z"/>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    arrow: <path d="m9 18 6-6-6-6"/>,
    package: <><path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="m3 8 9 5 9-5v9l-9 5-9-5Z"/><path d="M12 13v9"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{paths[name]}</svg>;
}

export default function Home() {
  const [view, setView] = useState<View>("shop");
  const [category, setCategory] = useState<Category>("Tous");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [orderDone, setOrderDone] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [toast, setToast] = useState("");
  const [mobileNav, setMobileNav] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ma-cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);
  useEffect(() => { localStorage.setItem("ma-cart", JSON.stringify(cart)); }, [cart]);

  const filtered = useMemo(() => products.filter(p =>
    (category === "Tous" || p.category === category) &&
    (p.name + p.seller + p.city).toLowerCase().includes(query.toLowerCase())
  ), [category, query]);
  const cartCount = cart.reduce((n, i) => n + i.quantity, 0);
  const subtotal = cart.reduce((n, i) => n + i.price * i.quantity, 0);

  function flash(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  }
  function addToCart(product: Product) {
    setCart(items => items.some(i => i.id === product.id)
      ? items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...items, { ...product, quantity: 1 }]);
    flash(`${product.name} ajouté au panier`);
  }
  function updateQuantity(id: number, delta: number) {
    setCart(items => items.map(i => i.id === id ? { ...i, quantity: i.quantity + delta } : i).filter(i => i.quantity > 0));
  }
  function navigate(next: View) { setView(next); setMobileNav(false); window.scrollTo({ top: 0, behavior: "smooth" }); }

  return (
    <main>
      {toast && <div className="toast"><span><Icon name="check" size={16}/></span>{toast}</div>}
      <div className="trustbar">Livraison offerte dès 35 000 F CFA <span>•</span> Paiement 100% sécurisé</div>
      <header className="header">
        <button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)} aria-label="Menu"><Icon name="menu"/></button>
        <button className="brand" onClick={() => navigate("shop")}><span className="brand-mark">M</span><span>Marché<br/><b>Afrique</b></span></button>
        <nav className={mobileNav ? "nav open" : "nav"}>
          <button className={view === "shop" ? "active" : ""} onClick={() => navigate("shop")}>Boutique</button>
          <button className={view === "orders" ? "active" : ""} onClick={() => navigate("orders")}>Mes commandes</button>
          <button className={view === "seller" ? "active" : ""} onClick={() => navigate("seller")}>Vendre</button>
          <button className={view === "courier" ? "active" : ""} onClick={() => navigate("courier")}>Livrer</button>
          <button className={view === "admin" ? "active" : ""} onClick={() => navigate("admin")}>Admin</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button desktop-only" aria-label="Compte"><Icon name="user"/></button>
          <button className="cart-button" onClick={() => setCartOpen(true)} aria-label="Panier"><Icon name="cart"/><span>{cartCount}</span></button>
        </div>
      </header>

      {view === "shop" && <ShopView query={query} setQuery={setQuery} category={category} setCategory={setCategory} products={filtered} addToCart={addToCart} favorites={favorites} setFavorites={setFavorites}/>} 
      {view === "orders" && <OrdersView orderDone={orderDone}/>} 
      {view === "seller" && <SellerView/>}
      {view === "courier" && <CourierView flash={flash}/>} 
      {view === "admin" && <AdminView/>}

      <footer>
        <div className="footer-brand"><span className="brand-mark">M</span><div><strong>Marché Afrique</strong><p>Le meilleur de l’Afrique, livré chez vous.</p></div></div>
        <div><strong>Aide</strong><a>Centre d’aide</a><a>Livraison & retours</a><a>Paiements</a></div>
        <div><strong>Pour les pros</strong><a onClick={() => navigate("seller")}>Devenir vendeur</a><a onClick={() => navigate("courier")}>Devenir livreur</a></div>
        <div><strong>Nous suivre</strong><p className="social">in &nbsp; ◉ &nbsp; f</p></div>
        <small>© 2026 Marché Afrique. Tous droits réservés.</small>
      </footer>

      {cartOpen && <div className="overlay" onMouseDown={() => setCartOpen(false)}>
        <aside className="cart-drawer" onMouseDown={e => e.stopPropagation()}>
          <div className="drawer-head"><div><p>Votre panier</p><span>{cartCount} article{cartCount !== 1 ? "s" : ""}</span></div><button className="icon-button" onClick={() => setCartOpen(false)}><Icon name="close"/></button></div>
          <div className="cart-list">
            {cart.length === 0 ? <div className="empty-state"><Icon name="cart" size={44}/><h3>Votre panier est vide</h3><p>De belles trouvailles vous attendent.</p><button className="primary" onClick={() => setCartOpen(false)}>Découvrir la boutique</button></div> : cart.map(item => <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name}/><div className="cart-info"><b>{item.name}</b><span>{item.seller}</span><strong>{formatMoney(item.price)}</strong><div className="quantity"><button onClick={() => updateQuantity(item.id, -1)}><Icon name="minus" size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, 1)}><Icon name="plus" size={14}/></button></div></div>
            </div>)}
          </div>
          {cart.length > 0 && <div className="cart-summary"><div><span>Sous-total</span><strong>{formatMoney(subtotal)}</strong></div><div><span>Livraison</span><em>{subtotal >= 35000 ? "Offerte" : formatMoney(2500)}</em></div><hr/><div className="total"><span>Total</span><strong>{formatMoney(subtotal + (subtotal >= 35000 ? 0 : 2500))}</strong></div><button className="primary full" onClick={() => setCheckout(true)}>Passer la commande <Icon name="arrow"/></button><small><Icon name="shield" size={14}/> Paiement protégé jusqu’à la livraison</small></div>}
        </aside>
      </div>}

      {checkout && <CheckoutModal total={subtotal + (subtotal >= 35000 ? 0 : 2500)} onClose={() => setCheckout(false)} onComplete={() => { setCheckout(false); setCartOpen(false); setCart([]); setOrderDone(true); navigate("orders"); flash("Commande confirmée avec succès"); }}/>} 
    </main>
  );
}

function ShopView({ query, setQuery, category, setCategory, products, addToCart, favorites, setFavorites }: { query:string; setQuery:(v:string)=>void; category:Category; setCategory:(v:Category)=>void; products:Product[]; addToCart:(p:Product)=>void; favorites:number[]; setFavorites:React.Dispatch<React.SetStateAction<number[]>> }) {
  const categories: Category[] = ["Tous", "Mode", "Maison", "Électronique", "Beauté", "Épicerie"];
  return <>
    <section className="hero">
      <div className="hero-copy"><span className="eyebrow">La marketplace africaine de confiance</span><h1>Tout ce que vous aimez,<br/><em>plus près de vous.</em></h1><p>Des produits authentiques, des vendeurs vérifiés et une livraison suivie. Simplement.</p><div className="searchbox"><Icon name="search"/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Que recherchez-vous ?"/><button onClick={() => document.getElementById("catalogue")?.scrollIntoView({behavior:"smooth"})}>Rechercher</button></div><div className="hero-proof"><span><Icon name="shield"/> Vendeurs vérifiés</span><span><Icon name="truck"/> Livraison suivie</span><span><Icon name="rotate"/> Retours faciles</span></div></div>
      <div className="hero-visual"><div className="sun"></div><div className="pattern"></div><img src="https://images.unsplash.com/photo-1618375531912-867984bdfd87?auto=format&fit=crop&w=900&q=85" alt="Artisanat africain"/><div className="floating-card"><span className="mini-icon"><Icon name="shield"/></span><div><b>Achat protégé</b><small>Votre argent est sécurisé</small></div></div></div>
    </section>

    <section className="benefits"><div><span><Icon name="shield"/></span><p><b>Paiement sécurisé</b><small>Mobile Money, carte ou à la livraison</small></p></div><div><span><Icon name="truck"/></span><p><b>Livraison intelligente</b><small>Suivez votre colis en temps réel</small></p></div><div><span><Icon name="rotate"/></span><p><b>Retours simplifiés</b><small>Vous changez d’avis ? Aucun souci.</small></p></div></section>

    <section className="catalogue" id="catalogue">
      <div className="section-head"><div><span className="eyebrow">Sélection du moment</span><h2>Des trouvailles qui ont du sens</h2></div><button className="link-button">Voir tout <Icon name="arrow"/></button></div>
      <div className="category-tabs">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={c === category ? "active" : ""}>{c}</button>)}</div>
      <div className="product-grid">{products.map(product => <article className="product-card" key={product.id}>
        <div className="product-image" style={{background: product.color}}><img src={product.image} alt={product.name}/>{product.badge && <span className="badge">{product.badge}</span>}<button className={favorites.includes(product.id) ? "favorite active" : "favorite"} onClick={() => setFavorites(v => v.includes(product.id) ? v.filter(id => id !== product.id) : [...v, product.id])}><Icon name="heart"/></button></div>
        <div className="product-body"><div className="seller-line"><span className="verified">✓</span>{product.seller}<small>{product.city}</small></div><h3>{product.name}</h3><div className="rating"><Icon name="star" size={14}/> <b>{product.rating}</b><span>({product.reviews})</span></div><div className="price"><strong>{formatMoney(product.price)}</strong>{product.oldPrice && <del>{formatMoney(product.oldPrice)}</del>}<button onClick={() => addToCart(product)} aria-label={`Ajouter ${product.name}`}><Icon name="plus"/></button></div></div>
      </article>)}</div>
      {products.length === 0 && <div className="no-result"><Icon name="search" size={42}/><h3>Aucun produit trouvé</h3><p>Essayez un autre mot ou une autre catégorie.</p></div>}
    </section>

    <section className="seller-cta"><div><span className="eyebrow light">Vous êtes commerçant ?</span><h2>Votre boutique mérite<br/>plus de clients.</h2><p>Rejoignez des milliers de vendeurs et gérez simplement vos ventes, votre stock et vos paiements.</p><button>Ouvrir ma boutique <Icon name="arrow"/></button></div><div className="cta-stats"><div><b>0 F</b><span>pour commencer</span></div><div><b>48 h</b><span>pour être en ligne</span></div><div><b>100%</b><span>paiements suivis</span></div></div></section>
  </>;
}

function OrdersView({ orderDone }: { orderDone: boolean }) {
  return <section className="dashboard-page"><div className="page-title"><span className="eyebrow">Espace client</span><h1>Mes commandes</h1><p>Suivez vos achats et retrouvez leur historique.</p></div>
    <div className="order-card"><div className="order-card-head"><div><span>Commande #MA-260621</span><b>{orderDone ? "Confirmée aujourd’hui" : "18 juin 2026"}</b></div><span className="status green">{orderDone ? "Paiement confirmé" : "En livraison"}</span></div>
      <div className="order-product"><div className="order-icon"><Icon name="package" size={30}/></div><div><b>{orderDone ? "Votre nouvelle commande" : "Sac Naya en cuir tressé"}</b><span>{orderDone ? "Préparation par le vendeur" : "Atelier Naya · 1 article"}</span></div><strong>{orderDone ? "Commande reçue" : "28 500 F CFA"}</strong></div>
      <div className="timeline">{["Commande confirmée", "Préparation", "Expédiée", "Livrée"].map((s,i) => <div key={s} className={i <= (orderDone ? 0 : 2) ? "done" : ""}><span>{i <= (orderDone ? 0 : 2) ? "✓" : i+1}</span><p>{s}<small>{i === 0 ? "Validée" : i === 1 && !orderDone ? "19 juin" : i === 2 && !orderDone ? "Aujourd’hui" : "À venir"}</small></p></div>)}</div>
      <div className="delivery-box"><Icon name="map"/><div><b>{orderDone ? "Livraison estimée sous 2 à 4 jours" : "Votre colis est à 3,2 km"}</b><span>{orderDone ? "Vous recevrez un SMS avant le passage du livreur." : "Moussa se dirige vers votre adresse · Arrivée estimée 16:40"}</span></div><button>Voir le suivi</button></div>
    </div>
  </section>;
}

function SellerView() {
  return <section className="dashboard-page"><div className="page-title split"><div><span className="eyebrow">Boutique Atelier Naya</span><h1>Bonjour, Awa 👋</h1><p>Voici l’essentiel de votre activité aujourd’hui.</p></div><button className="primary"><Icon name="plus"/> Ajouter un produit</button></div>
    <div className="metric-grid"><Metric icon="chart" label="Chiffre d’affaires" value="842 500 F" delta="+12,4%"/><Metric icon="package" label="Commandes" value="47" delta="+8 aujourd’hui"/><Metric icon="star" label="Note boutique" value="4,9 / 5" delta="126 avis"/><Metric icon="truck" label="À expédier" value="6" delta="Action requise" alert/></div>
    <div className="dashboard-grid"><div className="panel wide"><div className="panel-head"><div><h3>Ventes des 7 derniers jours</h3><span>Progression régulière</span></div><b>+18,2%</b></div><div className="chart-bars">{[38,55,43,68,61,85,74].map((h,i)=><div key={i}><span style={{height:`${h}%`}}></span><small>{["Lun","Mar","Mer","Jeu","Ven","Sam","Dim"][i]}</small></div>)}</div></div><div className="panel"><div className="panel-head"><div><h3>Stock faible</h3><span>À réapprovisionner</span></div></div>{products.slice(0,3).map((p,i)=><div className="stock-row" key={p.id}><img src={p.image}/><div><b>{p.name}</b><span>{[3,5,7][i]} unités restantes</span></div><button>Gérer</button></div>)}</div></div>
  </section>;
}

function Metric({icon,label,value,delta,alert}:{icon:string;label:string;value:string;delta:string;alert?:boolean}) { return <div className="metric"><span className={alert ? "metric-icon alert" : "metric-icon"}><Icon name={icon}/></span><p>{label}<b>{value}</b><small className={alert ? "red" : "green-text"}>{delta}</small></p></div> }

function CourierView({flash}:{flash:(m:string)=>void}) {
  const [accepted,setAccepted]=useState(false);
  return <section className="dashboard-page"><div className="page-title"><span className="eyebrow">Application livreur</span><h1>Bonjour, Moussa</h1><p>3 livraisons prévues aujourd’hui · Dakar Plateau</p></div>
    <div className="courier-layout"><div className="route-map"><div className="map-grid"></div><span className="map-point one">1</span><span className="map-point two">2</span><span className="map-point three">3</span><div className="route-line"></div><div className="route-summary"><b>18,4 km</b><span>Itinéraire optimisé · 1h 35min</span></div></div><div className="panel delivery-list"><div className="panel-head"><div><h3>Prochaine livraison</h3><span>#MA-260618-042</span></div><span className="status amber">Prioritaire</span></div><div className="client-avatar">FD</div><h3>Fatou Diop</h3><p>Rue 10 x Corniche, près de la pharmacie<br/><b>Dakar, Fann Résidence</b></p><div className="delivery-details"><span><b>1 colis</b> · 1,2 kg</span><span>Paiement effectué</span></div><button className="primary full" onClick={()=>{setAccepted(true);flash("Livraison démarrée — bonne route !")}}>{accepted ? "Livraison en cours" : "Démarrer la livraison"} <Icon name="arrow"/></button><button className="secondary full">Appeler la cliente</button></div></div>
  </section>;
}

function AdminView() {
  return <section className="dashboard-page admin"><div className="page-title"><span className="eyebrow">Centre de contrôle</span><h1>Vue d’ensemble</h1><p>Surveillez l’activité, la confiance et les flux financiers.</p></div>
    <div className="metric-grid"><Metric icon="chart" label="GMV ce mois" value="24,8 M F" delta="+14,7%"/><Metric icon="user" label="Utilisateurs actifs" value="12 480" delta="+326 cette semaine"/><Metric icon="package" label="Commandes actives" value="1 284" delta="96,2% réussies"/><Metric icon="shield" label="Alertes risque" value="17" delta="5 critiques" alert/></div>
    <div className="dashboard-grid"><div className="panel wide"><div className="panel-head"><div><h3>Activité marketplace</h3><span>Volume de commandes par jour</span></div><span className="status green">Systèmes opérationnels</span></div><div className="chart-bars admin-bars">{[46,58,49,72,66,90,82,62,77,86,70,94].map((h,i)=><div key={i}><span style={{height:`${h}%`}}></span><small>{i+1}</small></div>)}</div></div><div className="panel"><div className="panel-head"><div><h3>À examiner</h3><span>File de modération</span></div></div>{[["KYC vendeurs","12","Identités en attente"],["Produits signalés","7","Vérification requise"],["Litiges ouverts","9","3 hors SLA"],["Alertes fraude","5","Risque élevé"]].map((r,i)=><div className="review-row" key={r[0]}><span className={i===3?"danger":""}>{r[1]}</span><div><b>{r[0]}</b><small>{r[2]}</small></div><Icon name="arrow"/></div>)}</div></div>
  </section>;
}

function CheckoutModal({total,onClose,onComplete}:{total:number;onClose:()=>void;onComplete:()=>void}) {
  const [step,setStep]=useState(1); const [method,setMethod]=useState("wave");
  return <div className="overlay modal-overlay" onMouseDown={onClose}><div className="checkout-modal" onMouseDown={e=>e.stopPropagation()}><div className="drawer-head"><div><p>Finaliser la commande</p><span>Étape {step} sur 2</span></div><button className="icon-button" onClick={onClose}><Icon name="close"/></button></div>{step===1?<div className="checkout-content"><h3>Où devons-nous livrer ?</h3><div className="form-grid"><label>Prénom et nom<input defaultValue="Fatou Diop"/></label><label>Téléphone<input defaultValue="+221 77 000 00 00"/></label><label className="span-2">Quartier / ville<input defaultValue="Fann Résidence, Dakar"/></label><label className="span-2">Repère utile<textarea defaultValue="Rue 10, près de la pharmacie — portail bleu"/></label></div><button className="primary full" onClick={()=>setStep(2)}>Continuer vers le paiement <Icon name="arrow"/></button></div>:<div className="checkout-content"><h3>Choisissez votre paiement</h3><div className="payment-methods">{[["wave","W","Wave","Paiement instantané"],["orange","O","Orange Money","Confirmez sur votre téléphone"],["cod","₣","À la livraison","Espèces ou Mobile Money"]].map(m=><button key={m[0]} className={method===m[0]?"selected":""} onClick={()=>setMethod(m[0])}><span>{m[1]}</span><div><b>{m[2]}</b><small>{m[3]}</small></div><i>{method===m[0]?"✓":""}</i></button>)}</div><div className="checkout-total"><span>Total à payer</span><strong>{formatMoney(total)}</strong></div><button className="primary full" onClick={onComplete}>Confirmer la commande <Icon name="shield"/></button><small className="secure-note"><Icon name="shield" size={14}/> Transaction de démonstration — aucun débit réel</small></div>}</div></div>;
}
