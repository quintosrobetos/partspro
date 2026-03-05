import { useState, useRef } from "react";

// ── LQM Design System (matched from lqm-assessment) ─────────────────────────
const E_BLUE   = "#00C8FF";
const E_BLUE2  = "#0EA5E9";
const E_GLOW   = "rgba(0,200,255,0.15)";
const BG       = "#070F1E";
const DARK     = "#0D1830";
const DARK2    = "#111E38";
const PANEL    = "rgba(255,255,255,0.055)";
const BORDER   = "rgba(0,200,255,0.18)";
const BORDER2  = "rgba(255,255,255,0.09)";
const WHITE    = "#FFFFFF";
const MUTED    = "rgba(255,255,255,0.62)";
const DIMMED   = "rgba(255,255,255,0.32)";
const AMBER    = "#FBBF24";
const GREEN    = "#22C55E";
const FONTS    = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');`;

// ── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_VEHICLES = {
  "BMW123":  { make:"BMW", model:"3 Series", variant:"320d M Sport",   year:2019, engine:"2.0L Diesel",  vin:"WBA8E9G50JNU61234", color:"Mineral Grey",    mileage:"67,450", fuel:"Diesel",  transmission:"Automatic" },
  "AB19XYZ": { make:"BMW", model:"5 Series", variant:"530e M Sport",   year:2019, engine:"2.0L Hybrid",  vin:"WBA13DK050NCJ5678", color:"Black Sapphire",  mileage:"42,100", fuel:"Hybrid",  transmission:"Automatic" },
  "DEFAULT": { make:"BMW", model:"1 Series", variant:"118i Sport",     year:2021, engine:"1.5L Petrol",  vin:"WBA7J910X07K9012",  color:"Alpine White",    mileage:"18,340", fuel:"Petrol",  transmission:"Manual"    },
};

const PARTS_CATEGORIES = [
  { id:"brakes",     label:"Brakes & ABS",      icon:"⬡" },
  { id:"engine",     label:"Engine & Timing",   icon:"◈" },
  { id:"suspension", label:"Suspension",        icon:"⊕" },
  { id:"filters",    label:"Filters & Service", icon:"◎" },
  { id:"electrical", label:"Electrical",        icon:"⚛" },
  { id:"cooling",    label:"Cooling System",    icon:"△" },
];

const MOCK_PARTS = {
  brakes: [
    { id:"p1",  partNo:"34116799979", name:"Front Brake Disc",     description:"Ventilated brake disc, front axle",    cost:67.50,  stock:4,  delivery:"Same Day" },
    { id:"p2",  partNo:"34116797756", name:"Front Brake Pads Set", description:"Brake pad set with wear indicator",    cost:38.20,  stock:8,  delivery:"Same Day" },
    { id:"p3",  partNo:"34216799831", name:"Rear Brake Disc",      description:"Solid brake disc, rear axle",         cost:52.40,  stock:2,  delivery:"Next Day" },
    { id:"p4",  partNo:"34216766065", name:"Rear Brake Pads Set",  description:"Brake pad set with EPB",              cost:44.80,  stock:6,  delivery:"Same Day" },
  ],
  engine: [
    { id:"p5",  partNo:"11127807173", name:"Valve Cover Gasket",   description:"Cylinder head cover seal",            cost:24.60,  stock:3,  delivery:"Same Day" },
    { id:"p6",  partNo:"11281436877", name:"Timing Chain Kit",     description:"Complete timing chain set",           cost:186.00, stock:1,  delivery:"Next Day" },
    { id:"p7",  partNo:"11281435508", name:"Chain Tensioner",      description:"Timing chain tensioner assembly",     cost:62.30,  stock:5,  delivery:"Same Day" },
  ],
  suspension: [
    { id:"p11", partNo:"31126775965", name:"Front Control Arm",    description:"Lower control arm with ball joint",   cost:94.50,  stock:3,  delivery:"Same Day" },
    { id:"p12", partNo:"33526779812", name:"Rear Shock Absorber",  description:"Rear spring strut insert",            cost:128.00, stock:2,  delivery:"Next Day" },
  ],
  filters: [
    { id:"p8",  partNo:"11427953129", name:"Oil Filter Element",   description:"Engine oil filter with housing",      cost:12.40,  stock:15, delivery:"Same Day" },
    { id:"p9",  partNo:"13717534825", name:"Air Filter",           description:"Engine air filter element",           cost:18.90,  stock:10, delivery:"Same Day" },
    { id:"p10", partNo:"64319237787", name:"Cabin Air Filter",     description:"Pollen / activated carbon filter",    cost:22.10,  stock:7,  delivery:"Same Day" },
  ],
  electrical: [
    { id:"p13", partNo:"12527512462", name:"Lambda Sensor",        description:"Oxygen sensor pre-cat",              cost:78.40,  stock:4,  delivery:"Same Day" },
    { id:"p14", partNo:"13627566984", name:"Fuel Pressure Sensor", description:"High pressure fuel sensor",          cost:56.20,  stock:6,  delivery:"Same Day" },
  ],
  cooling: [
    { id:"p15", partNo:"17117600973", name:"Water Pump",           description:"Coolant pump with thermostat",       cost:148.60, stock:2,  delivery:"Same Day" },
    { id:"p16", partNo:"17118621096", name:"Radiator",             description:"Engine cooling radiator",            cost:214.30, stock:1,  delivery:"Next Day" },
  ],
};

