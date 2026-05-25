import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Phone, MapPin, Flame, Award, Clock, Sparkles, Wine, 
  Moon, ChevronRight, ShieldCheck, Heart, Star, CheckSquare, Sparkle, Mail, X as CloseIcon
} from 'lucide-react';
import Header from './components/Header';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';
import { getAdelaideTimeState } from './utils';
import { AdelaideTimeState } from './types';
import { PHONE_NUMBER, DISPLAY_PHONE, ADDRESS_STREET, ADDRESS_SUBURB } from './data';
import heroImage from './assets/images/east_taste_hero_1779691617527.png';
import specialImage from './assets/images/east_taste_special_1779691656556.png';
import spreadImage from './assets/images/east_taste_spread_1779691637719.png';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [timeState, setTimeState] = useState<AdelaideTimeState>(getAdelaideTimeState());
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);

  useEffect(() => {
    // Update hours indicator state
    const interval = setInterval(() => {
      setTimeState(getAdelaideTimeState());
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Sync scroll to top on tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Email Booking Helper via mailto URL
  const handleEmailBooking = () => {
    const recipient = "y.wasono@gmail.com";
    const subject = encodeURIComponent("Table Reservation request - East Taste Cafe");
    const body = encodeURIComponent(
      `Dear East Taste Cafe Host Team,\n\n` +
      `I would like to request/enquire about a table reservation with the following details:\n\n` +
      `• Contact Name: \n` +
      `• Contact Phone: \n` +
      `• Target Booking Date: \n` +
      `• Target Booking Time (Open Tue-Sun 5PM-11PM): \n` +
      `• Family Group Size / Guest Count: \n` +
      `• Specific Dietary / Seating Wishes: \n\n` +
      `Thank you!\n\n` +
      `Sent via East Taste Cafe Web Portal.`
    );
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-gray-100 selection:bg-red-650 selection:text-white antialiased flex flex-col justify-between">
      
      {/* Universal Header Navigation */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onBookClick={() => setShowBookingModal(true)} 
      />

      {/* Main Content Sections switcher */}
      <main className="flex-grow">
        
        {/* --- 1. HOME TAB VIEW --- */}
        {activeTab === 'home' && (
          <div id="home-view" className="animate-fade-in">
            
            {/* HERO HERO SECTION */}
            <section id="hero-banner" className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
              {/* Background generated image overlay */}
              <div className="absolute inset-0 z-0">
                <img
                  src={heroImage}
                  alt="East Taste Cafe Sizzling Wok"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-102 transform filter brightness-[0.34] contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950/30"></div>
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent"></div>
              </div>

              {/* Hero content */}
              <div className="relative z-10 max-w-5xl mx-auto px-4 text-center sm:px-6 lg:px-8">
                <span className="inline-flex items-center space-x-1.5 bg-red-950/40 border border-red-500/30 text-red-500 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase shadow-lg shadow-black/80 mb-6">
                  <Flame className="w-4.5 h-4.5 fill-red-500 text-red-500 animate-pulse" />
                  <span>Late Night Adelaide Dining Precinct</span>
                </span>
                
                <h1 className="font-serif text-5xl sm:text-7xl font-light leading-[1.0] text-white select-none">
                  Fresh Bold <br className="hidden sm:inline"/>
                  <span className="text-[#d62828] font-bold italic">Authentic</span> <br/>
                  Late Night
                </h1>
                
                <p className="mt-6 max-w-xl mx-auto text-sm sm:text-lg text-gray-400 font-serif leading-relaxed text-center opacity-80">
                  Experience the high-energy pulse of Adelaide&apos;s Gouger Street. Sizzling wok dishes and Asian-fusion classics served until 11:00 PM.
                </p>

                {/* Quick CTA Hub */}
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                  <button
                    id="hero-cta-menu"
                    onClick={() => setActiveTab('menu')}
                    className="w-full sm:w-auto bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-sans text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full shadow-xl shadow-red-950/40 transition-all duration-150 border border-red-500 flex items-center justify-center space-x-2"
                  >
                    <span>Explore Our Menu</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    id="hero-cta-call"
                    href={`tel:${PHONE_NUMBER}`}
                    className="w-full sm:w-auto bg-zinc-900/90 hover:bg-zinc-800 text-white font-sans text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full border border-zinc-850 hover:border-zinc-700 transition duration-150 flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <Phone className="w-4 h-4 text-red-500" />
                    <span>Call to Book: {DISPLAY_PHONE}</span>
                  </a>
                </div>

                {/* Opening Hours Snapshot Indicator floating in Hero */}
                <div className="mt-12 inline-block bg-zinc-900/80 backdrop-blur-md px-5 py-2.5 rounded-2xl border border-zinc-800/80 shadow-2xl">
                  <span className="text-[10px] font-mono tracking-widest text-gray-400 block uppercase">Operational snapshot</span>
                  <p className="text-xs text-white font-sans font-semibold mt-1 flex items-center justify-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${timeState.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
                    <span>Tuesday - Sunday 5:00 PM - 11:00 PM (Monday Closed)</span>
                  </p>
                </div>

              </div>
            </section>

            {/* INTEGRATED SMART OPENING HOURS WIDGET */}
            <section id="opening-hours-widget-section" className="py-8 bg-zinc-950 border-y border-zinc-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-r from-[#141414] to-[#1a1a1a] border border-zinc-850 rounded-2xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                  
                  {/* Neon light lines */}
                  <div className="absolute top-0 left-0 w-2 h-full bg-red-600"></div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-red-950/20 rounded-full border border-red-900/30 text-red-500 shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold block">Adelaide Kitchen State</span>
                      <div className="flex items-center gap-2 mt-0.5">
                        <h3 className="font-sans font-bold text-lg text-white">
                          {timeState.statusMessage}
                        </h3>
                        <span className={`w-2 h-2 rounded-full ${timeState.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-650 bg-rose-500'}`}></span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 font-serif italic">
                        {timeState.subMessage}
                      </p>
                    </div>
                  </div>

                  {/* Operational indicators clock */}
                  <div className="flex items-center space-x-4 bg-zinc-950 p-3 rounded-xl border border-zinc-900 shrink-0 w-full md:w-auto justify-between md:justify-start">
                    <div className="text-left font-mono">
                      <span className="block text-[9px] text-zinc-500 uppercase tracking-widest leading-none">Local Time</span>
                      <strong className="text-sm font-bold text-white block pr-2 mt-1">{timeState.currentTimeFormatted}</strong>
                    </div>
                    <div className="h-6 w-px bg-zinc-800"></div>
                    <div className="text-left font-sans">
                      <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest leading-none">Schedule State</span>
                      <span className="block text-xs font-semibold text-amber-500 mt-1">{timeState.timeUntilNotice}</span>
                    </div>
                  </div>

                  {/* Immediate reservation proposers */}
                  <div className="w-full md:w-auto">
                    <a
                      id="hours-indicator-book-btn"
                      href={`tel:${PHONE_NUMBER}`}
                      className="inline-flex items-center justify-center w-full md:w-auto bg-red-600 hover:bg-red-700 text-white text-xs font-sans font-bold uppercase tracking-wider py-3 px-6 rounded-xl border border-red-500 shadow-md transition"
                    >
                      <Phone className="w-3.5 h-3.5 mr-2" />
                      <span>Call to Book: {DISPLAY_PHONE}</span>
                    </a>
                  </div>

                </div>
              </div>
            </section>

            {/* CHEF SIGNATURE BENTO SHOWCASE BLOCK */}
            <section id="chef-showcase-bento" className="py-16 bg-zinc-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                  <div>
                    <span className="text-red-500 font-mono text-xs font-semibold tracking-wider block uppercase">Craftsmanship</span>
                    <h2 className="text-2xl md:text-4xl font-sans font-black tracking-tight text-white mt-1 uppercase">
                      Signature Culinary Creations
                    </h2>
                  </div>
                  <button
                    id="showcase-view-all-btn"
                    onClick={() => setActiveTab('menu')}
                    className="text-xs font-mono text-white hover:text-red-500 flex items-center space-x-1 group hover:underline underline-offset-4"
                  >
                    <span>Browse Full Menu list ({DISPLAY_PHONE})</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  
                  {/* Featured Bento Dish: Roasted Duck */}
                  <div className="md:col-span-8 bg-zinc-900 border border-zinc-805/60 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group">
                    <div className="relative h-64 sm:h-72">
                      <img
                        src={specialImage}
                        alt="Signature Peking crispy Roasted Duck"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-101 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
                      <span className="absolute top-4 left-4 bg-red-600 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                        Signature Recipe
                      </span>
                    </div>
                    <div className="p-6 md:p-8">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h3 className="font-sans font-bold text-xl text-white">Signature Crispy Roasted Duck</h3>
                          <span className="text-xs font-mono text-red-500 tracking-wide mt-1 block">明炉挂炉脆皮鸭</span>
                        </div>
                      </div>
                      <p className="mt-3 text-gray-400 font-serif text-sm leading-relaxed">
                        Indulge in our exquisite slow-hung Peking roasted duck, boasting skin roasted to a high glossy mahogany glass-shatter crisp, while retaining meltingly tender bone-in duck meat beneath. Drizzled with house-crafted五香 spiced sweet plum glaze.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="text-[10px] bg-zinc-950 text-gray-400 px-2.5 py-1 rounded-md border border-zinc-800">Fresh daily</span>
                        <span className="text-[10px] bg-zinc-950 text-gray-400 px-2.5 py-1 rounded-md border border-zinc-800">No preservatives</span>
                        <span className="text-[10px] bg-red-950/20 text-red-400 px-2.5 py-1 rounded-md border border-red-900/20 font-bold">Chef Favorite</span>
                      </div>
                    </div>
                  </div>

                  {/* Featured Bento Dish: Salt Pepper Squid */}
                  <div className="md:col-span-4 bg-zinc-900 border border-zinc-800/60 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group">
                    <div className="p-6 md:p-8 flex flex-col h-full justify-between">
                      <div>
                        <span className="text-amber-500 font-mono text-[9px] font-bold uppercase block tracking-wider mb-2">⭐ Adelaide Hill’s Pride</span>
                        <h3 className="font-sans font-bold text-lg text-white">Adelaide Salt &amp; Pepper Squid</h3>
                        <span className="text-xs font-mono text-red-500 tracking-wide mt-1 block">椒盐五香鲜鱿</span>
                        <p className="mt-4 text-gray-400 text-xs font-serif leading-relaxed">
                          Light, crispy, and highly addictive flash-fried calamari cubes tossed violently in premium pepper-fivespice-cornstarch salt and local red chilies.
                        </p>
                      </div>
                      
                      <div className="mt-6 pt-6 border-t border-zinc-800/60 flex items-center justify-between">
                        <button
                          id="bento-squid-add"
                          onClick={() => { setActiveTab('menu') }}
                          className="text-xs font-sans font-bold uppercase tracking-wider text-red-500 hover:underline"
                        >
                          Book &amp; Dine
                        </button>
                      </div>
                    </div>
                    
                    {/* Decorative spread picture bottom thumbnail */}
                    <div className="h-44 bg-zinc-950 relative overflow-hidden">
                      <img
                        src={spreadImage}
                        alt="Shared Plates"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-75"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent"></div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* REVIEWS & REPUTATION SOCIAL PROOF SUB-PREVIEW */}
            <section id="reputation-social-preview" className="py-12 bg-zinc-900 border-t border-b border-zinc-850/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="max-w-xl mx-auto">
                  <div className="flex justify-center items-center space-x-1 text-amber-500 mb-2">
                    {[1, 2, 3, 4, 5].map((st) => (
                      <Star key={st} className="w-5 h-5 fill-amber-500 text-amber-500" />
                    ))}
                    <span className="text-white font-mono font-bold text-sm ml-2">4.3 / 5.0 Rating</span>
                  </div>
                  
                  <h3 className="font-sans font-black text-white text-xl sm:text-2xl uppercase tracking-wide">
                    Trusted by Adelaide Locals Since Day 1
                  </h3>
                  
                  <p className="mt-3 text-gray-400 text-xs sm:text-sm font-serif italic">
                    &ldquo;East Taste Cafe is a Gouger Street institution. Sizzling hot wok flavors, incredibly fast service, and open late. Simply the best.&rdquo;
                  </p>

                  <button
                    id="home-reviews-nav-btn"
                    onClick={() => setActiveTab('about')}
                    className="mt-6 text-xs text-red-500 hover:text-red-400 font-mono font-bold uppercase tracking-widest underline underline-offset-4"
                  >
                    Read Guest Reviews &amp; History
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* --- 2. MENU TAB VIEW --- */}
        {activeTab === 'menu' && (
          <MenuSection onBookClick={() => setShowBookingModal(true)} />
        )}

        {/* --- 4. ABOUT & OUR STORY VIEW --- */}
        {activeTab === 'about' && (
          <div id="about-story-tab" className="py-16 bg-zinc-950 text-white animate-fade-in leading-relaxed">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-red-500 font-mono text-xs font-semibold tracking-[0.25em] uppercase">Culinary Heritage</span>
                <h2 className="text-3xl md:text-5xl font-sans font-extrabold tracking-tight mt-1 uppercase">Our Adelaide Story</h2>
                <div className="w-12 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
              </div>

              {/* Two Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                
                <div className="space-y-4 text-justify font-serif text-sm text-gray-300 leading-relaxed md:pr-4">
                  <p>
                    Nestled in the heart of Adelaide&apos;s famous <strong className="text-white">Gouger Street dining precinct</strong>, East Taste Cafe has long served as a vital cornerstone of Adelaide&apos;s evening landscape, beloved for its high-energy, late-night dining scene.
                  </p>
                  <p>
                    We special in <strong className="text-white">traditional Chinese cuisine coupled with modern-fusion inspiration</strong>. Our culinary philosophy centers on cooking with unadulterated passion—dishes seared in active roaring woks to achieve that elusive, smoky, breath-of-the-wok essence known as <em>&quot;wok hei&quot;</em>.
                  </p>
                  <p>
                    We believe excellent dining shouldn&apos;t require corporate pretense. We pride ourselves on quick, fiery service, dynamic shared-plate setups, and an unpretentious, bustling layout where friends can split dumplings, seafood, and locally bottled South Australian wine until late hours.
                  </p>
                </div>

                {/* Decorative Right Image Bento Box */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden p-3 relative shadow-2xl">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 relative">
                    <img
                      src={spreadImage}
                      alt="Chinese Fusion Shared feast spread"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-90 shrink-0"
                    />
                  </div>
                  <div className="mt-4 p-4 text-left font-sans">
                    <h4 className="font-bold text-white text-sm uppercase tracking-wide">Family-Style Shared Feast</h4>
                    <p className="text-xs text-gray-400 mt-1">Our tables are designed for group split plates, fostering deep laughter and shared culinary discoveries over steaming dim sum.</p>
                  </div>
                </div>

              </div>

              {/* Culinary Accords Bento */}
              <div className="mt-16 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8">
                <h3 className="font-sans font-bold text-lg text-white uppercase tracking-wider text-center mb-8">What Defines East Taste Cafe</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-red-950/20 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Flame className="w-6 h-6" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-white uppercase">Powerful Wok Hei</h4>
                    <p className="text-xs text-gray-400 mt-2">Piping hot dishes cooked in flash-fires directly to extract rich, caramelized, and deep char flavor profiles.</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-red-950/20 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Wine className="w-6 h-6" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-white uppercase">Local Adelaide Hills Wines</h4>
                    <p className="text-xs text-gray-400 mt-2">Carefully paired red and white wine selections from neighboring hillsides, plus Tsingtao lager to help split the grease.</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="w-12 h-12 bg-red-950/20 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Award className="w-6 h-6" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-white uppercase">4.3-Star Quality Since Day-One</h4>
                    <p className="text-xs text-gray-400 mt-2">An unyielding commitment to fresh sand pippies, clean local squid, family recipes, and uncompromised affordability.</p>
                  </div>
                </div>
              </div>

              {/* Embedded Interactive Reviews list panel */}
              <div className="mt-16">
                <ReviewsSection />
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER BLOCK STYLE */}
      <footer className="bg-[#1a1a1a] border-t border-white/10 text-white font-sans text-xs py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Column 1: Brand & Logo */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 px-2.5 py-0.5 text-base font-sans font-extrabold rounded-md text-white">東</span>
                <span className="font-bold text-base uppercase tracking-wider">East Taste Cafe</span>
              </div>
              <p className="text-gray-400 text-xs font-serif leading-relaxed pr-4">
                Fresh, bold, and highly authentic Chinese-fusion served in an vibrant, unpretentious late-night dining setup on Gouger Street Adelaide.
              </p>
              <div className="flex items-center space-x-1.5 text-xs">
                <span className={`w-2 h-2 rounded-full animate-pulse ${timeState.isOpen ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                <span className={timeState.isOpen ? 'text-emerald-400 font-semibold' : 'text-gray-400'}>
                  {timeState.isOpen ? 'Adelaide Kitchen is open right now!' : 'Kitchen closed right now'}
                </span>
              </div>
            </div>

            {/* Column 2: Hours & Schedule */}
            <div className="md:col-span-4 space-y-3 font-sans">
              <h4 className="font-bold uppercase tracking-wider text-red-500 text-xs">Operational Schedule</h4>
              <ul className="space-y-1.5 text-gray-400 text-[11.5px]">
                <li className="flex justify-between border-b border-zinc-900 pb-1.5">
                  <span>Monday:</span>
                  <span className="text-red-400 font-mono uppercase font-bold text-[10.5px]">Closed</span>
                </li>
                <li className="flex justify-between">
                  <span>Tuesday - Sunday:</span>
                  <span className="font-semibold text-white font-mono">5:00 PM - 11:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact details / Maps */}
            <div className="md:col-span-4 space-y-3 font-sans">
              <h4 className="font-bold uppercase tracking-wider text-red-500 text-xs">Contact &amp; Location</h4>
              <div className="space-y-2 text-gray-400 text-xs">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span className="leading-tight">
                    <strong className="text-white font-sans">{ADDRESS_STREET}</strong>, {ADDRESS_SUBURB}
                    <span className="block text-[10px] text-zinc-500 mt-0.5">Dining Precinct Adelaide, South Australia</span>
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-red-500 shrink-0" />
                  <a href={`tel:${PHONE_NUMBER}`} className="hover:text-white font-mono font-bold">
                    {DISPLAY_PHONE}
                  </a>
                </div>
              </div>

              <div className="pt-2 flex space-x-2">
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="bg-red-650 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded border border-red-600 transition text-[10px] uppercase tracking-wide"
                >
                  Book Table
                </button>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="bg-zinc-900 hover:bg-zinc-800 text-gray-300 px-3 py-1.5 rounded border border-zinc-800 transition text-[10px] uppercase tracking-wide"
                >
                  View Plates
                </button>
              </div>
            </div>

          </div>

          <div className="mt-12 pt-6 border-t border-zinc-900 text-center text-[10.5px] text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="font-mono">
              &copy; {new Date().getFullYear()} East Taste Cafe Adelaide (Gouger St). All Rights Reserved.
            </p>
            <div className="flex space-x-3 text-zinc-600 font-mono">
              <span>Licensed Restaurant No. 231-0268</span>
              <span>&bull;</span>
              <span>Fully Mobile Optimized</span>
            </div>
          </div>
        </div>
      </footer>

      {/* OFFLINE BOOKING ADVISORY MODAL (Replacing digital reservation) */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div id="booking-advisory-modal" className="bg-zinc-900 border border-zinc-850 rounded-2xl max-w-md w-full p-6 text-white relative animate-fade-in shadow-2xl">
            <button 
              onClick={() => setShowBookingModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
              aria-label="Close dialog"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <div className="text-center pb-3 border-b border-zinc-800">
              <span className="text-2xl font-bold bg-red-600 px-3 py-1 rounded-md text-white font-sans inline-block mb-2">東</span>
              <h3 className="font-sans font-extrabold text-xl uppercase tracking-wider">Table Reservations</h3>
              <p className="text-xs text-gray-400 mt-1">Gouger Street Institution &bull; Adelaide</p>
            </div>

            <div className="mt-5 space-y-4 font-sans text-xs sm:text-sm">
              <p className="text-gray-300 text-center leading-relaxed">
                We processes your party requests with premium personal care. Book directly by phone or email.
              </p>

              {/* CALL CARD */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-red-500 font-bold mb-1">Instant Phone Reservation</span>
                <a 
                  href={`tel:${PHONE_NUMBER}`}
                  className="w-full bg-red-600 hover:bg-red-750 font-bold text-center py-2.5 px-4 rounded-lg uppercase tracking-wide flex items-center justify-center space-x-2 text-white border border-red-500 transition-colors"
                >
                  <Phone className="w-4 h-4 fill-white" />
                  <span>Call: {DISPLAY_PHONE}</span>
                </a>
                <span className="text-[10.5px] text-gray-500 mt-2 text-center leading-normal">
                  Best for same-day bookings. Host team speaking English, Mandarin &amp; Cantonese.
                </span>
              </div>

              {/* EMAIL CARD */}
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 flex flex-col items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1 font-bold">Email Reservation Enquiry</span>
                <button 
                  onClick={handleEmailBooking}
                  className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-gray-200 hover:text-white font-bold text-center py-2.5 px-4 rounded-lg uppercase tracking-wide flex items-center justify-center space-x-2 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Enquiry Email</span>
                </button>
                <div className="text-[10.5px] text-gray-500 mt-2 text-center leading-normal">
                  Our host team will review your email at <strong className="text-zinc-400 font-normal">y.wasono@gmail.com</strong> and reply soon.
                </div>
              </div>

              {/* SCHEDULE SUMMARY */}
              <div className="p-3 bg-zinc-950/40 border border-zinc-850 rounded-lg text-center">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 block">Operational Schedule</span>
                <span className="text-[11.5px] text-gray-350 font-serif italic mt-1 block">
                  Tuesday - Sunday 5:00 PM to 11:00 PM (Monday Closed)
                </span>
              </div>
            </div>

            <div className="mt-6 flex">
              <button
                onClick={() => setShowBookingModal(false)}
                className="w-full bg-zinc-800 hover:bg-zinc-700 text-gray-300 py-2.5 rounded-lg text-xs font-sans font-bold transition"
              >
                Close Booking Info
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
