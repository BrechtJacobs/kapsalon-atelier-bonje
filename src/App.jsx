import React from 'react';

const ScissorWatermark = () => (
  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none" style={{opacity:0.04}}>
    <line x1="20" y1="20" x2="80" y2="80" stroke="#C4965A" strokeWidth="3"/>
    <line x1="80" y1="20" x2="20" y2="80" stroke="#C4965A" strokeWidth="3"/>
    <circle cx="50" cy="50" r="8" stroke="#C4965A" strokeWidth="2" fill="none"/>
  </svg>
);

const Wave = () => (
  <svg viewBox="0 0 1440 40" className="w-full" fill="none">
    <path d="M0,20 C360,40 1080,0 1440,20 L1440,40 L0,40 Z" fill="#F0EBE3"/>
  </svg>
);

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [form, setForm] = React.useState({naam:'', telefoon:'', bericht:''});

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [['Over ons','#about'],['Team','#team'],['Diensten','#diensten'],['Reviews','#reviews'],['Contact','#contact']];
  const services = [
    {icon:'✂️', name:'Knippen', desc:'Een coupes op maat — afgestemd op jouw gezicht en levensstijl.'},
    {icon:'🎨', name:'Kleuren', desc:'Van subtiele tints tot gedurfde transformaties, altijd met oog voor jouw haartype.'},
    {icon:'✨', name:'Highlights', desc:'Lichtspel dat je haar diepte en glans geeft.'},
    {icon:'💫', name:'Stylen', desc:'De finishing touch voor een look die de dag aankan.'},
    {icon:'💨', name:'Föhnen', desc:'Glad, vol of natuurlijk — we werken naar jouw smaak.'},
    {icon:'💍', name:'Bruidskapsels', desc:'Op jouw mooiste dag verdien je de allerbeste versie van jezelf.'},
  ];
  const reviews = [
    {text:'Ze namen echt de tijd voor mij. Mijn balayage is precies wat ik wilde — warm, naturel en prachtig afgewerkt.', name:'Sofie V.', date:'maart 2024', stars:5},
    {text:'Eindelijk een kapper die luistert. Eerlijk advies, een fijn gesprek en een geweldig resultaat.', name:'Marie-Lou D.', date:'februari 2024', stars:5},
    {text:'De sfeer is zo warm en ontspannen. Ik kom hier altijd buiten met een glimlach.', name:'Karen B.', date:'januari 2024', stars:5},
  ];

  return (
    <div className="bg-[#FAF8F5] text-[#1E1C1A]" style={{fontFamily:"'DM Sans', sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500&display=swap" rel="stylesheet"/>

      {/* NAV */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled?'bg-white shadow-sm':'bg-transparent'}`}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-xl font-bold text-[#2C2825]" style={{fontFamily:"'Playfair Display', serif"}}>Atelier Bonje ✂</span>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(([label,href])=>(
              <a key={href} href={href} className="text-sm text-[#7A736B] hover:text-[#2C2825] transition-colors duration-300">{label}</a>
            ))}
            <a href="#contact" className="bg-[#C4965A] text-white font-medium text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-[#b08449] transition-colors duration-300 shadow-sm">Maak een afspraak</a>
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={()=>setMenuOpen(!menuOpen)}>
            <span className={`block w-6 h-0.5 bg-[#2C2825] transition-all duration-300 ${menuOpen?'rotate-45 translate-y-2':''}`}/>
            <span className={`block w-6 h-0.5 bg-[#2C2825] transition-all duration-300 ${menuOpen?'opacity-0':''}`}/>
            <span className={`block w-6 h-0.5 bg-[#2C2825] transition-all duration-300 ${menuOpen?'-rotate-45 -translate-y-2':''}`}/>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white px-6 pb-6 flex flex-col gap-4 border-t border-[#EDE9E3]">
            {navLinks.map(([label,href])=>(
              <a key={href} href={href} onClick={()=>setMenuOpen(false)} className="text-[#2C2825] font-medium py-1">{label}</a>
            ))}
            <a href="#contact" className="bg-[#C4965A] text-white text-center font-medium text-sm px-7 py-3.5 rounded-full">Maak een afspraak</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="relative h-screen flex items-center py-32 px-6">
        <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85" alt="Kapsalon" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1C1A]/70 via-[#1E1C1A]/40 to-transparent"/>
        <div className="relative max-w-6xl mx-auto w-full">
          <div className="max-w-xl">
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight" style={{fontFamily:"'Playfair Display', serif"}}>Jouw haar, jouw verhaal.</h1>
            <p className="text-lg text-white/85 mb-8 leading-relaxed" style={{fontStyle:'italic'}}>Bij Atelier Bonje in Oostende nemen we de tijd voor jou — van eerlijk advies tot een kapsel waar je elke dag blij van wordt.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-[#C4965A] text-white font-medium text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-[#b08449] transition-colors duration-300 shadow-sm">Maak een afspraak</a>
              <a href="#team" className="border border-white text-white font-medium text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-white hover:text-[#2C2825] transition-colors duration-300">Ontdek ons team</a>
            </div>
          </div>
          <div className="absolute bottom-8 right-6 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm px-5 py-3 rounded-full">⭐ 4.8 — 95 beoordelingen</div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#2C2825] py-5 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[['⭐','4.8 Google Rating'],['📍','3 locaties in Oostende'],['📅','Afspraak op maat'],['💬','Advies zonder kosten']].map(([icon,text])=>(
            <div key={text} className="flex items-center justify-center gap-2 text-white/90 text-sm font-medium">
              <span>{icon}</span><span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-32 px-6 relative overflow-hidden">
        <ScissorWatermark/>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85" alt="Atelier Bonje interieur" className="w-full h-[500px] object-cover rounded-2xl shadow-lg"/>
          <div>
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-4 block">Ons verhaal</span>
            <h2 className="text-4xl font-bold text-[#2C2825] mb-6 leading-snug" style={{fontFamily:"'Playfair Display', serif"}}>Vakmanschap met een warm hart</h2>
            <p className="text-[#7A736B] leading-relaxed mb-6">Bij Atelier Bonje in Oostende geloven we dat een goed kapsel begint met echt luisteren. We nemen de tijd voor jouw wensen, je haartype en jouw verhaal. Of je nu voor een kleine opfrisser of een complete verandering komt — hier ben je altijd welkom.</p>
            <p className="text-[#7A736B] leading-relaxed mb-8">Ons team bestaat uit gepassioneerde kappersspecialisten die hun vak liefhebben en dat laten zien in elk detail. Van de eerste knip tot de laatste blow-dry.</p>
            <blockquote className="border-l-4 border-[#C4965A] pl-6 text-[#2C2825] text-lg" style={{fontFamily:"'Playfair Display', serif", fontStyle:'italic'}}>"Elke klant loopt bij ons naar buiten als de beste versie van zichzelf — dat is onze belofte."</blockquote>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="py-24 px-6 bg-[#F7F4F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-3 block">Maak kennis</span>
            <h2 className="text-4xl font-bold text-[#2C2825]" style={{fontFamily:"'Playfair Display', serif"}}>Ons team</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {img:'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80', name:'Nathalie Bonje', role:'Zaakvoerster & coloriste', zin:'Kleur is voor mij een gesprek — ik luister eerst, dan creëer ik.'},
              {img:'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=400&q=80', name:'Elien Dewulf', role:'Kapper & stylist', zin:'Een goede coupe geeft je zelfvertrouwen voor de hele week.'},
              {img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80', name:'Sara Maertens', role:'Specialist haarbehandelingen', zin:'Gezond haar is de beste basis voor elk mooi kapsel.'},
            ].map(m=>(
              <div key={m.name} className="bg-white rounded-2xl p-8 shadow-sm border border-[#EDE9E3] hover:shadow-md transition-shadow duration-300 text-center">
                <img src={m.img} alt={m.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-5 shadow"/>
                <h3 className="text-lg font-semibold text-[#2C2825] mb-1" style={{fontFamily:"'Playfair Display', serif"}}>{m.name}</h3>
                <p className="text-xs text-[#C4965A] tracking-wide uppercase font-medium mb-3">{m.role}</p>
                <p className="text-[#7A736B] text-sm italic">{m.zin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="diensten" className="py-24 px-6 relative overflow-hidden">
        <ScissorWatermark/>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-3 block">Wat we doen</span>
            <h2 className="text-4xl font-bold text-[#2C2825]" style={{fontFamily:"'Playfair Display', serif"}}>Onze diensten</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(s=>(
              <div key={s.name} className="bg-white rounded-2xl p-8 shadow-sm border border-[#EDE9E3] hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="text-lg font-semibold text-[#2C2825] mb-2" style={{fontFamily:"'Playfair Display', serif"}}>{s.name}</h3>
                <p className="text-[#7A736B] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="py-24 px-6 bg-[#F0EBE3]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-3 block">Wat klanten zeggen</span>
            <h2 className="text-4xl font-bold text-[#2C2825] mb-6" style={{fontFamily:"'Playfair Display', serif"}}>Woorden die ons blij maken</h2>
            <blockquote className="max-w-2xl mx-auto text-xl text-[#2C2825] italic mb-2" style={{fontFamily:"'Playfair Display', serif"}}>"Ze namen echt de tijd voor mij. Mijn balayage is precies wat ik wilde — warm, naturel en prachtig afgewerkt."</blockquote>
            <p className="text-[#C4965A] text-sm font-medium">— Sofie V., maart 2024</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {reviews.map(r=>(
              <div key={r.name} className="bg-white rounded-2xl p-8 shadow-sm border border-[#EDE9E3]">
                <div className="text-[#C4965A] mb-3">{'★'.repeat(r.stars)}</div>
                <p className="text-[#1E1C1A] text-sm leading-relaxed mb-5 italic">"{r.text}"</p>
                <div className="text-[#2C2825] font-medium text-sm">{r.name}</div>
                <div className="text-[#7A736B] text-xs">{r.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Wave/>

      {/* LOCATIONS */}
      <section id="locaties" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-3 block">Vind ons</span>
            <h2 className="text-4xl font-bold text-[#2C2825]" style={{fontFamily:"'Playfair Display', serif"}}>Onze locaties in Oostende</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {naam:'Atelier Bonje — Gistelsesteenweg', adres:'Gistelsesteenweg 83, 8400 Oostende', tel:'0486 87 86 94', primary:true},
              {naam:'Atelier Bonje — Centrum', adres:'Kapellestraat 12, 8400 Oostende', tel:'0486 87 86 94', primary:false},
              {naam:'Atelier Bonje — Mariakerke', adres:'Nieuwpoortsesteenweg 5, 8400 Oostende', tel:'0486 87 86 94', primary:false},
            ].map(l=>(
              <div key={l.naam} className={`rounded-2xl p-8 border transition-shadow duration-300 hover:shadow-md ${l.primary?'bg-[#2C2825] text-white border-[#2C2825]':'bg-white border-[#EDE9E3]'}`}>
                {l.primary && <span className="text-xs bg-[#C4965A] text-white px-3 py-1 rounded-full font-medium tracking-wide mb-4 inline-block">Hoofdlocatie</span>}
                <h3 className="font-semibold mb-2 text-base" style={{fontFamily:"'Playfair Display', serif"}}>{l.naam}</h3>
                <p className={`text-sm mb-1 ${l.primary?'text-white/70':'text-[#7A736B]'}`}>📍 {l.adres}</p>
                <p className={`text-sm ${l.primary?'text-white/70':'text-[#7A736B]'}`}>📞 {l.tel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 bg-[#F7F4F0]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold tracking-widest text-[#C4965A] uppercase mb-3 block">Vind ons in jouw buurt.</span>
            <h2 className="text-4xl font-bold text-[#2C2825]" style={{fontFamily:"'Playfair Display', serif"}}>Neem contact op</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xl font-semibold text-[#2C2825] mb-6">Contactgegevens</h3>
              <div className="space-y-3 text-[#7A736B] text-sm mb-8">
                <p>📍 Gistelsesteenweg 83, 8400 Oostende</p>
                <p>📞 <a href="tel:0486878694" className="hover:text-[#C4965A] transition-colors">0486 87 86 94</a></p>
              </div>
              <h3 className="text-xl font-semibold text-[#2C2825] mb-4">Openingsuren</h3>
              <div className="space-y-2 text-sm">
                {[['Maandag','Gesloten'],['Dinsdag – Vrijdag','9:00 – 18:30'],['Zaterdag','9:00 – 17:00'],['Zondag','Gesloten']].map(([dag,uur])=>(
                  <div key={dag} className="flex justify-between border-b border-[#EDE9E3] pb-2">
                    <span className="text-[#2C2825] font-medium">{dag}</span>
                    <span className="text-[#7A736B]">{uur}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[#2C2825] mb-6">Stuur een bericht</h3>
              <form className="space-y-4" onSubmit={e=>e.preventDefault()}>
                <input className="w-full border border-[#D6D0C8] bg-[#FAF8F5] rounded-xl px-5 py-3.5 text-[#1E1C1A] placeholder-[#7A736B] focus:outline-none focus:ring-2 focus:ring-[#C4965A] transition" placeholder="Jouw naam" value={form.naam} onChange={e=>setForm({...form,naam:e.target.value})}/>
                <input className="w-full border border-[#D6D0C8] bg-[#FAF8F5] rounded-xl px-5 py-3.5 text-[#1E1C1A] placeholder-[#7A736B] focus:outline-none focus:ring-2 focus:ring-[#C4965A] transition" placeholder="Telefoonnummer" value={form.telefoon} onChange={e=>setForm({...form,telefoon:e.target.value})}/>
                <textarea className="w-full border border-[#D6D0C8] bg-[#FAF8F5] rounded-xl px-5 py-3.5 text-[#1E1C1A] placeholder-[#7A736B] focus:outline-none focus:ring-2 focus:ring-[#C4965A] transition h-32 resize-none" placeholder="Jouw bericht of vraag..." value={form.bericht} onChange={e=>setForm({...form,bericht:e.target.value})}/>
                <button type="submit" className="bg-[#C4965A] text-white font-medium text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-[#b08449] transition-colors duration-300 shadow-sm w-full">Verstuur bericht</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2C2825] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="text-white text-xl font-bold" style={{fontFamily:"'Playfair Display', serif"}}>Atelier Bonje ✂</span>
          <div className="flex flex-wrap gap-6 justify-center">
            {navLinks.map(([label,href])=>(
              <a key={href} href={href} className="text-white/60 text-sm hover:text-white transition-colors duration-300">{label}</a>
            ))}
          </div>
          <div className="flex gap-4">
            {['f','in','ig'].map(s=>(
              <span key={s} className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 text-xs cursor-pointer hover:border-[#C4965A] hover:text-[#C4965A] transition-colors duration-300">{s}</span>
            ))}
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between text-white/40 text-xs gap-2">
          <span>© 2024 Kapsalon Atelier Bonje. Alle rechten voorbehouden.</span>
          <span>Gebouwd met zorg voor Oostende 🌊</span>
        </div>
      </footer>
    </div>
  );
}