import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Filter, Wheat, Phone } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onBookClick: () => void;
}

export default function MenuSection({ onBookClick }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'vegetarian' | 'gf' | 'popular' | 'chef-special'>('all');

  const categories = ['All', 'Starters', "Chef's Specials", 'Seafood', 'Wok & Noodles', 'Desserts', 'Drinks'];

  // Filter Menu Items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category Match
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      
      // Keyword Match
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.englishTranslation && item.englishTranslation.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
        
      // Dietary Match
      let matchesDietary = true;
      if (dietaryFilter === 'vegetarian') matchesDietary = !!item.isVegetarian;
      if (dietaryFilter === 'gf') matchesDietary = !!item.isGlutenFree;
      if (dietaryFilter === 'popular') matchesDietary = !!item.isPopular;
      if (dietaryFilter === 'chef-special') matchesDietary = !!item.isChefSpecial;

      return matchesCategory && matchesSearch && matchesDietary;
    });
  }, [searchQuery, selectedCategory, dietaryFilter]);

  return (
    <section id="menu-section-wrapper" className="py-12 bg-zinc-950 text-white min-h-screen leading-relaxed">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block and Brand Promise */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-red-500 font-mono text-xs font-semibold tracking-[0.25em] uppercase">
            Signature Flavours
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mt-2">
            The Late Night Chinese Menu
          </h2>
          <div className="w-16 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 font-sans text-sm md:text-base leading-relaxed">
            Every dish is cooked over active, roaring fire pits with standard "wok hei" (breath of the wok) to ensure authentic Adelaide Gouger Street flavors. Bold spices, premium Local ingredients, and sharing-ready portions.
          </p>
        </div>

        {/* Fully Licensed Banner Highlight */}
        <div 
          id="licensed-banner"
          className="mb-10 bg-gradient-to-r from-red-950/40 via-[#180a0a] to-red-950/40 border border-red-900/30 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row items-center justify-between shadow-xl shadow-red-950/10"
        >
          <div className="flex items-center space-x-4 text-center md:text-left mb-4 md:mb-0">
            <div className="p-3 bg-red-600/10 rounded-full border border-red-500/20 text-red-500">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-base md:text-lg text-white uppercase tracking-wider">
                🍷 Fully Licensed Beverage Selection
              </h4>
              <p className="text-xs text-gray-300 mt-1 max-w-xl">
                We proud our selective collections of boutique South Australian wines from the <strong>Adelaide Hills</strong>, craft beers, and imported Chinese premium lagers like cold <strong>Tsingtao</strong> that pair flawlessly with our signature spices.
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <span className="text-[10px] uppercase font-mono tracking-wider bg-red-900/30 text-red-400 px-3 py-1.5 rounded-full border border-red-800/30 font-semibold shadow-inner">
              BYO Wine Bottle Friendly ($8/btl)
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider bg-zinc-900 text-yellow-500 px-3 py-1.5 rounded-full border border-zinc-800 font-semibold shadow-inner">
              Craft Sake &amp; Spirits
            </span>
          </div>
        </div>

        {/* Search, Categories, and Filters Dashboard */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 md:p-6 mb-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search chicken, squid, salt & pepper, mapo tofu, drinks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 text-sm rounded-xl pl-11 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs font-mono text-gray-500 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Dietary Filters */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-mono text-gray-400 flex items-center gap-1.5 mr-1">
                <Filter className="w-3 h-3 text-red-500" /> Filter:
              </span>
              {[
                { id: 'all', label: 'All Items' },
                { id: 'popular', label: '⭐ Popular' },
                { id: 'chef-special', label: '🔥 Chef Special' },
                { id: 'vegetarian', label: '🌱 Veg friendly' },
                { id: 'gf', label: '🌾 Gluten-Free' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  id={`filter-pill-${pill.id}`}
                  onClick={() => setDietaryFilter(pill.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium font-sans transition-all duration-150 ${
                    dietaryFilter === pill.id
                      ? 'bg-red-600 text-white shadow-md shadow-red-900/10'
                      : 'bg-zinc-950 text-gray-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

          </div>

          {/* Large Screen Category Tabs */}
          <div className="mt-6 pt-6 border-t border-zinc-800/40 flex overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent gap-2 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`cat-tab-${cat.toLowerCase().replace("'", "").replace(" ", "-")}`}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-sans font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-red-600/15 text-red-500 border border-red-500/35 font-bold shadow-sm shadow-red-950/40'
                    : 'bg-zinc-950 text-gray-400 border border-zinc-900 hover:text-white hover:bg-zinc-800/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Full Width Menu List Layout (Optimized for Pure Presentation) */}
        <div className="max-w-5xl mx-auto space-y-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 bg-zinc-900/50 rounded-2xl border border-zinc-800/60">
              <p className="text-gray-400 font-sans text-sm">No dishes match your active filters or keywords.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setDietaryFilter('all'); }}
                className="mt-4 text-xs font-mono text-red-500 hover:underline"
              >
                Reset active filters &amp; query
              </button>
            </div>
          ) : (
            // Group items by category if selected "All", otherwise show filtered flat
            <div className="space-y-12">
              {categories.filter(c => c !== 'All' && (selectedCategory === 'All' || selectedCategory === c)).map((cat) => {
                const itemsInCat = filteredItems.filter(item => item.category === cat);
                if (itemsInCat.length === 0) return null;

                return (
                  <div key={cat} id={`menu-category-group-${cat.toLowerCase().replace("'", "").replace(" ", "-")}`} className="space-y-6">
                    {/* Category Header */}
                    <div className="flex items-center space-x-3 pb-2 border-b border-zinc-800">
                      <span className="w-1.5 h-6 bg-red-600 rounded-full" />
                      <h3 className="font-sans font-bold text-lg text-white tracking-wider uppercase">
                        {cat}
                      </h3>
                      <span className="text-[10px] font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded text-gray-400 font-bold">
                        {itemsInCat.length} {itemsInCat.length === 1 ? 'dish' : 'dishes'}
                      </span>
                    </div>

                    {/* Items Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {itemsInCat.map((item) => (
                        <div 
                          key={item.id}
                          id={`menu-item-card-${item.id}`}
                          className="bg-zinc-900 hover:bg-zinc-900/80 rounded-2xl p-5 md:p-6 border border-zinc-850 hover:border-zinc-800 transition-all duration-200 flex flex-col justify-between group shadow-sm"
                        >
                          <div>
                            {/* Header Title + Price */}
                            <div className="flex justify-between items-start space-x-4">
                              <div className="space-y-1">
                                <div className="flex items-center flex-wrap gap-2">
                                  <h4 className="font-sans font-bold text-base md:text-lg text-white group-hover:text-red-400 transition-colors">
                                    {item.name}
                                  </h4>
                                  {item.isPopular && (
                                    <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-[9px] px-2 py-0.5 rounded-full uppercase font-bold font-sans tracking-wide">
                                      Popular
                                    </span>
                                  )}
                                  {item.isChefSpecial && (
                                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] px-2 py-0.5 rounded-full uppercase font-bold font-sans tracking-wide">
                                      Chef Choice
                                    </span>
                                  )}
                                </div>
                                
                                {item.englishTranslation && (
                                  <span className="block text-xs font-mono text-red-500 font-medium tracking-wide">
                                    {item.englishTranslation}
                                  </span>
                                )}
                              </div>

                              {/* Price Element */}
                              <span className="font-mono text-sm font-bold text-red-400 bg-red-950/25 px-2.5 py-1 rounded-lg border border-red-900/40 select-none shrink-0">
                                ${item.price.toFixed(2)}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-400 text-xs sm:text-sm mt-3 font-sans leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          {/* Badges Footer */}
                          <div className="pt-4 mt-4 border-t border-zinc-800/40 flex items-center justify-between">
                            <div className="flex items-center flex-wrap gap-2">
                              {item.isVegetarian && (
                                <span className="text-[10px] bg-emerald-950/20 text-emerald-400 border border-emerald-900/30 px-2 py-0.5 rounded-md font-sans font-medium">
                                  🌱 Vegetarian
                                </span>
                              )}
                              {item.isGlutenFree && (
                                <span className="text-[10px] bg-indigo-950/20 text-indigo-400 border border-indigo-900/30 px-2 py-0.5 rounded-md font-sans font-medium flex items-center gap-1">
                                  <Wheat className="w-2.5 h-2.5" /> Gluten-Free
                                </span>
                              )}
                              {item.spicyLevel !== undefined && item.spicyLevel > 0 && (
                                <div className="flex items-center bg-red-950/10 border border-red-900/20 px-2 py-0.5 rounded-md">
                                  <Flame className="w-2.5 h-2.5 text-red-500 fill-red-500" />
                                  <span className="text-[9px] font-bold text-red-400 ml-1">
                                    {item.spicyLevel === 3 ? 'EXTREME' : item.spicyLevel === 2 ? 'HOT' : 'SPICY'}
                                  </span>
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] font-mono text-zinc-650 opacity-0 group-hover:opacity-100 transition-opacity">
                              East Taste Cafe Adelaide
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Global Call to Action Section at bottom of menu page */}
        <div className="max-w-3xl mx-auto mt-16 text-center bg-zinc-900 border border-zinc-850 p-6 sm:p-8 rounded-3xl shadow-xl">
          <span className="text-red-500 font-mono text-xs uppercase tracking-widest block mb-1">Make a Date with Us</span>
          <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-white uppercase tracking-wider">Ready to taste Gouger Street Tradition?</h3>
          <p className="text-xs sm:text-sm text-gray-400 max-w-lg mx-auto mt-2 leading-relaxed">
            Reserve your space easily via telephone call or custom email enquiry. Our family welcomes small party dates up to large private banquets.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onBookClick}
              className="w-full sm:w-auto bg-red-650 hover:bg-red-750 text-white font-sans text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-xl border border-red-650 shadow-md shadow-red-950/45 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Book, Call or Email Info</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
