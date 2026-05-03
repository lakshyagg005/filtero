import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RO Repair in Jaipur – Same Day Service | Filtero",
  description:
    "Expert RO repair, installation & maintenance in Jaipur. Same-day service, transparent pricing, pay after service. Serving Vaishali Nagar, Mansarovar, Malviya Nagar & all areas. Call now.",
};

// ─── Constants ────────────────────────────────────────────────────────────────
const WA_NUM = "919928016009";
const PHONE = "+919928016009";
const PHONE_DISPLAY = "+91 99280 16009";
const WA_MSG = encodeURIComponent(
  "Hi Filtero, I need RO service.\nName:\nAddress:\nIssue:\nRO Brand:\nPlease share your live location and RO photo."
);
const WA = `https://wa.me/${WA_NUM}?text=${WA_MSG}`;
const TEL = `tel:${PHONE}`;

// ─── Data ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: "01",
    name: "RO Repair",
    tag: "Same day",
    desc: "No water, low pressure, bad taste or leakage — diagnosed and fixed the same day by a certified technician.",
    msg: "Hi Filtero, I need RO Repair.\nName:\nAddress:\nIssue:\nRO Brand:\nPlease share your live location and RO photo.",
  },
  {
    id: "02",
    name: "RO Installation",
    tag: "All brands",
    desc: "New unit fitted with correct fittings and pressure-tested. Full walkthrough included — no extra charges.",
    msg: "Hi Filtero, I need RO Installation.\nName:\nAddress:\nRO Brand / Model preferred:\nPlease share your live location.",
  },
  {
    id: "03",
    name: "Filter & Membrane",
    tag: "Genuine parts",
    desc: "Original filters and membranes sourced and replaced at market price. Water quality guaranteed after service.",
    msg: "Hi Filtero, I need Filter or Membrane Replacement.\nName:\nAddress:\nRO Brand:\nPlease share your live location.",
  },
  {
    id: "04",
    name: "AMC Package",
    tag: "Best value",
    desc: "Annual maintenance contract — two scheduled visits, priority response and parts covered. One price, zero worry.",
    msg: "Hi Filtero, I am interested in the AMC Package.\nName:\nAddress:\nRO Brand:\nPlease share your live location.",
  },
  {
    id: "05",
    name: "Commercial Plants",
    tag: "Custom size",
    desc: "Custom industrial RO systems designed for hotels, schools, hospitals and factories. End-to-end installation.",
    msg: "Hi Filtero, I need a Commercial RO Plant.\nOrganization:\nRequired capacity (LPH):\nLocation:\nContact number:",
  },
  {
    id: "06",
    name: "Wholesale Parts",
    tag: "Trade price",
    desc: "RO spares and components available at trade prices for dealers, technicians and large contractors.",
    msg: "Hi Filtero, I need RO spare parts.\nRequired part:\nQuantity:\nDelivery or pickup:",
  },
];

const REVIEWS = [
  {
    init: "RS",
    name: "Rahul Sharma",
    area: "Vaishali Nagar",
    svc: "RO Repair",
    text: "Called them at 9 AM, technician arrived by noon. Identified a faulty membrane, quoted the price upfront and finished in under an hour. No mess, no hidden bill.",
    color: "bg-blue-700",
  },
  {
    init: "PA",
    name: "Priya Agarwal",
    area: "Mansarovar",
    svc: "RO Installation",
    text: "They suggested a model that fit my budget without any upselling. Installation was clean and they explained every step. Would not go anywhere else.",
    color: "bg-slate-600",
  },
  {
    init: "AJ",
    name: "Amit Joshi",
    area: "C-Scheme",
    svc: "AMC Package",
    text: "Took their AMC a year ago. Two scheduled visits and one emergency call — all included. Water quality has been consistent ever since. Worth every rupee.",
    color: "bg-blue-900",
  },
  {
    init: "DM",
    name: "Deepak Mathur",
    area: "Malviya Nagar",
    svc: "Filter Change",
    text: "TDS was very high. They replaced the membrane and sediment filter, rechecked pressure and TDS on the spot. Water is great now. Very professional.",
    color: "bg-slate-700",
  },
  {
    init: "SK",
    name: "Sunita Kumari",
    area: "Raja Park",
    svc: "RO Repair",
    text: "RO stopped working on a Sunday evening. They sent someone the next morning. Technician was polite, clean and efficient. Will definitely call again.",
    color: "bg-blue-800",
  },
  {
    init: "VG",
    name: "Vikram Gupta",
    area: "Jagatpura",
    svc: "Commercial Plant",
    text: "Got a 500 LPH commercial plant installed for our office. Competitive quote, installation was done in one day and they tested everything before leaving.",
    color: "bg-slate-800",
  },
];

