import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const LOCATIONS = [
  { id: "boring-road", city: "Patna", name: "Boring Road", address: "5th Floor, Surya Vihar Complex, Near Patna Airport, Boring Road", phone: "+91 98765 43210", hours: "12:00 PM – 11:30 PM", capacity: 80 },
  { id: "patliputra", city: "Patna", name: "Patliputra", address: "1st Floor, Hira Panna Arcade, Patliputra Colony", phone: "+91 93456 78901", hours: "12:00 PM – 11:00 PM", capacity: 60 },
  { id: "gomti-nagar", city: "Lucknow", name: "Gomti Nagar", address: "2nd Floor, Vikalp Khand, Gomti Nagar, Lucknow", phone: "+91 91234 56789", hours: "12:00 PM – 11:00 PM", capacity: 70 },
];

const TIME_SLOTS = ["12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM","3:00 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM","10:30 PM","11:00 PM"];

// Simulate some pre-booked slots
const BOOKED_SLOTS = {
  "boring-road": ["12:00 PM","1:00 PM","8:00 PM","8:30 PM","9:00 PM"],
  "patliputra": ["12:30 PM","1:30 PM","7:30 PM","9:30 PM"],
  "gomti-nagar": ["12:00 PM","2:00 PM","8:00 PM","9:00 PM","10:00 PM"],
};