const SUPPLIERS = ["TPS Birmingham", "GSF Car Parts", "Euro Car Parts", "Andrew Page"];
const MARKUP    = 0.40;
const fmt       = n => `£${n.toFixed(2)}`;

// ── Shared Components ────────────────────────────────────────────────────────
function Logo({ size = "md" }) {
  const big = size === "lg";
  return (
    <div style={{ textAlign:"center", display:"inline-flex", flexDirection:"column", alignItems:"center", gap:4 }}>
      <div style={{ display:"flex", alignItems:"center", gap: big ? 10 : 7 }}>
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize: big ? 38 : 22, letterSpacing:4, color:E_BLUE, lineHeight:1 }}>LQM</span>
        <div style={{ width:1, height: big ? 30 : 18, background:BORDER }} />
        <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize: big ? 28 : 16, letterSpacing:3, color:WHITE, lineHeight:1 }}>PARTS</span>
      </div>
      <div style={{ fontSize: big ? 10 : 8, color:DIMMED, letterSpacing:3, fontFamily:"'Space Grotesk',sans-serif", textTransform:"uppercase" }}>
        The Learning Quantum Method · Trade Portal
      </div>
    </div>
  );
}

function Panel({ children, style = {}, glow }) {
  return (
    <div style={{
      background: glow ? `linear-gradient(135deg,${E_GLOW},rgba(0,0,0,0.2))` : PANEL,
      border: `1px solid ${glow ? BORDER : BORDER2}`,
      borderRadius:16, padding:"22px 24px",
      boxShadow: glow ? `0 0 30px rgba(0,200,255,0.08)` : "none",
      ...style
    }}>{children}</div>
  );
}