const FAQS = [
  {
    q: "How much does RO repair cost in Jaipur?",
    a: "The inspection visit costs ₹250, which is adjusted against the final service bill. Repair costs depend on the fault — a simple part replacement starts from ₹300 while a membrane or motor change may cost ₹800–₹2,500. We share the exact amount before starting any work.",
  },
  {
    q: "Is same-day RO repair available in Jaipur?",
    a: "Yes. Book before noon and we dispatch a technician the same day to your location anywhere in Jaipur. WhatsApp us your address and we confirm your slot within minutes.",
  },
  {
    q: "Which RO brands does Filtero service?",
    a: "We service all major brands including Kent, Aquaguard, Livpure, Pureit, Blue Star, Havells, AO Smith, and most local brands. We carry common spare parts for immediate repair.",
  },
  {
    q: "Do I need to pay anything before the service?",
    a: "No advance payment is required. You pay only after the work is completed and you are satisfied with the result. The ₹250 inspection charge is collected after the visit and adjusted in the final bill.",
  },
  {
    q: "Is there any warranty on repairs and parts?",
    a: "Yes. We provide a 30-day warranty on labour and 90 days on replaced parts such as filters, membranes and motors. If the same issue recurs within the warranty period, we revisit at no extra charge.",
  },
];

const AREAS = [
  "Vaishali Nagar","Mansarovar","Jagatpura","Malviya Nagar","Raja Park","C-Scheme",
  "Tonk Road","Pratap Nagar","Sanganer","Sitapura","Bani Park","Sodala","Shyam Nagar",
  "Nirman Nagar","Vidhyadhar Nagar","Gandhi Nagar",
];

// ─── Icons ────────────────────────────────────────────────────────────────────
function IconWA({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function IconPhone({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z" />
    </svg>
  );
}

function IconCheck() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── Shared components ────────────────────────────────────────────────────────
function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold tracking-[.14em] uppercase text-blue-600 mb-3">{children}</p>
  );
}

function H2({ children, white }: { children: React.ReactNode; white?: boolean }) {
  return (
    <h2
      className={`font-display font-bold text-[clamp(22px,3.5vw,38px)] leading-[1.15] ${white ? "text-white" : "text-slate-900"}`}
      style={{ letterSpacing: "-0.03em" }}
    >
      {children}
    </h2>
  );
}