const MENU_ITEMS = {
  patna: [
    { name: "Dehati Chicken", price: "₹545", tag: "Signature", desc: "Rustic slow-cooked traditional village-style chicken curry with hand-ground spices.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop" },
    { name: "Grilled Fish", price: "₹625", tag: "Best Seller", desc: "Continental-style grilled fish with herb butter, seasonal vegetables and lemon caper sauce.", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800&auto=format&fit=crop" },
    { name: "Forest Paneer Tikka", price: "₹395", tag: "Vegetarian", desc: "Cubes of fresh paneer marinated in botanical herbs and char-grilled in a clay oven.", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop" },
    { name: "Jungle Biryani", price: "₹495", tag: "Chef Special", desc: "Aromatic slow-cooked dum biryani layered with caramelized onions and saffron milk.", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop" },
    { name: "Paradise Platter", price: "₹895", tag: "For Two", desc: "A grand sharing platter of our finest kebabs, tikkas and continental bites.", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop" },
    { name: "Chocolate Lava Cake", price: "₹295", tag: "Dessert", desc: "Warm dark chocolate fondant with a molten centre, served with vanilla gelato.", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop" },
  ],
  lucknow: [
    { name: "Lucknowi Galouti Kebab", price: "₹575", tag: "Heritage", desc: "Melt-in-mouth minced meat kebabs on roomali roti, a Nawabi legacy.", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop" },
    { name: "Dum Pukht Nihari", price: "₹645", tag: "Signature", desc: "Slow-cooked lamb shank in a rich bone marrow gravy, simmered overnight.", img: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?q=80&w=800&auto=format&fit=crop" },
    { name: "Awadhi Seekh Kebab", price: "₹425", tag: "Best Seller", desc: "Spiced minced lamb grilled over charcoal, served with green chutney.", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800&auto=format&fit=crop" },
    { name: "Shahi Tukda", price: "₹275", tag: "Dessert", desc: "Royal bread pudding soaked in saffron rabri, garnished with pistachios.", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop" },
  ],
};

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop", cat: "Ambiance", label: "Rooftop Canopy" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop", cat: "Food", label: "Signature Platter" },
  { src: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=1200&auto=format&fit=crop", cat: "Ambiance", label: "Evening Terrace" },
  { src: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop", cat: "Food", label: "Chef's Creation" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop", cat: "Venue", label: "Private Dining" },
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200&auto=format&fit=crop", cat: "Events", label: "Grand Celebration" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop", cat: "Food", label: "Farm-Fresh Dishes" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop", cat: "Ambiance", label: "Night Lights" },
  { src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=1200&auto=format&fit=crop", cat: "Food", label: "Dum Biryani" },
  { src: "https://images.unsplash.com/photo-1512132411229-c30391241dd8?q=80&w=1200&auto=format&fit=crop", cat: "Ambiance", label: "Botanical Corner" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop", cat: "Food", label: "Gourmet Experience" },
  { src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format&fit=crop", cat: "Events", label: "Corporate Mixer" },
];

const TESTIMONIALS = [
  { name: "Anjali Sharma", role: "Food Critic", text: "The ambiance is unmatched in Patna. It truly feels like a jungle sanctuary above the city. The Dehati Chicken is a must-try!", avatar: "https://i.pravatar.cc/150?u=anjali" },
  { name: "Rahul Verma", role: "Corporate Guest", text: "We hosted our company's annual dinner here. The event management team was impeccable. Every detail was perfect, from decor to cuisine.", avatar: "https://i.pravatar.cc/150?u=rahul" },
  { name: "Priya Kapoor", role: "Regular Guest", text: "A rooftop jungle in the middle of Lucknow – sounds impossible until you visit. The Galouti Kebabs are divine. We come back every month.", avatar: "https://i.pravatar.cc/150?u=priya" },
  { name: "Aditya Mishra", role: "Wedding Planner", text: "Foresto Paradise is my first recommendation for intimate weddings and receptions. The botanical backdrop photographs beautifully.", avatar: "https://i.pravatar.cc/150?u=aditya" },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function useMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const fn = () => setIsMobile(window.innerWidth < 860);
    fn();
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return isMobile;
}

function getDatesForNext14Days() {
  const dates = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push(d);
  }
  return dates;
}

function fmtDate(d) {
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

function fmtDateKey(d) {
  return d.toISOString().split("T")[0];
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function NavBar({ active, onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isMobile = useMobile();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About","Menu","Gallery","Locations","Events","Reserve"];
  
  const handleNav = (id) => {
    onNav(id);
    setOpen(false);
  };

  return (
    <header style={{
      position:"fixed",top:0,left:0,right:0,zIndex:1000,
      transition:"all .35s ease",
      background: scrolled || (isMobile && open) ? "rgba(16,32,20,.98)" : "transparent",
      backdropFilter: scrolled || (isMobile && open) ? "blur(14px)" : "none",
      padding: scrolled ? "10px 24px" : "18px 24px",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,.15)" : "none",
    }}>
      <div style={{maxWidth:1280,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        {/* Logo */}
        <div style={{fontFamily:"'Cormorant Garamond', 'Playfair Display', Georgia, serif",fontSize:isMobile?18:22,fontWeight:700,letterSpacing:"0.12em",color:"#D4AF37",cursor:"pointer"}} onClick={()=>handleNav("hero")}>
          FORESTO <span style={{fontStyle:"italic",color:"#fff"}}>PARADISE</span>
        </div>

        {/* Hamburger */}
        {isMobile && (
          <button onClick={()=>setOpen(!open)} style={{background:"none",border:"none",color:"#D4AF37",fontSize:24,cursor:"pointer",padding:8}}>
            {open ? "✕" : "☰"}
          </button>
        )}

        {/* Nav Links */}
        <nav style={{
          display: isMobile ? (open ? "flex" : "none") : "flex",
          flexDirection: isMobile ? "column" : "row",
          position: isMobile ? "absolute" : "static",
          top: isMobile ? "100%" : "auto",
          left: 0, right: 0,
          background: isMobile ? "rgba(16,32,20,.98)" : "transparent",
          padding: isMobile ? "24px" : 0,
          gap: isMobile ? 20 : 32,
          alignItems: "center",
          borderBottom: isMobile ? "1px solid rgba(212,175,55,.1)" : "none",
        }}>
          {links.map(l => (
            <button key={l} onClick={()=>handleNav(l.toLowerCase())} style={{
              background:"none",border:"none",cursor:"pointer",
              fontSize:12,letterSpacing:"0.15em",fontWeight:600,textTransform:"uppercase",
              color: active===l.toLowerCase() ? "#D4AF37" : "rgba(255,255,255,.85)",
              transition:"color .2s",padding:"4px 0",
              borderBottom: !isMobile && active===l.toLowerCase() ? "1px solid #D4AF37" : "1px solid transparent",
            }}>{l}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero({ onNav }) {
  const [loaded, setLoaded] = useState(false);
  const isMobile = useMobile();
  useEffect(() => { setTimeout(()=>setLoaded(true),80); }, []);
  return (
    <section id="hero" style={{position:"relative",height:"100vh",minHeight:isMobile?600:700,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,zIndex:0}}>
        <img src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=2070&auto=format&fit=crop"
          alt="Foresto Paradise" style={{width:"100%",height:"100%",objectFit:"cover",transform:isMobile?"scale(1)":"scale(1.06)",transition:"transform 12s ease",filter:"brightness(.6)"}} />
        <div style={{position:"absolute",inset:0,background:"linear-gradient(to bottom, rgba(0,0,0,.5) 0%, rgba(16,32,20,.65) 60%, rgba(16,32,20,.95) 100%)"}} />
      </div>
      <div style={{position:"relative",zIndex:2,textAlign:"center",padding:"0 20px",maxWidth:900,opacity: loaded?1:0, transform: loaded?"translateY(0)":"translateY(24px)", transition:"all .9s cubic-bezier(.22,1,.36,1)"}}>
        <div style={{fontSize:isMobile?9:11,letterSpacing:"0.4em",textTransform:"uppercase",color:"#D4AF37",marginBottom:isMobile?16:20,fontWeight:600}}>
          ✦ Urban Jungle Sanctuary · Est. 2017 ✦
        </div>
        <h1 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?"clamp(32px,10vw,48px)":"clamp(46px,8vw,96px)",fontWeight:700,color:"#fff",lineHeight:1.1,marginBottom:isMobile?20:24}}>
          Where Nature Meets<br /><em style={{color:"#D4AF37"}}>Gastronomy</em>
        </h1>
        <p style={{color:"rgba(255,255,255,.75)",fontSize:isMobile?15:18,maxWidth:540,margin:"0 auto 32px",lineHeight:1.6}}>
          A rooftop jungle retreat in Patna &amp; Lucknow — multi-cuisine fine dining beneath an open sky draped in living greenery.
        </p>
        <div style={{display:"flex",gap:isMobile?12:16,justifyContent:"center",flexDirection:isMobile?"column":"row",alignItems:"center"}}>
          <button onClick={()=>onNav("reserve")} style={{width:isMobile?"100%":"auto",background:"#D4AF37",color:"#102014",border:"none",padding:"14px 32px",borderRadius:50,fontSize:13,fontWeight:700,letterSpacing:"0.1em",cursor:"pointer",boxShadow:"0 8px 32px rgba(212,175,55,.3)"}}>
            Reserve Your Table
          </button>
          <button onClick={()=>onNav("menu")} style={{width:isMobile?"100%":"auto",background:"rgba(255,255,255,.1)",color:"#fff",border:"1px solid rgba(255,255,255,.2)",padding:"14px 32px",borderRadius:50,fontSize:13,fontWeight:600,letterSpacing:"0.1em",cursor:"pointer",backdropFilter:"blur(8px)"}}>
            Explore Menu
          </button>
        </div>
      </div>
    </section>
  );
}

function About() {
  const isMobile = useMobile();
  return (
    <section id="about" style={{padding:isMobile?"64px 24px":"100px 32px",background:"#fff",overflow:"hidden"}}>
      <div style={{maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:isMobile?48:80,alignItems:"center"}}>
        <div style={{position:"relative", display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, alignItems:"end"}}>
          <div style={{position:"absolute",top:-16,left:-16,width:isMobile?200:320,height:isMobile?200:320,background:"rgba(212,175,55,.07)",borderRadius:"50%",zIndex:0}} />
          <div style={{position:"relative",zIndex:1,borderRadius:16,overflow:"hidden",boxShadow:"0 20px 48px rgba(16,32,20,.15)",transform:"rotate(-1.5deg)"}}>
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop"
              alt="Interior" style={{width:"100%",height:isMobile?280:440,objectFit:"cover",display:"block"}} />
          </div>
          <div style={{position:"relative",zIndex:1,borderRadius:16,overflow:"hidden",boxShadow:"0 20px 48px rgba(16,32,20,.15)",transform:"rotate(2.5deg)", marginBottom:32}}>
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop"
              alt="Dining" style={{width:"100%",height:isMobile?200:340,objectFit:"cover",display:"block"}} />
          </div>
          <div style={{position:"absolute",bottom:0,right:isMobile?0:-20,background:"#D4AF37",padding:isMobile?"16px 20px":"24px 32px",borderRadius:12,boxShadow:"0 12px 32px rgba(212,175,55,.3)",zIndex:2}}>
            <div style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?28:40,fontWeight:700,color:"#102014",lineHeight:1}}>2017</div>
            <div style={{fontSize:9,letterSpacing:"0.15em",textTransform:"uppercase",color:"rgba(16,32,20,.7)",marginTop:2}}>Established</div>
          </div>
        </div>
        <div>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Our Story</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#1B3022",lineHeight:1.1,marginBottom:24}}>
            An Escape Into<br /><em style={{color:"#D4AF37"}}>Lush Greenery</em>
          </h2>
          <p style={{color:"#555",fontSize:15,lineHeight:1.75,marginBottom:20}}>
            Foresto Paradise is more than just a restaurant — it's a sanctuary. Since our establishment in 2017, we have dedicated ourselves to creating an immersive rooftop dining experience.
          </p>
          {[["🍃 North Indian","Dehati curries & biryanis"],["🥩 Continental","Grills & classics"],["🥢 Oriental","Asian signatures"]].map(([t,d])=>(
            <div key={t} style={{display:"flex",alignItems:"center",gap:12,marginBottom:12,padding:"10px 16px",background:"rgba(27,48,34,.03)",borderRadius:10,borderLeft:"3px solid #D4AF37"}}>
              <div style={{fontWeight:700,color:"#1B3022",minWidth:isMobile?110:140,fontSize:13}}>{t}</div>
              <div style={{color:"#888",fontSize:12}}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Menu() {
  const [tab, setTab] = useState("patna");
  const isMobile = useMobile();
  const items = tab==="patna" ? MENU_ITEMS.patna : MENU_ITEMS.lucknow;
  const tagColors = { Signature:"#D4AF37", "Best Seller":"#2E7D52", Vegetarian:"#5a9e6f", "Chef Special":"#8B5E3C", "For Two":"#a0522d", Dessert:"#b94a8b", Heritage:"#6a4c93" };
  return (
    <section id="menu" style={{padding:isMobile?"64px 20px":"100px 32px",background:"#1B3022"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:isMobile?40:64}}>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>The Culinary Journey</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#fff",lineHeight:1.1}}>
            Explore Our <em style={{color:"#D4AF37"}}>Menu</em>
          </h2>
        </div>
        {/* Tabs */}
        <div style={{display:"flex",justifyContent:"center",marginBottom:isMobile?32:56}}>
          <div style={{display:"inline-flex",background:"rgba(255,255,255,.08)",borderRadius:50,padding:4,border:"1px solid rgba(255,255,255,.12)"}}>
            {[["patna","Patna"],["lucknow","Lucknow"]].map(([v,l])=>(
              <button key={v} onClick={()=>setTab(v)} style={{
                background: tab===v?"#D4AF37":"transparent",
                color: tab===v?"#102014":"rgba(255,255,255,.8)",
                border:"none",padding:isMobile?"8px 20px":"10px 32px",borderRadius:50,
                fontSize:isMobile?11:13,fontWeight:700,letterSpacing:"0.08em",cursor:"pointer",transition:"all .25s"
              }}>{l}</button>
            ))}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(auto-fill,minmax(380px,1fr))",gap:isMobile?16:24}}>
          {items.map(item=>(
            <div key={item.name} style={{display:"flex",gap:16,padding:isMobile?14:20,background:"rgba(255,255,255,.05)",borderRadius:16,border:"1px solid rgba(255,255,255,.08)",cursor:"default"}}>
              <div style={{position:"relative",flexShrink:0,width:isMobile?80:110,height:isMobile?80:110,borderRadius:12,overflow:"hidden"}}>
                <img src={item.img} alt={item.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                <div style={{position:"absolute",top:4,left:4,background:tagColors[item.tag]||"#D4AF37",color:"#fff",fontSize:isMobile?7:9,fontWeight:700,letterSpacing:"0.12em",padding:"2px 5px",borderRadius:4,textTransform:"uppercase"}}>{item.tag}</div>
              </div>
              <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"center"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                  <div style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?16:18,fontWeight:700,color:"#fff"}}>{item.name}</div>
                  <div style={{color:"#D4AF37",fontWeight:700,fontSize:isMobile?14:16,flexShrink:0,marginLeft:8}}>{item.price}</div>
                </div>
                <p style={{color:"rgba(255,255,255,.6)",fontSize:isMobile?11:12,lineHeight:1.6}}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Atmosphere() {
  const isMobile = useMobile();
  return (
    <section style={{position:"relative", height:isMobile?350:500, overflow:"hidden", display:"flex", alignItems:"center", justifyContent:"center"}}>
      <img src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=2000&auto=format&fit=crop" 
        alt="Atmosphere" style={{position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", filter:"brightness(0.5)"}} />
      <div style={{position:"relative", zIndex:1, textAlign:"center", padding:24}}>
        <div style={{fontSize:isMobile?10:12, letterSpacing:"0.4em", textTransform:"uppercase", color:"#D4AF37", fontWeight:700, marginBottom:12}}>The Experience</div>
        <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif", fontSize:isMobile?28:48, fontWeight:700, color:"#fff", maxWidth:800}}>
          Dine Amidst the <em style={{color:"#D4AF37"}}>Whispering Leaves</em> and the Open Sky
        </h2>
      </div>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const isMobile = useMobile();
  const cats = ["All","Ambiance","Food","Events","Venue"];
  const filtered = filter==="All" ? GALLERY : GALLERY.filter(g=>g.cat===filter);
  return (
    <section id="gallery" style={{padding:isMobile?"64px 20px":"100px 32px",background:"#0e1e13"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:isMobile?32:56}}>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Visual Journey</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#fff"}}>
            The <em style={{color:"#D4AF37"}}>Gallery</em>
          </h2>
        </div>
        {/* Filter tabs */}
        <div style={{display:"flex",justifyContent:"center",gap:6,marginBottom:32,flexWrap:"wrap"}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={{
              background: filter===c?"#D4AF37":"rgba(255,255,255,.05)",
              color: filter===c?"#102014":"rgba(255,255,255,.7)",
              border:"1px solid "+(filter===c?"#D4AF37":"rgba(255,255,255,.1)"),
              padding:isMobile?"6px 14px":"8px 22px",borderRadius:50,fontSize:isMobile?10:12,fontWeight:700,letterSpacing:"0.1em",cursor:"pointer",transition:"all .2s",textTransform:"uppercase"
            }}>{c}</button>
          ))}
        </div>
        {/* Masonry-style grid */}
        <div style={{display:"grid",gridTemplateColumns:isMobile?"repeat(2,1fr)":"repeat(3,1fr)",gap:isMobile?8:12}}>
          {filtered.map((g,i)=>(
            <div key={g.src+i} onClick={()=>setLightbox(g)}
              style={{position:"relative",overflow:"hidden",borderRadius:12,cursor:"zoom-in",
                gridRow: !isMobile && i%5===0?"span 2":"span 1",
                aspectRatio: !isMobile && i%5===0?"":"4/3",
                minHeight: !isMobile && i%5===0?400:isMobile?140:220}}>
              <img src={g.src} alt={g.label} style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}} />
              {/* Overlay - visible on hover or simplified for mobile */}
              <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(to top,rgba(0,0,0,.8),transparent)",padding:isMobile?"16px 10px 8px":"32px 16px 14px",pointerEvents:"none"}}>
                <div style={{color:"#fff",fontSize:isMobile?11:13,fontWeight:600}}>{g.label}</div>
                {!isMobile && <div style={{color:"#D4AF37",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase"}}>{g.cat}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Lightbox */}
      {lightbox && (
        <div onClick={()=>setLightbox(null)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.95)",zIndex:9999,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
          <div onClick={e=>e.stopPropagation()} style={{position:"relative",maxWidth:1000,width:"100%"}}>
            <img src={lightbox.src} alt={lightbox.label} style={{width:"100%",maxHeight:"85vh",objectFit:"contain",borderRadius:12}} />
            <button onClick={()=>setLightbox(null)} style={{position:"absolute",top:-40,right:0,background:"none",border:"none",color:"#fff",fontSize:32,cursor:"pointer"}}>✕</button>
          </div>
        </div>
      )}
    </section>
  );
}

function Locations({ onReserve }) {
  const isMobile = useMobile();
  return (
    <section id="locations" style={{padding:isMobile?"64px 24px":"100px 32px",background:"#f9f7f2"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:isMobile?40:64}}>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Find Us</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#1B3022"}}>
            Our <em style={{color:"#D4AF37"}}>Locations</em>
          </h2>
        </div>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(auto-fill,minmax(360px,1fr))",gap:isMobile?20:28}}>
          {LOCATIONS.map(loc=>(
            <div key={loc.id} style={{background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 8px 32px rgba(0,0,0,.05)",border:"1px solid rgba(0,0,0,.05)"}}>
              <div style={{position:"relative",height:isMobile?180:200,overflow:"hidden"}}>
                <img src={`https://images.unsplash.com/photo-${loc.id==="boring-road"?"1517248135467-4c7edcad34c4":loc.id==="patliputra"?"1559339352-11d035aa65de":"1514362545857-3bc16c4c7d1b"}?q=80&w=800&auto=format&fit=crop`}
                  alt={loc.name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
                <div style={{position:"absolute",top:12,right:12,background:"rgba(255,255,255,.9)",padding:"3px 10px",borderRadius:50,fontSize:9,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:"#1B3022"}}>{loc.city}</div>
                <div style={{position:"absolute",bottom:12,left:12,color:"#fff",fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?20:24,fontWeight:700}}>{loc.name}</div>
              </div>
              <div style={{padding:isMobile?20:28}}>
                <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
                  {[["📍",loc.address],["📞",loc.phone],["👥",`Capacity: ${loc.capacity}`]].map(([icon,val])=>(
                    <div key={val} style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                      <span style={{fontSize:12}}>{icon}</span>
                      <span style={{color:"#666",fontSize:12,lineHeight:1.4}}>{val}</span>
                    </div>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  <a href={`https://maps.google.com/?q=Foresto+Paradise+${loc.name}+${loc.city}`} target="_blank" rel="noopener noreferrer"
                    style={{textAlign:"center",border:"1.5px solid #D4AF37",color:"#D4AF37",padding:"10px 0",borderRadius:10,fontSize:11,fontWeight:700,textDecoration:"none"}}>
                    Directions
                  </a>
                  <button onClick={()=>onReserve(loc.id)} style={{background:"#1B3022",color:"#fff",border:"none",padding:"10px 0",borderRadius:10,fontSize:11,fontWeight:700,cursor:"pointer"}}>
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reserve({ preselect }) {
  const dates = getDatesForNext14Days();
  const isMobile = useMobile();
  const [loc, setLoc] = useState(preselect || LOCATIONS[0].id);
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState(null);
  const [guests, setGuests] = useState(2);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState("");
  const [notes, setNotes] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  useEffect(()=>{ if(preselect) setLoc(preselect); },[preselect]);

  const bookedForLoc = BOOKED_SLOTS[loc] || [];
  const extraBooked = dateIdx % 3 === 0 ? ["2:00 PM","10:30 PM"] : dateIdx % 3 === 1 ? ["3:00 PM","11:00 PM"] : [];
  const allBooked = [...bookedForLoc, ...extraBooked];
  const locData = LOCATIONS.find(l=>l.id===loc);

  function handleConfirm() {
    if (!name || !phone || !slot) return;
    const ref = "FP" + Math.floor(Math.random()*90000+10000);
    setBookingRef(ref);
    setStep(3);
  }

  return (
    <section id="reserve" style={{padding:isMobile?"64px 20px":"100px 32px",background:"#1B3022",position:"relative",overflow:"hidden"}}>
      <div style={{maxWidth:960,margin:"0 auto",position:"relative",zIndex:1}}>
        <div style={{textAlign:"center",marginBottom:isMobile?32:56}}>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Secure Your Seat</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#fff"}}>
            Reserve a <em style={{color:"#D4AF37"}}>Table</em>
          </h2>
        </div>

        <div style={{background:"rgba(255,255,255,.04)",borderRadius:isMobile?16:24,border:"1px solid rgba(255,255,255,.1)",overflow:"hidden"}}>
          <div style={{display:"flex",borderBottom:"1px solid rgba(255,255,255,.08)"}}>
            {[["1",isMobile?"Slot":"Choose Slot"],["2",isMobile?"Info":"Details"],["3",isMobile?"Done":"Confirmed"]].map(([n,l],i)=>(
              <div key={n} style={{flex:1,padding:isMobile?"14px 10px":"18px 24px",display:"flex",alignItems:"center",justifyContent:"center",gap:8,background: step===i+1?"rgba(212,175,55,.1)":"transparent",borderBottom: step===i+1?"2px solid #D4AF37":"2px solid transparent"}}>
                <div style={{width:20,height:20,borderRadius:"50%",background: step>i?"#D4AF37":"rgba(255,255,255,.1)",color: step>i?"#102014":"rgba(255,255,255,.5)",fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>{step>i+1?"✓":n}</div>
                <span style={{fontSize:10,fontWeight:600,color: step===i+1?"#D4AF37":"rgba(255,255,255,.4)",textTransform:"uppercase"}}>{l}</span>
              </div>
            ))}
          </div>

          <div style={{padding:isMobile?"24px 16px":"40px"}}>
            {step===1 && (
              <div>
                <div style={{marginBottom:24}}>
                  <Label>Location</Label>
                  <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"repeat(3,1fr)",gap:10,marginTop:8}}>
                    {LOCATIONS.map(l=>(
                      <button key={l.id} onClick={()=>{setLoc(l.id);setSlot(null);}} style={{
                        border:"1.5px solid "+(loc===l.id?"#D4AF37":"rgba(255,255,255,.1)"),
                        background: loc===l.id?"rgba(212,175,55,.1)":"rgba(255,255,255,.04)",
                        borderRadius:10,padding:"10px 14px",cursor:"pointer",textAlign:"left"
                      }}>
                        <div style={{fontSize:9,color:"#D4AF37",fontWeight:700,marginBottom:2}}>{l.city}</div>
                        <div style={{color:"#fff",fontWeight:700,fontSize:13}}>{l.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{marginBottom:24}}>
                  <Label>Date</Label>
                  <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:8,marginTop:8}}>
                    {dates.map((d,i)=>(
                      <button key={i} onClick={()=>{setDateIdx(i);setSlot(null);}} style={{
                        flexShrink:0,padding:"10px 14px",borderRadius:10,border:"1.5px solid "+(dateIdx===i?"#D4AF37":"rgba(255,255,255,.1)"),
                        background: dateIdx===i?"rgba(212,175,55,.1)":"rgba(255,255,255,.04)",
                        color: dateIdx===i?"#D4AF37":"rgba(255,255,255,.7)",cursor:"pointer"
                      }}>
                        <div style={{fontSize:9,fontWeight:700}}>{d.toLocaleDateString("en-IN",{weekday:"short"})}</div>
                        <div style={{fontSize:16,fontWeight:700}}>{d.getDate()}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{marginBottom:24}}>
                  <Label>Guests: {guests}</Label>
                  <div style={{display:"flex",alignItems:"center",gap:16,marginTop:8}}>
                    <button onClick={()=>setGuests(g=>Math.max(1,g-1))} style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.1)",border:"none",color:"#fff",fontSize:18}}>−</button>
                    <button onClick={()=>setGuests(g=>Math.min(20,g+1))} style={{width:32,height:32,borderRadius:"50%",background:"rgba(255,255,255,.1)",border:"none",color:"#fff",fontSize:18}}>+</button>
                  </div>
                </div>

                <div>
                  <Label>Time Slot</Label>
                  <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(80px,1fr))",gap:6,marginTop:8}}>
                    {TIME_SLOTS.map(s => {
                      const isBooked = allBooked.includes(s);
                      const isSelected = slot===s;
                      return (
                        <button key={s} disabled={isBooked} onClick={()=>setSlot(s)} style={{
                          padding:isMobile?"8px 4px":"10px 8px",borderRadius:8,fontSize:11,fontWeight:600,
                          border:"1.5px solid "+(isSelected?"#D4AF37":isBooked?"rgba(255,255,255,.05)":"rgba(255,255,255,.1)"),
                          background: isSelected?"rgba(212,175,55,.2)":isBooked?"rgba(255,255,255,.02)":"rgba(255,255,255,.04)",
                          color: isSelected?"#D4AF37":isBooked?"rgba(255,255,255,.15)":"rgba(255,255,255,.7)",
                        }}>{s}</button>
                      );
                    })}
                  </div>
                </div>

                <button onClick={()=>{ if(slot) setStep(2); }} style={{
                  marginTop:24,width:"100%",background: slot?"#D4AF37":"rgba(255,255,255,.08)",
                  color: slot?"#102014":"rgba(255,255,255,.3)",
                  border:"none",padding:isMobile?"14px":"16px",borderRadius:12,fontSize:14,fontWeight:700
                }}>
                  {slot ? `Continue → ${slot}` : "Select a time"}
                </button>
              </div>
            )}

            {step===2 && (
              <div>
                <div style={{display:"flex",flexDirection:"column",gap:16}}>
                  <div><Label>Name *</Label><Input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" /></div>
                  <div><Label>Phone *</Label><Input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Phone number" type="tel" /></div>
                  <div style={{gridColumn:"span 2"}}>
                    <Label>Requests</Label>
                    <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={2} placeholder="Any special requests?" style={{...inputStyle,marginTop:8,fontSize:13}} />
                  </div>
                </div>
                <button onClick={handleConfirm} style={{marginTop:24,width:"100%",background:"#D4AF37",color:"#102014",border:"none",padding:"14px",borderRadius:12,fontSize:14,fontWeight:700}}>
                  Confirm ✓
                </button>
              </div>
            )}

            {step===3 && (
              <div style={{textAlign:"center",padding:"20px 0"}}>
                <div style={{fontSize:40,marginBottom:16}}>✓</div>
                <h3 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:28,fontWeight:700,color:"#D4AF37",marginBottom:8}}>Confirmed!</h3>
                <div style={{background:"rgba(212,175,55,.08)",padding:"16px",borderRadius:12,margin:"16px 0"}}>
                  <div style={{color:"#fff",fontSize:20,fontWeight:700,fontFamily:"monospace"}}>{bookingRef}</div>
                </div>
                <button onClick={()=>setStep(1)} style={{background:"rgba(255,255,255,.1)",border:"none",color:"#fff",padding:"10px 20px",borderRadius:8,fontSize:12,fontWeight:600}}>Back to Home</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  width:"100%",background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.12)",
  borderRadius:10,padding:"12px 16px",color:"#fff",fontSize:14,outline:"none",
  fontFamily:"inherit",boxSizing:"border-box",
};

function Input({ value, onChange, placeholder, type="text" }) {
  return <input value={value} onChange={onChange} placeholder={placeholder} type={type}
    style={{...inputStyle,marginTop:8}} onFocus={e=>e.target.style.borderColor="#D4AF37"} onBlur={e=>e.target.style.borderColor="rgba(255,255,255,.12)"} />;
}

function Label({ children }) {
  return <div style={{fontSize:10,letterSpacing:"0.2em",textTransform:"uppercase",color:"rgba(255,255,255,.5)",fontWeight:700}}>{children}</div>;
}

function Events() {
  const isMobile = useMobile();
  const [sent,setSent]=useState(false);
  return (
    <section id="events" style={{padding:isMobile?"64px 20px":"100px 32px",background:"#f9f7f2",position:"relative"}}>
      <div style={{maxWidth:1280,margin:"0 auto",display:"grid",gridTemplateColumns:isMobile?"1fr":"1fr 1fr",gap:isMobile?48:80,alignItems:"center"}}>
        <div>
          <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Celebrations</div>
          <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?36:52,fontWeight:700,color:"#1B3022",lineHeight:1.1,marginBottom:20}}>
            Paradise <em style={{color:"#D4AF37"}}>Events</em>
          </h2>
          <p style={{color:"#666",fontSize:15,lineHeight:1.75,marginBottom:24}}>
            From intimate parties to corporate galas, we provide the perfect botanical backdrop.
          </p>
          {[
            {t:"Parties", d:"Up to 200 guests with décor", img:"https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=400&auto=format&fit=crop"},
            {t:"Corporate", d:"Custom menus & PA system", img:"https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=400&auto=format&fit=crop"},
            {t:"Weddings", d:"Canopy-draped terrace", img:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=400&auto=format&fit=crop"}
          ].map((ev)=>(
            <div key={ev.t} style={{display:"flex",gap:12,marginBottom:12,padding:12,background:"#fff",borderRadius:12,boxShadow:"0 2px 12px rgba(0,0,0,.03)", alignItems:"center"}}>
              <img src={ev.img} alt={ev.t} style={{width:60, height:60, borderRadius:8, objectFit:"cover"}} />
              <div>
                <div style={{fontWeight:700,color:"#1B3022",fontSize:14}}>{ev.t}</div>
                <div style={{color:"#888",fontSize:11}}>{ev.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"#1B3022",borderRadius:20,padding:isMobile?"24px":"40px"}}>
          <h3 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:24,fontWeight:700,color:"#D4AF37",marginBottom:24,textAlign:"center"}}>Event Inquiry</h3>
          {sent ? (
            <div style={{textAlign:"center",color:"#D4AF37",padding:"20px 0"}}>Sent! We'll contact you soon.</div>
          ) : (
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <Input placeholder="Your name" />
              <Input placeholder="Phone number" type="tel" />
              <button onClick={()=>setSent(true)} style={{background:"#D4AF37",color:"#102014",border:"none",padding:"14px",borderRadius:10,fontSize:14,fontWeight:700,marginTop:8}}>Send Inquiry</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [cur, setCur] = useState(0);
  const isMobile = useMobile();
  return (
    <section style={{padding:isMobile?"64px 20px":"80px 32px",background:"#fff"}}>
      <div style={{maxWidth:860,margin:"0 auto",textAlign:"center"}}>
        <div style={{fontSize:10,letterSpacing:"0.3em",textTransform:"uppercase",color:"#D4AF37",fontWeight:700,marginBottom:12}}>Guest Experiences</div>
        <h2 style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:isMobile?32:44,fontWeight:700,color:"#1B3022",marginBottom:isMobile?32:48}}>
          Voices of <em style={{color:"#D4AF37"}}>Paradise</em>
        </h2>
        <div style={{background:"#f9f7f2",borderRadius:24,padding:isMobile?"32px 20px":"48px",minHeight:isMobile?180:200,position:"relative",marginBottom:24}}>
          <p style={{color:"#555",fontSize:isMobile?15:18,lineHeight:1.7,fontStyle:"italic",marginBottom:20}}>"{TESTIMONIALS[cur].text}"</p>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
            <img src={TESTIMONIALS[cur].avatar} alt={TESTIMONIALS[cur].name} style={{width:40,height:40,borderRadius:"50%",border:"2px solid #D4AF37"}} />
            <div style={{textAlign:"left"}}>
              <div style={{fontWeight:700,color:"#1B3022",fontSize:14}}>{TESTIMONIALS[cur].name}</div>
              <div style={{color:"#D4AF37",fontSize:10,textTransform:"uppercase"}}>{TESTIMONIALS[cur].role}</div>
            </div>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",gap:8}}>
          {TESTIMONIALS.map((_,i)=>(
            <button key={i} onClick={()=>setCur(i)} style={{width: i===cur?24:8,height:8,borderRadius:4,background:i===cur?"#D4AF37":"rgba(27,48,34,.1)",border:"none"}} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ onNav }) {
  const isMobile = useMobile();
  return (
    <footer style={{background:"#0e1a10",color:"#fff",padding:isMobile?"48px 24px 24px":"64px 32px 32px"}}>
      <div style={{maxWidth:1280,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:isMobile?"1fr":"2fr 1fr 1fr 1fr",gap:isMobile?32:48,marginBottom:48}}>
          <div>
            <div style={{fontFamily:"'Cormorant Garamond','Playfair Display',Georgia,serif",fontSize:22,fontWeight:700,color:"#D4AF37",marginBottom:12}}>FORESTO PARADISE</div>
            <p style={{color:"rgba(255,255,255,.5)",fontSize:13,lineHeight:1.7}}>Established in 2017, providing a lush rooftop escape in the heart of the city.</p>
          </div>
          {!isMobile && (
            <>
              <div>
                <h4 style={{fontSize:11,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginBottom:16}}>Navigate</h4>
                {["About","Menu","Gallery","Locations","Events","Reserve"].map(l=>(
                  <button key={l} onClick={()=>onNav(l.toLowerCase())} style={{display:"block",background:"none",border:"none",color:"rgba(255,255,255,.6)",fontSize:13,padding:"4px 0",textAlign:"left"}}>{l}</button>
                ))}
              </div>
              <div>
                <h4 style={{fontSize:11,textTransform:"uppercase",color:"rgba(255,255,255,.4)",marginBottom:16}}>Contact</h4>
                <div style={{color:"rgba(255,255,255,.6)",fontSize:13}}>hello@forestoparadise.com</div>
              </div>
            </>
          )}
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,.05)",paddingTop:24,textAlign:"center"}}>
          <span style={{color:"rgba(255,255,255,.3)",fontSize:10}}>© 2026 Foresto Paradise. Patna & Lucknow</span>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [reservePreselect, setReservePreselect] = useState(null);

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior:"smooth", block:"start" });
    setActiveSection(id);
  }

  function handleNav(id) {
    scrollTo(id);
  }

  function handleReserve(locId) {
    setReservePreselect(locId);
    scrollTo("reserve");
  }

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",background:"#fff",minHeight:"100vh"}}>
      <NavBar active={activeSection} onNav={handleNav} />
      <Hero onNav={handleNav} />
      <About />
      <Menu />
      <Atmosphere />
      <Gallery />
      <Locations onReserve={handleReserve} />
      <Reserve preselect={reservePreselect} />
      <Events />
      <Testimonials />
      <Footer onNav={handleNav} />
    </div>
  );
}