function SLabel({ children, color = E_BLUE }) {
  return <p style={{ fontSize:11, fontWeight:700, letterSpacing:".16em", textTransform:"uppercase", color, marginBottom:14, fontFamily:"'Space Grotesk',sans-serif" }}>{children}</p>;
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function LQMParts() {
  const [step, setStep]               = useState(0);
  const [plate, setPlate]             = useState("");
  const [vehicle, setVehicle]         = useState(null);
  const [loading, setLoading]         = useState(false);
  const [activeCategory, setActiveCategory] = useState("brakes");
  const [basket, setBasket]           = useState([]);
  const [quote, setQuote]             = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(SUPPLIERS[0]);
  const [approvalStatus, setApprovalStatus]     = useState(null);
  const [approvalStep, setApprovalStep]         = useState(0);
  const [customerName, setCustomerName]   = useState("James Thornton");
  const [customerPhone, setCustomerPhone] = useState("07712 345 678");

  const handleLookup = () => {
    if (!plate.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const key = plate.toUpperCase().replace(/\s/g,"");
      setVehicle(MOCK_VEHICLES[key] || MOCK_VEHICLES["DEFAULT"]);
      setLoading(false);
      setStep(1);
    }, 1400);
  };

  const toggleBasket = part =>
    setBasket(prev => prev.find(p => p.id === part.id)
      ? prev.filter(p => p.id !== part.id)
      : [...prev, { ...part, qty:1 }]);

  const inBasket = id => basket.find(p => p.id === id);

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    setBasket(prev => prev.map(p => p.id === id ? { ...p, qty } : p));
  };

  const buildQuote = () => {
    const lines = basket.map(p => ({
      ...p,
      tradePrice:  p.cost,
      retailPrice: +(p.cost * (1 + MARKUP)).toFixed(2),
      lineTotal:   +(p.cost * (1 + MARKUP) * p.qty).toFixed(2),
    }));
    const subtotal = +lines.reduce((s,l) => s + l.lineTotal, 0).toFixed(2);
    const vat      = +(subtotal * 0.20).toFixed(2);
    setQuote({ lines, subtotal, vat, total: +(subtotal + vat).toFixed(2) });
    setStep(3);
  };

  const sendForApproval = () => {
    setStep(4); setApprovalStep(1);
    setTimeout(() => setApprovalStep(2), 1800);
    setTimeout(() => setApprovalStep(3), 3600);
  };

  const handleApproval = approved => {
    setApprovalStatus(approved ? "approved" : "declined");
    setApprovalStep(4);
  };

  const reset = () => {
    setStep(0); setPlate(""); setVehicle(null); setBasket([]);
    setQuote(null); setApprovalStatus(null); setApprovalStep(0); setActiveCategory("brakes");
  };

  const STEPS = ["⬡ Lookup","◈ Vehicle","◎ Parts","△ Quote","⚛ Approve"];

  return (
    <div style={{ fontFamily:"'Space Grotesk',sans-serif", background:BG, minHeight:"100vh", color:WHITE }}>
      <style>{`
        ${FONTS}
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:${BG};}
        ::-webkit-scrollbar-thumb{background:${E_BLUE};border-radius:2px;}
        @keyframes blurIn{from{opacity:0;filter:blur(8px);transform:translateY(10px)}to{opacity:1;filter:blur(0);transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        @keyframes pop{0%{transform:scale(1.5)}100%{transform:scale(1)}}
        @keyframes checkPop{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
        .anim{animation:blurIn .5s ease both}
        .spin{animation:spin 1s linear infinite}
        .pulse{animation:pulse 2.5s ease infinite}
        .pop{animation:pop .25s cubic-bezier(.175,.885,.32,1.275)}
        .checkmark{animation:checkPop .4s cubic-bezier(.175,.885,.32,1.275) forwards}
        .part-card{transition:transform .2s,border-color .2s,box-shadow .2s}
        .part-card:hover{transform:translateY(-2px);border-color:${BORDER} !important;box-shadow:0 0 20px rgba(0,200,255,0.1)}
        .cat-tab{transition:all .15s ease;cursor:pointer;}
        .cat-tab:hover{background:${E_GLOW} !important}
        .lqm-btn{transition:all .15s ease;cursor:pointer;}
        .lqm-btn:hover{filter:brightness(1.15);transform:translateY(-1px);box-shadow:0 6px 24px rgba(0,200,255,0.3)}
        .lqm-ghost:hover{background:${E_GLOW} !important;border-color:${BORDER} !important}
        input::placeholder{color:${DIMMED}}
        input:focus{outline:none;border-color:${BORDER} !important}
        .progress-fill{transition:width .6s cubic-bezier(.4,0,.2,1)}
      `}</style>

      {/* ── Header ── */}
      <div style={{ background:DARK, borderBottom:`1px solid ${BORDER2}`, padding:"0 28px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
          <Logo />
          <div style={{ display:"flex", alignItems:"center", gap:20 }}>
            {basket.length > 0 && step >= 2 && (
              <div onClick={() => step >= 2 && buildQuote()} style={{ display:"flex", alignItems:"center", gap:8, background:E_GLOW, border:`1px solid ${BORDER}`, borderRadius:100, padding:"6px 16px", cursor:"pointer" }}>
                <span style={{ fontSize:11, color:E_BLUE, letterSpacing:1 }}>BASKET</span>
                <span className="pop" key={basket.length} style={{ background:E_BLUE, color:BG, borderRadius:"50%", width:20, height:20, display:"grid", placeItems:"center", fontSize:10, fontWeight:700 }}>{basket.length}</span>
              </div>
            )}
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div className="pulse" style={{ width:7, height:7, borderRadius:"50%", background:GREEN }} />
              <span style={{ fontSize:10, color:DIMMED, letterSpacing:2 }}>LIVE</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div style={{ height:2, background:BORDER2 }}>
        <div className="progress-fill" style={{ height:"100%", width:`${(step/4)*100}%`, background:`linear-gradient(90deg,${E_BLUE},${E_BLUE2})`, boxShadow:`0 0 10px ${E_BLUE}` }} />
      </div>

      {/* ── Step nav ── */}
      <div style={{ background:`${DARK2}cc`, borderBottom:`1px solid ${BORDER2}`, padding:"0 28px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex" }}>
          {STEPS.map((s, i) => (
            <div key={i} onClick={() => step > i && setStep(i)} style={{
              padding:"13px 20px", fontSize:10, letterSpacing:2, fontWeight:600,
              color: step === i ? E_BLUE : step > i ? MUTED : DIMMED,
              borderBottom: step === i ? `2px solid ${E_BLUE}` : "2px solid transparent",
              cursor: step > i ? "pointer" : "default", transition:"color .2s",
              fontFamily:"'Space Grotesk',sans-serif",
              textShadow: step === i ? `0 0 20px ${E_BLUE}` : "none",
            }}>{s}</div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth:1120, margin:"0 auto", padding:"40px 28px" }}>

        {/* ══════════════════ STEP 0 — LOOKUP ══════════════════ */}
        {step === 0 && (
          <div className="anim" style={{ maxWidth:580, margin:"40px auto 0" }}>
            <div style={{ textAlign:"center", marginBottom:40 }}>
              <div style={{ display:"inline-block", background:E_GLOW, border:`1px solid ${BORDER}`, borderRadius:100, padding:"5px 16px", fontSize:11, color:E_BLUE, fontWeight:700, letterSpacing:".1em", textTransform:"uppercase", marginBottom:20 }}>⚛ BMW Edition — Phase 1</div>
              <Logo size="lg" />
              <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:18, fontStyle:"italic", color:MUTED, marginTop:16, lineHeight:1.6 }}>"Small shifts, consistently honoured, produce quantum results."</p>
            </div>

            <Panel glow style={{ marginBottom:20 }}>
              <SLabel>Registration Lookup</SLabel>
              <div style={{ display:"flex", gap:12, marginBottom:16 }}>
                {/* UK plate */}
                <div style={{ flex:1, display:"flex", background:"#F5C518", borderRadius:8, overflow:"hidden", border:"3px solid #F5C518" }}>
                  <div style={{ background:"#003399", padding:"12px 10px", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:2 }}>
                    <div style={{ fontSize:7, color:"#F5C518", letterSpacing:1 }}>★★★</div>
                    <div style={{ fontSize:7, color:WHITE, letterSpacing:1 }}>UK</div>
                  </div>
                  <input
                    value={plate}
                    onChange={e => setPlate(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleLookup()}
                    placeholder="AB19 XYZ"
                    style={{
                      flex:1, background:"#F5C518", border:"none", outline:"none",
                      fontFamily:"'Bebas Neue',sans-serif", fontSize:30, color:"#000",
                      textAlign:"center", letterSpacing:6, padding:"12px 16px",
                      textTransform:"uppercase",
                    }}
                  />
                </div>
                <button className="lqm-btn" onClick={handleLookup} disabled={loading || !plate.trim()} style={{
                  background: E_BLUE, border:"none", borderRadius:8, color:BG,
                  padding:"12px 24px", fontFamily:"'Bebas Neue',sans-serif",
                  fontSize:18, letterSpacing:2, minWidth:80,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  opacity: !plate.trim() ? 0.4 : 1,
                }}>
                  {loading
                    ? <span className="spin" style={{ width:18, height:18, border:`2px solid rgba(7,15,30,0.3)`, borderTopColor:BG, borderRadius:"50%", display:"block" }} />
                    : "GO"}
                </button>
              </div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {["BMW123","AB19XYZ","TRY ANY PLATE"].map(p => (
                  <button key={p} className="lqm-ghost" onClick={() => setPlate(p === "TRY ANY PLATE" ? "DE21BMW" : p)} style={{
                    background:"transparent", border:`1px solid ${BORDER2}`, borderRadius:100,
                    color:DIMMED, fontSize:10, letterSpacing:1.5, padding:"5px 14px", cursor:"pointer"
                  }}>{p}</button>
                ))}
              </div>
            </Panel>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
              {[["⬡","DVLA API","Live registration data"],["◈","BMW ETK","OE parts catalogue"],["⊕","TPS / GSF","Trade pricing"]].map(([icon,title,sub]) => (
                <Panel key={title}>
                  <div style={{ fontSize:20, color:E_BLUE, marginBottom:8 }}>{icon}</div>
                  <div style={{ fontSize:11, color:WHITE, fontWeight:600, letterSpacing:1, marginBottom:4 }}>{title}</div>
                  <div style={{ fontSize:11, color:DIMMED }}>{sub}</div>
                </Panel>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════ STEP 1 — VEHICLE ══════════════════ */}
        {step === 1 && vehicle && (
          <div className="anim">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28, flexWrap:"wrap", gap:16 }}>
              <div>
                <div style={{ fontSize:10, color:E_BLUE, letterSpacing:3, marginBottom:8, fontWeight:600 }}>◈ VEHICLE IDENTIFIED</div>
                <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(32px,5vw,52px)", letterSpacing:2, color:WHITE, lineHeight:1 }}>{vehicle.make} {vehicle.model}</h1>
                <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:18, fontStyle:"italic", color:E_BLUE, marginTop:6 }}>{vehicle.variant} · {vehicle.year}</p>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button className="lqm-ghost" onClick={reset} style={{ background:"transparent", border:`1px solid ${BORDER2}`, borderRadius:8, color:MUTED, fontSize:11, letterSpacing:2, padding:"10px 20px", cursor:"pointer" }}>NEW SEARCH</button>
                <button className="lqm-btn" onClick={() => setStep(2)} style={{ background:E_BLUE, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"10px 24px", fontWeight:700 }}>FIND PARTS ⬡</button>
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
              <Panel>
                <SLabel>Vehicle Details</SLabel>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  {[["MAKE",vehicle.make],["MODEL",vehicle.model],["VARIANT",vehicle.variant],["YEAR",vehicle.year],["ENGINE",vehicle.engine],["FUEL",vehicle.fuel],["GEARBOX",vehicle.transmission],["COLOUR",vehicle.color]].map(([k,v]) => (
                    <div key={k}>
                      <div style={{ fontSize:9, color:DIMMED, letterSpacing:2, marginBottom:4, fontWeight:600 }}>{k}</div>
                      <div style={{ fontSize:13, color:WHITE }}>{v}</div>
                    </div>
                  ))}
                </div>
              </Panel>

              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                <Panel style={{ flex:1 }}>
                  <SLabel>VIN / Chassis</SLabel>
                  <div style={{ fontFamily:"monospace", fontSize:12, color:E_BLUE, letterSpacing:2.5, background:E_GLOW, padding:"12px 16px", borderRadius:8, border:`1px solid ${BORDER}`, marginBottom:18 }}>{vehicle.vin}</div>
                  <div style={{ fontSize:9, color:DIMMED, letterSpacing:2, marginBottom:6, fontWeight:600 }}>MILEAGE</div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:2, color:WHITE }}>{vehicle.mileage} <span style={{ fontSize:12, color:DIMMED }}>MILES</span></div>
                </Panel>
                <Panel glow>
                  <div style={{ fontSize:10, color:E_BLUE, letterSpacing:2, marginBottom:10, fontWeight:700 }}>⚛ SYSTEMS CONNECTED</div>
                  {["BMW ETK / RealOEM","TPS Trade Portal","GSF Car Parts","Euro Car Parts"].map(s => (
                    <div key={s} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                      <div className="pulse" style={{ width:6, height:6, borderRadius:"50%", background:GREEN, flexShrink:0 }} />
                      <span style={{ fontSize:12, color:MUTED }}>{s}</span>
                    </div>
                  ))}
                </Panel>
              </div>
            </div>

            <Panel style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
              <div style={{ fontSize:12, color:MUTED }}>
                CUSTOMER: <span style={{ color:WHITE, fontWeight:600 }}>{customerName}</span>
                <span style={{ color:DIMMED }}> · </span>
                <span style={{ color:E_BLUE }}>{customerPhone}</span>
              </div>
              <button className="lqm-ghost" style={{ background:"transparent", border:`1px solid ${BORDER2}`, borderRadius:6, color:DIMMED, fontSize:10, letterSpacing:2, padding:"6px 16px", cursor:"pointer" }}>EDIT CUSTOMER</button>
            </Panel>
          </div>
        )}

        {/* ══════════════════ STEP 2 — PARTS ══════════════════ */}
        {step === 2 && (
          <div className="anim">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24, flexWrap:"wrap", gap:16 }}>
              <div>
                <div style={{ fontSize:10, color:E_BLUE, letterSpacing:3, marginBottom:6, fontWeight:600 }}>◎ ETK PARTS CATALOGUE</div>
                <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:2, color:WHITE }}>{vehicle?.make} {vehicle?.model} · {vehicle?.year}</h2>
              </div>
              {basket.length > 0 && (
                <button className="lqm-btn" onClick={buildQuote} style={{ background:E_BLUE, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"12px 28px", fontWeight:700 }}>
                  BUILD QUOTE ({basket.length}) △
                </button>
              )}
            </div>

            <div style={{ display:"flex", gap:16 }}>
              {/* Categories */}
              <div style={{ width:190, flexShrink:0 }}>
                <div style={{ fontSize:9, color:DIMMED, letterSpacing:3, marginBottom:12, fontWeight:600 }}>CATEGORIES</div>
                {PARTS_CATEGORIES.map(cat => (
                  <div key={cat.id} className="cat-tab" onClick={() => setActiveCategory(cat.id)} style={{
                    padding:"11px 14px", marginBottom:4, borderRadius:10,
                    background: activeCategory === cat.id ? E_GLOW : "transparent",
                    border: `1px solid ${activeCategory === cat.id ? BORDER : "transparent"}`,
                    display:"flex", alignItems:"center", gap:10,
                  }}>
                    <span style={{ fontSize:16, color: activeCategory === cat.id ? E_BLUE : DIMMED }}>{cat.icon}</span>
                    <span style={{ fontSize:11, color: activeCategory === cat.id ? WHITE : MUTED, letterSpacing:.5 }}>{cat.label}</span>
                  </div>
                ))}

                {basket.length > 0 && (
                  <Panel style={{ marginTop:24 }}>
                    <SLabel>Basket</SLabel>
                    {basket.map(p => (
                      <div key={p.id} style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                        <span style={{ fontSize:11, color:MUTED, flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.name}</span>
                        <span style={{ fontSize:11, color:E_BLUE, marginLeft:8 }}>×{p.qty}</span>
                      </div>
                    ))}
                    <div style={{ borderTop:`1px solid ${BORDER2}`, paddingTop:8, marginTop:4, fontSize:11, color:WHITE }}>
                      {fmt(basket.reduce((s,p) => s + p.cost*p.qty, 0))} <span style={{ color:DIMMED }}>trade</span>
                    </div>
                  </Panel>
                )}
              </div>

              {/* Parts grid */}
              <div style={{ flex:1 }}>
                <div style={{ fontSize:9, color:DIMMED, letterSpacing:3, marginBottom:12, fontWeight:600 }}>
                  {PARTS_CATEGORIES.find(c => c.id === activeCategory)?.label.toUpperCase()} · {(MOCK_PARTS[activeCategory]||[]).length} PARTS
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                  {(MOCK_PARTS[activeCategory]||[]).map(part => {
                    const sel = inBasket(part.id);
                    return (
                      <div key={part.id} className="part-card" onClick={() => toggleBasket(part)} style={{
                        background: sel ? E_GLOW : PANEL,
                        border: `1px solid ${sel ? BORDER : BORDER2}`,
                        borderRadius:14, padding:20, cursor:"pointer",
                        boxShadow: sel ? `0 0 20px rgba(0,200,255,0.1)` : "none",
                      }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
                          <span style={{ fontFamily:"monospace", fontSize:9, color:DIMMED, letterSpacing:1 }}>{part.partNo}</span>
                          <div style={{ width:18, height:18, borderRadius:"50%", background: sel ? E_BLUE : "transparent", border:`2px solid ${sel ? E_BLUE : BORDER2}`, display:"grid", placeItems:"center", flexShrink:0 }}>
                            {sel && <span style={{ color:BG, fontSize:10, fontWeight:700 }}>✓</span>}
                          </div>
                        </div>
                        <div style={{ fontSize:14, color:WHITE, fontWeight:600, marginBottom:4 }}>{part.name}</div>
                        <div style={{ fontSize:11, color:DIMMED, marginBottom:16, lineHeight:1.5 }}>{part.description}</div>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
                          <div>
                            <div style={{ fontSize:9, color:DIMMED, letterSpacing:2, marginBottom:2 }}>TRADE</div>
                            <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:1, color:WHITE }}>{fmt(part.cost)}</div>
                            <div style={{ fontSize:10, color:GREEN }}>→ {fmt(part.cost * 1.4)} retail</div>
                          </div>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontSize:10, color: part.delivery === "Same Day" ? GREEN : AMBER, fontWeight:600 }}>{part.delivery}</div>
                            <div style={{ fontSize:10, color:DIMMED, marginTop:2 }}>{part.stock} in stock</div>
                          </div>
                        </div>
                        {sel && (
                          <div style={{ marginTop:14, display:"flex", alignItems:"center", gap:10, borderTop:`1px solid ${BORDER}`, paddingTop:12 }} onClick={e => e.stopPropagation()}>
                            <span style={{ fontSize:10, color:DIMMED, letterSpacing:1 }}>QTY:</span>
                            {[-1, null, +1].map((d, i) => d === null
                              ? <span key="v" style={{ color:WHITE, fontSize:14, minWidth:22, textAlign:"center" }}>{basket.find(p=>p.id===part.id)?.qty}</span>
                              : <button key={d} onClick={() => updateQty(part.id, (basket.find(p=>p.id===part.id)?.qty||1)+d)} style={{ background:DARK2, border:`1px solid ${BORDER2}`, color:WHITE, width:26, height:26, borderRadius:6, cursor:"pointer", fontSize:14 }}>{d > 0 ? "+" : "−"}</button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════ STEP 3 — QUOTE ══════════════════ */}
        {step === 3 && quote && (
          <div className="anim">
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28, flexWrap:"wrap", gap:16 }}>
              <div>
                <div style={{ fontSize:10, color:E_BLUE, letterSpacing:3, marginBottom:6, fontWeight:600 }}>△ QUOTE BUILDER</div>
                <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:2, color:WHITE }}>{vehicle?.make} {vehicle?.model} · {vehicle?.variant}</h2>
              </div>
              <div style={{ display:"flex", gap:10 }}>
                <button className="lqm-ghost" onClick={() => setStep(2)} style={{ background:"transparent", border:`1px solid ${BORDER2}`, borderRadius:8, color:MUTED, fontSize:11, letterSpacing:2, padding:"10px 20px", cursor:"pointer" }}>← BACK</button>
                <button className="lqm-btn" onClick={sendForApproval} style={{ background:E_BLUE, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"10px 28px", fontWeight:700 }}>SEND FOR APPROVAL ⚛</button>
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>
              <div>
                {/* Supplier */}
                <Panel style={{ marginBottom:16 }}>
                  <SLabel>Select Supplier</SLabel>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                    {SUPPLIERS.map(s => (
                      <button key={s} onClick={() => setSelectedSupplier(s)} style={{
                        background: selectedSupplier === s ? E_GLOW : "transparent",
                        border: `1px solid ${selectedSupplier === s ? BORDER : BORDER2}`,
                        borderRadius:8, color: selectedSupplier === s ? WHITE : MUTED,
                        fontSize:11, letterSpacing:1, padding:"8px 18px", cursor:"pointer", transition:"all .15s"
                      }}>{s}</button>
                    ))}
                  </div>
                </Panel>

                {/* Line items */}
                <div style={{ background:PANEL, border:`1px solid ${BORDER2}`, borderRadius:14, overflow:"hidden" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr", padding:"12px 20px", borderBottom:`1px solid ${BORDER2}` }}>
                    {["PART","PART NO","TRADE","RETAIL +40%","QTY","TOTAL"].map(h => (
                      <div key={h} style={{ fontSize:9, color:DIMMED, letterSpacing:2, fontWeight:600 }}>{h}</div>
                    ))}
                  </div>
                  {quote.lines.map(line => (
                    <div key={line.id} style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr 1fr", padding:"16px 20px", borderBottom:`1px solid ${BORDER2}`, alignItems:"center" }}>
                      <div>
                        <div style={{ fontSize:12, color:WHITE, fontWeight:500 }}>{line.name}</div>
                        <div style={{ fontSize:10, color:DIMMED, marginTop:2 }}>{line.description}</div>
                      </div>
                      <div style={{ fontFamily:"monospace", fontSize:10, color:DIMMED }}>{line.partNo}</div>
                      <div style={{ fontSize:12, color:MUTED }}>{fmt(line.tradePrice)}</div>
                      <div style={{ fontSize:12, color:GREEN, fontWeight:600 }}>{fmt(line.retailPrice)}</div>
                      <div style={{ fontSize:12, color:WHITE }}>{line.qty}</div>
                      <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:1, color:WHITE }}>{fmt(line.lineTotal)}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary + Customer */}
              <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                <Panel glow>
                  <SLabel>Quote Summary</SLabel>
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    {[
                      ["TRADE COST",   fmt(basket.reduce((s,p) => s+p.cost*p.qty, 0)), MUTED],
                      ["MARKUP 40%",  `+${fmt(quote.subtotal - basket.reduce((s,p) => s+p.cost*p.qty,0))}`, GREEN],
                      ["SUBTOTAL",    fmt(quote.subtotal), WHITE],
                      ["VAT 20%",     fmt(quote.vat), WHITE],
                    ].map(([k,v,c]) => (
                      <div key={k} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <span style={{ fontSize:10, color:DIMMED, letterSpacing:1.5, fontWeight:600 }}>{k}</span>
                        <span style={{ fontSize:13, color:c }}>{v}</span>
                      </div>
                    ))}
                    <div style={{ borderTop:`1px solid ${BORDER}`, paddingTop:14, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ fontSize:11, color:WHITE, letterSpacing:2, fontWeight:700 }}>TOTAL</span>
                      <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32, letterSpacing:2, color:E_BLUE, textShadow:`0 0 20px ${E_BLUE}` }}>{fmt(quote.total)}</span>
                    </div>
                  </div>
                </Panel>

                <Panel>
                  <SLabel>Customer Contact</SLabel>
                  {[["NAME", customerName, setCustomerName], ["PHONE", customerPhone, setCustomerPhone]].map(([label, val, setter]) => (
                    <div key={label} style={{ marginBottom:12 }}>
                      <div style={{ fontSize:9, color:DIMMED, letterSpacing:2, marginBottom:6, fontWeight:600 }}>{label}</div>
                      <input value={val} onChange={e => setter(e.target.value)} style={{ width:"100%", background:DARK, border:`1px solid ${BORDER2}`, borderRadius:8, color:WHITE, padding:"10px 14px", fontSize:12, fontFamily:"'Space Grotesk',sans-serif" }} />
                    </div>
                  ))}
                </Panel>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════ STEP 4 — APPROVE ══════════════════ */}
        {step === 4 && (
          <div className="anim" style={{ maxWidth:580, margin:"40px auto 0" }}>
            <div style={{ textAlign:"center", marginBottom:36 }}>
              <div style={{ fontSize:10, color:E_BLUE, letterSpacing:3, marginBottom:8, fontWeight:600 }}>⚛ CUSTOMER APPROVAL</div>
              <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:40, letterSpacing:2, color:WHITE }}>Awaiting Decision</h2>
              <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:16, fontStyle:"italic", color:MUTED, marginTop:8 }}>Quote sent to {customerName} · {fmt(quote?.total||0)} inc. VAT</p>
            </div>

            {/* Timeline */}
            <Panel style={{ marginBottom:20 }}>
              {[
                { label:"Quote compiled",            sub:`${quote?.lines.length} parts · ${fmt(quote?.total||0)}`,        done: approvalStep >= 1 },
                { label:"Sending to customer",       sub:`${customerPhone} · WhatsApp + SMS`,                             done: approvalStep >= 2 },
                { label:"Awaiting response",         sub: customerName,                                                    done: approvalStep >= 3 },
                { label: approvalStatus === "approved" ? "Order approved ✓" : approvalStatus === "declined" ? "Declined ✗" : "Decision pending…", sub:"", done: approvalStep >= 4 },
              ].map((item, i) => (
                <div key={i} style={{ display:"flex", gap:16, marginBottom: i < 3 ? 22 : 0 }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                    <div className={item.done ? "checkmark" : ""} style={{
                      width:28, height:28, borderRadius:"50%", flexShrink:0,
                      background: item.done ? (approvalStatus==="declined"&&i===3 ? "#EF4444" : E_BLUE) : "transparent",
                      border: `2px solid ${item.done ? (approvalStatus==="declined"&&i===3 ? "#EF4444" : E_BLUE) : BORDER2}`,
                      display:"grid", placeItems:"center", transition:"all .4s",
                      boxShadow: item.done ? `0 0 12px ${E_BLUE}` : "none",
                    }}>
                      {item.done
                        ? <span style={{ color: approvalStatus==="declined"&&i===3 ? WHITE : BG, fontSize:11, fontWeight:700 }}>✓</span>
                        : i < approvalStep+1 ? <span className="spin" style={{ width:10, height:10, border:`2px solid ${BORDER2}`, borderTopColor:E_BLUE, borderRadius:"50%", display:"block" }} /> : null
                      }
                    </div>
                    {i < 3 && <div style={{ width:2, flex:1, minHeight:18, margin:"5px 0", background: item.done ? E_BLUE : BORDER2, transition:"background .4s" }} />}
                  </div>
                  <div style={{ paddingTop:4 }}>
                    <div style={{ fontSize:13, color: item.done ? WHITE : DIMMED, transition:"color .4s", fontWeight:500 }}>{item.label}</div>
                    {item.sub && <div style={{ fontSize:10, color:DIMMED, marginTop:3, letterSpacing:.5 }}>{item.sub}</div>}
                  </div>
                </div>
              ))}
            </Panel>

            {/* Customer simulation */}
            {approvalStep >= 3 && !approvalStatus && (
              <div className="anim">
                <Panel glow style={{ textAlign:"center" }}>
                  <div style={{ fontSize:10, color:DIMMED, letterSpacing:3, marginBottom:8, fontWeight:600 }}>SIMULATE CUSTOMER RESPONSE</div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:28, letterSpacing:2, color:WHITE, marginBottom:4 }}>{customerName}</div>
                  <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:16, fontStyle:"italic", color:MUTED, marginBottom:24 }}>Quote: {fmt(quote?.total||0)} inc. VAT</p>
                  <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
                    <button onClick={() => handleApproval(false)} style={{ background:"transparent", border:"1px solid #EF4444", borderRadius:8, color:"#EF4444", fontSize:11, letterSpacing:2, padding:"12px 32px", cursor:"pointer" }}>DECLINE</button>
                    <button className="lqm-btn" onClick={() => handleApproval(true)} style={{ background:GREEN, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"12px 32px", fontWeight:700 }}>APPROVE ORDER</button>
                  </div>
                </Panel>
              </div>
            )}

            {approvalStatus === "approved" && (
              <div className="anim">
                <Panel glow style={{ textAlign:"center", border:`1px solid rgba(34,197,94,0.3)`, background:"rgba(34,197,94,0.06)" }}>
                  <div style={{ fontSize:36, marginBottom:12 }}>⚛</div>
                  <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:36, letterSpacing:3, color:GREEN, textShadow:`0 0 20px ${GREEN}`, marginBottom:8 }}>ORDER APPROVED</h2>
                  <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:16, fontStyle:"italic", color:MUTED, marginBottom:24 }}>Parts order placed with {selectedSupplier}. Confirmation sent to {customerName}.</p>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:24 }}>
                    {[["ORDER REF",`LQM-${Date.now().toString().slice(-6)}`],["SUPPLIER",selectedSupplier],["TOTAL",fmt(quote?.total||0)]].map(([k,v]) => (
                      <Panel key={k}>
                        <div style={{ fontSize:9, color:DIMMED, letterSpacing:2, marginBottom:4 }}>{k}</div>
                        <div style={{ fontSize:12, color:WHITE, fontWeight:600 }}>{v}</div>
                      </Panel>
                    ))}
                  </div>
                  <button className="lqm-btn" onClick={reset} style={{ background:E_BLUE, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"12px 32px", fontWeight:700 }}>NEW JOB ⬡</button>
                </Panel>
              </div>
            )}

            {approvalStatus === "declined" && (
              <div className="anim">
                <Panel style={{ textAlign:"center", border:"1px solid rgba(239,68,68,0.25)", background:"rgba(239,68,68,0.05)" }}>
                  <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:30, letterSpacing:2, color:"#EF4444", marginBottom:8 }}>Order Declined</h2>
                  <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:15, fontStyle:"italic", color:MUTED, marginBottom:20 }}>{customerName} did not approve this quote. Consider revising the pricing.</p>
                  <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
                    <button className="lqm-ghost" onClick={() => setStep(3)} style={{ background:"transparent", border:`1px solid ${BORDER2}`, borderRadius:8, color:MUTED, fontSize:11, letterSpacing:2, padding:"10px 24px", cursor:"pointer" }}>REVISE QUOTE</button>
                    <button className="lqm-btn" onClick={reset} style={{ background:E_BLUE, border:"none", borderRadius:8, color:BG, fontSize:11, letterSpacing:2, padding:"10px 24px", fontWeight:700 }}>NEW JOB</button>
                  </div>
                </Panel>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── Footer ── */}
      <div style={{ borderTop:`1px solid ${BORDER2}`, padding:"24px 28px", marginTop:60 }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <Logo />
          <div style={{ textAlign:"right" }}>
            <p style={{ fontSize:10, color:DIMMED, letterSpacing:2 }}>LQM PARTS · BMW EDITION · v0.1</p>
            <p style={{ fontFamily:"'Crimson Pro',serif", fontSize:12, fontStyle:"italic", color:DIMMED, marginTop:4 }}>The Learning Quantum Method</p>
          </div>
        </div>
      </div>
    </div>
  );
}