export default function Page() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        body { font-family: 'Outfit', system-ui, sans-serif; }
        .font-display { font-family: 'Sora', system-ui, sans-serif; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.35} }
        .blink { animation: blink 1.6s ease-in-out infinite; }
        details summary { list-style: none; cursor: pointer; }
        details summary::-webkit-details-marker { display: none; }
        .chevron { transition: transform .25s ease; }
        details[open] .chevron { transform: rotate(180deg); }
        .svc { transition: border-color .2s, box-shadow .2s, transform .2s; }
        .svc:hover { border-color: #93c5fd; box-shadow: 0 8px 28px -6px rgba(59,130,246,.12); transform: translateY(-2px); }
        .svc-arr { opacity: 0; transform: translateX(-4px); transition: opacity .2s, transform .2s; }
        .svc:hover .svc-arr { opacity: 1; transform: translateX(0); }
      `}</style>

      <div className="min-h-screen bg-white text-slate-900">

        {/* NAV */}
        <nav className="sticky top-0 z-50 bg-white/96 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-[62px]">
            <a href="/" className="font-display font-extrabold text-[20px] text-slate-900" style={{ letterSpacing: "-0.04em" }}>
              Filtero<span className="text-blue-600">.</span>
            </a>
            <div className="flex items-center gap-3">
              <a href="#services" className="hidden sm:block text-[13.5px] font-medium text-slate-500 hover:text-slate-900 transition-colors px-2">Services</a>
              <a href="#areas" className="hidden md:block text-[13.5px] font-medium text-slate-500 hover:text-slate-900 transition-colors px-2">Areas</a>
              <a href="#faq" className="hidden md:block text-[13.5px] font-medium text-slate-500 hover:text-slate-900 transition-colors px-2">FAQ</a>
              <a href={WA} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#128c7e] hover:bg-[#0f7567] text-white text-[13.5px] font-semibold px-4 py-2.5 rounded-lg transition-all shadow-sm">
                <IconWA />Book Instant on WhatsApp 
              </a>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="border-b border-slate-200 py-14 md:py-24 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-[1fr_340px] gap-12 md:gap-14 items-start">

              <div>
                {/* urgency badge */}
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-[12px] font-bold px-3.5 py-1.5 rounded-full mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 blink" />
                  Limited slots available today
                </div>

                <h1 className="font-display font-extrabold text-[clamp(28px,5.5vw,56px)] leading-[1.08] text-slate-900 mb-5" style={{ letterSpacing: "-0.04em" }}>
                  RO Repair in Jaipur<br />
                  <span className="text-blue-600">Near You</span> — Same Day
                </h1>

                <div className="space-y-1 mb-6">
                  <p className="text-[17px] text-slate-500 leading-relaxed">Fast, reliable RO service by expert technicians.</p>
                  <p className="text-[17px] text-slate-500 leading-relaxed">No hidden charges. Pay only after service.</p>
                </div>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mb-9">
                  {["5,000+ customers", "15+ years experience", "Pay after service"].map((t) => (
                    <span key={t} className="flex items-center gap-1.5 text-[13.5px] font-semibold text-slate-600">
                      <span className="text-blue-600"><IconCheck /></span>{t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 mb-6">
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-[#128c7e] hover:bg-[#0f7567] text-white font-semibold text-[16px] px-8 py-4 rounded-xl transition-all shadow-lg shadow-emerald-900/20">
                    <IconWA size={18} />Book Your Service Now 
                  </a>
                  <a href={TEL}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-[16px] px-8 py-4 rounded-xl transition-all">
                    <IconPhone size={16} />Call For Extra Details 
                  </a>
                </div>
                <p className="text-[13px] text-slate-400 italic">Visit &amp; Inspection: ₹250 — adjusted in final service bill</p>
              </div>

              {/* booking info card */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-100 overflow-hidden">
                <div className="bg-blue-600 px-6 py-4 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 blink" />
                  <span className="font-display font-bold text-[15px] text-white">Accepting bookings today</span>
                </div>
                <div className="px-6 divide-y divide-slate-100">
                  {([
                    ["Response time", "2 – 4 hours", true],
                    ["Inspection charge", "₹250 (adjusted)", false],
                    ["Payment", "After service", false],
                    ["Service since", "2009", false],
                    ["Hidden charges", "None", true],
                    ["Warranty on parts", "Based On Parts", false],
                  ] as [string, string, boolean][]).map(([label, val, blue]) => (
                    <div key={label} className="flex items-center justify-between py-3.5">
                      <span className="text-[13px] text-slate-400">{label}</span>
                      <span className={`text-[13.5px] font-semibold ${blue ? "text-blue-600" : "text-slate-800"}`}>{val}</span>
                    </div>
                  ))}
                </div>
                <div className="px-6 pb-6 pt-3">
                  <a href={WA} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#128c7e] hover:bg-[#0f7567] text-white font-semibold text-[15px] py-3.5 rounded-xl transition-all">
                    <IconWA size={17} />Book Now — Free to Message
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="bg-slate-900 text-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-slate-700">
              {[["5,000+","Customers served"],["15+","Years of experience"],["2–4h","Average response"],["₹0","Hidden charges"]].map(([n, l]) => (
                <div key={l} className="text-center py-8 px-4">
                  <div className="font-display font-extrabold text-[clamp(24px,3vw,36px)] text-blue-400 leading-none mb-2" style={{ letterSpacing: "-0.04em" }}>{n}</div>
                  <div className="text-[12.5px] text-slate-400 font-medium">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* URGENCY STRIP */}
        <div className="bg-blue-600 text-white py-3.5 px-5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-[14px] font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 blink flex-shrink-0" />
              <span><strong>Technician available in your area today.</strong> Book before 6 PM for a same-day visit.</span>
            </div>
            <a href={WA} target="_blank" rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-2 bg-white text-blue-700 font-bold text-[13.5px] px-5 py-2.5 rounded-lg hover:bg-blue-50 transition-all">
              <IconWA size={15} />Book Slot Now
            </a>
          </div>
        </div>

        {/* SERVICES */}
        <section className="py-20 border-b border-slate-200" id="services">
          <div className="max-w-6xl mx-auto px-5">
            <div className="mb-12">
              <Label>What we do</Label>
              <H2>All RO services, one number</H2>
              <p className="text-[15px] text-slate-400 mt-3 max-w-xl">
                From a simple filter change to a full commercial plant — trained technicians and genuine parts, every time.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES.map((s) => (
                <a key={s.id} href={`https://wa.me/${WA_NUM}?text=${encodeURIComponent(s.msg)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="svc block border border-slate-200 rounded-2xl p-6">
                  <div className="text-[11px] font-bold tracking-[.1em] uppercase text-blue-600 mb-4">{s.id}</div>
                  <div className="font-display font-bold text-[16px] text-slate-900 mb-2" style={{ letterSpacing: "-0.02em" }}>{s.name}</div>
                  <div className="text-[13.5px] text-slate-400 leading-relaxed mb-5">{s.desc}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] font-semibold text-blue-600 bg-blue-50 rounded-full px-3 py-1">{s.tag}</span>
                    <span className="svc-arr text-slate-400 text-sm font-bold">&#8594;</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5">
            <div className="mb-12">
              <Label>Why Filtero</Label>
              <H2>Built on trust, not promises</H2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { num: "01", title: "Transparent pricing", body: "Exact cost shared after inspection — before we touch anything. You approve, then we start." },
                { num: "02", title: "Pay after service", body: "Zero advance required. Pay only when the job is done and you are fully satisfied." },
                { num: "03", title: "Expert technicians", body: "Field-experienced team serving Jaipur since 2009. No guesswork, no trial-and-error." },
                { num: "04", title: "Same-day visits", body: "Book before noon and a technician is at your door the same day. Most jobs done in one visit." },
              ].map((w) => (
                <div key={w.num} className="bg-white border border-slate-200 rounded-2xl p-6">
                  <div className="font-display font-extrabold text-[32px] leading-none mb-4" style={{ WebkitTextStroke: "1.5px #bfdbfe", color: "transparent", letterSpacing: "-0.04em" }}>{w.num}</div>
                  <div className="font-display font-bold text-[15px] text-slate-900 mb-2" style={{ letterSpacing: "-0.02em" }}>{w.title}</div>
                  <div className="text-[13px] text-slate-400 leading-relaxed">{w.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5">
            <div className="mb-12">
              <Label>How it works</Label>
              <H2>Fixed in 3 simple steps</H2>
            </div>
            <div className="grid sm:grid-cols-3 border border-slate-200 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              {[
                { n: "01", t: "WhatsApp us", b: "Send your name, address and describe the issue. We confirm your slot within minutes — no forms, no waiting on hold." },
                { n: "02", t: "Technician arrives", b: "An expert reaches your door at the agreed time. Inspects the unit, tells you the exact cost — before starting any work." },
                { n: "03", t: "Pay after service", b: "Work begins only with your go-ahead. Once done, you pay. No surprises, no advance. Just clean water." },
              ].map((s) => (
                <div key={s.n} className="p-8">
                  <div className="flex items-center gap-2.5 mb-5">
                    <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">{s.n}</span>
                    <div className="flex-1 h-px bg-blue-100" />
                  </div>
                  <div className="font-display font-bold text-[16px] text-slate-900 mb-2" style={{ letterSpacing: "-0.02em" }}>{s.t}</div>
                  <div className="text-[13.5px] text-slate-400 leading-relaxed">{s.b}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="py-20 bg-slate-50 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5">
            <div className="mb-12">
              <Label>Customer reviews</Label>
              <H2>What Jaipur says about us</H2>
              <p className="text-[15px] text-slate-400 mt-3">Real customers. Real feedback. No scripts.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {REVIEWS.map((r) => (
                <div key={r.name} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-md hover:shadow-slate-100 transition-shadow">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    ))}
                    <span className="text-[11px] font-semibold text-slate-400 ml-2">5.0</span>
                  </div>
                  <p className="text-[14px] text-slate-600 leading-[1.7] flex-1">&ldquo;{r.text}&rdquo;</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-9 h-9 rounded-full ${r.color} text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0`}>{r.init}</div>
                      <div>
                        <div className="text-[13.5px] font-semibold text-slate-800">{r.name}</div>
                        <div className="text-[12px] text-slate-400">{r.area}, Jaipur</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 rounded-full px-2.5 py-1 whitespace-nowrap">{r.svc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AREAS SERVED */}
        <section className="py-16 border-b border-slate-200" id="areas">
          <div className="max-w-6xl mx-auto px-5">
            <div className="mb-8">
              <Label>Coverage</Label>
              <H2>Serving all major areas in Jaipur</H2>
              <p className="text-[15px] text-slate-400 mt-3 max-w-2xl">
                We provide same-day RO repair and service across Jaipur including:
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {AREAS.map((a) => (
                <span key={a} className="bg-blue-50 border border-blue-100 text-blue-700 text-[13px] font-medium px-4 py-1.5 rounded-full">{a}</span>
              ))}
            </div>
            <p className="text-[13.5px] text-slate-400 mt-5">
              Not listed?{" "}
              <a href={WA} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold underline underline-offset-2">WhatsApp us</a>
              {" "}— we likely cover your area.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-slate-50 border-b border-slate-200" id="faq">
          <div className="max-w-3xl mx-auto px-5">
            <div className="mb-12">
              <Label>FAQ</Label>
              <H2>Common questions answered</H2>
            </div>
            <div className="flex flex-col gap-3">
              {FAQS.map((f, i) => (
                <details key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <summary className="flex items-center justify-between px-6 py-5">
                    <span className="font-display font-semibold text-[15px] text-slate-900 pr-4" style={{ letterSpacing: "-0.02em" }}>{f.q}</span>
                    <svg className="chevron flex-shrink-0 text-slate-400" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-5 text-[14px] text-slate-500 leading-relaxed border-t border-slate-100 pt-4">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-16 border-b border-slate-200" id="contact">
          <div className="max-w-6xl mx-auto px-5">
            <div className="bg-slate-900 rounded-3xl px-8 py-14 md:px-16 text-center">
              <p className="text-[11px] font-bold tracking-[.14em] uppercase text-blue-400 mb-4">Ready to fix your RO?</p>
              <h2 className="font-display font-extrabold text-[clamp(26px,4vw,46px)] text-white mb-4 max-w-2xl mx-auto" style={{ letterSpacing: "-0.04em", lineHeight: 1.1 }}>
                Call now to fix your RO today
              </h2>
              <p className="text-[16px] text-slate-400 mb-8 max-w-lg mx-auto">
                Same-day service available. Technician at your door within 2–4 hours. Pay only after service.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#128c7e] hover:bg-[#0f7567] text-white font-semibold text-[16px] px-9 py-4 rounded-xl transition-all">
                  <IconWA size={18} />Book Your Service Now 
                </a>
                <a href={TEL}
                  className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-[16px] px-9 py-4 rounded-xl transition-all">
                  <IconPhone size={16} />{PHONE_DISPLAY}
                </a>
              </div>
              <p className="text-[12.5px] text-slate-600 mt-6">
                Visit &amp; Inspection ₹250 &mdash; adjustable &nbsp;&bull;&nbsp; 90-day warranty on parts
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-14 pb-28 md:pb-14 bg-white">
          <div className="max-w-6xl mx-auto px-5">
            <div className="grid md:grid-cols-[1.2fr_0.9fr_1.6fr] gap-10 md:gap-14">

              <div>
                <div className="font-display font-extrabold text-[20px] text-slate-900 mb-3" style={{ letterSpacing: "-0.04em" }}>
                  Filtero<span className="text-blue-600">.</span>
                </div>
                <p className="text-[13.5px] text-slate-400 leading-relaxed mb-5 max-w-[220px]">
                  Expert RO service in Jaipur since 2009. Trusted by 5,000+ homes and businesses.
                </p>
                <a href={WA} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#128c7e] hover:bg-[#0f7567] text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg transition-all">
                  <IconWA />Chat on WhatsApp
                </a>
              </div>

              <div>
                <div className="text-[11px] font-bold tracking-[.1em] uppercase text-slate-400 mb-4">Services</div>
                <div className="flex flex-col gap-2.5">
                  {["RO Repair","RO Installation","Filter & Membrane","AMC Package","Commercial Plants","Wholesale Parts"].map((s) => (
                    <span key={s} className="text-[13.5px] text-slate-500">{s}</span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold tracking-[.1em] uppercase text-slate-400 mb-4">Contact</div>
                <div className="flex flex-col gap-4 mb-5">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-300 mb-1">Address</div>
                    <p className="text-[13.5px] text-slate-500 leading-relaxed">G-51, Amber Tower, Sansar Chandra Road, Jaipur, Rajasthan 302001</p>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-300 mb-1">Phone &amp; WhatsApp</div>
                    <a href={TEL} className="text-[13.5px] text-slate-500 hover:text-blue-600 transition-colors font-medium">{PHONE_DISPLAY}</a>
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-300 mb-1">Working Hours</div>
                    <p className="text-[13.5px] text-slate-500">Mon–Sat: 10 AM – 7 PM</p>
                  
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 h-44">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.3!2d75.8224!3d26.9118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3a3b7faaaab%3A0x0!2sAmber+Tower%2C+Sansar+Chandra+Rd%2C+Jaipur%2C+Rajasthan!5e0!3m2!1sen!2sin!4v1720000000000!5m2!1sen!2sin"
                    width="100%" height="100%" style={{ border: 0, display: "block" }}
                    allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    title="Filtero — Amber Tower, Sansar Chandra Road, Jaipur"
                  />
                </div>
              </div>

            </div>

            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <p className="text-[12.5px] text-slate-400">Filtero (SV Associates) — Jaipur&apos;s trusted RO service since 2009</p>
              <p className="text-[12.5px] text-slate-400">All areas of Jaipur covered</p>
            </div>
          </div>
        </footer>

        {/* FLOATING WA desktop */}
        <a href={WA} target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp"
          className="hidden md:flex fixed bottom-7 right-6 z-40 w-14 h-14 rounded-full bg-[#128c7e] hover:bg-[#0f7567] items-center justify-center shadow-xl shadow-emerald-900/30 transition-all hover:scale-105">
          <IconWA size={26} />
        </a>

        {/* STICKY BAR mobile */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/97 backdrop-blur-sm border-t border-slate-200 px-4 py-2.5 flex gap-2.5">
          <a href={TEL}
            className="flex items-center justify-center gap-2 border border-slate-200 text-slate-800 font-semibold text-[14px] px-5 py-3 rounded-xl transition-all flex-shrink-0 hover:border-slate-400">
            <IconPhone />Call
          </a>
          <a href={WA} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#128c7e] hover:bg-[#0f7567] text-white font-semibold text-[14px] py-3 rounded-xl transition-all flex-1">
            <IconWA />Book on WhatsApp In One Click 
          </a>
        </div>

      </div>
    </>
  );
}