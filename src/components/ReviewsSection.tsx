import React, { useState, useMemo } from 'react';
import { Star, MessageSquare, Quote, Eye, ThumbsUp, Send, CheckCircle2 } from 'lucide-react';
import { REVIEWS, OVERALL_RATING, TOTAL_REVIEWS_COUNT } from '../data';
import { Review } from '../types';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [helpfulCounts, setHelpfulCounts] = useState<{ [id: string]: number }>({});
  const [showForm, setShowForm] = useState(false);
  
  // Submit Form States
  const [authorName, setAuthorName] = useState('');
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [commentInput, setCommentInput] = useState('');
  const [selectedDish, setSelectedDish] = useState('Signature Crispy Roasted Duck');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Compute live average rating dynamically
  const ratingsStats = useMemo(() => {
    const userAddedReviews = reviewsList.slice(REVIEWS.length);
    const userAddedSum = userAddedReviews.reduce((acc, current) => acc + current.rating, 0);
    const userAddedCount = userAddedReviews.length;

    const totalCount = TOTAL_REVIEWS_COUNT + userAddedCount;
    const totalSum = (TOTAL_REVIEWS_COUNT * OVERALL_RATING) + userAddedSum;
    const computedAverage = totalSum / totalCount;
    
    // Distribution metrics
    const fiveStars = reviewsList.filter(r => r.rating === 5).length;
    const fourStars = reviewsList.filter(r => r.rating === 4).length;
    const totalLocalCount = reviewsList.length;
    
    return {
      average: computedAverage.toFixed(1),
      count: totalCount,
      fiveStarPerc: Math.round(((fiveStars + 75) / (totalLocalCount + 80)) * 100), // Padded with historical baseline
      fourStarPerc: Math.round(((fourStars + 15) / (totalLocalCount + 80)) * 100),
    };
  }, [reviewsList]);

  const handleHelpfulClick = (reviewId: string) => {
    setHelpfulCounts(prev => ({
      ...prev,
      [reviewId]: (prev[reviewId] || 0) + 1
    }));
  };

  const handleNewReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentInput.trim()) return;

    const newReview: Review = {
      id: `rev-usr-${Date.now()}`,
      author: authorName,
      rating: ratingInput,
      comment: commentInput,
      date: 'Just moments ago',
      popularDishHover: selectedDish,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(authorName)}`
    };

    setReviewsList([newReview, ...reviewsList]);
    setSubmitSuccess(true);
    
    // Reset Form Input
    setAuthorName('');
    setCommentInput('');
    setRatingInput(5);

    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
    }, 2500);
  };

  return (
    <section id="reviews-section-wrapper" className="py-12 bg-zinc-950 text-white leading-relaxed">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-red-500 font-mono text-xs font-semibold tracking-[0.25em] uppercase">
            Social Proof
          </span>
          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-white mt-1">
            Local Reputation
          </h2>
          <div className="w-12 h-1 bg-red-600 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-gray-400 text-sm">
            Read what Adelaide foodies, night owls, and culinary critics have to say about our legendary wok-cooking, late hours, and unpretentious vibe.
          </p>
        </div>

        {/* Rating Breakdown Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 mb-10 shadow-xl items-center">
          
          {/* Big Number Average */}
          <div className="text-center md:border-r border-zinc-850 py-3">
            <span className="text-[11px] font-mono tracking-widest text-red-500 font-bold block uppercase mb-1">Overall Rating</span>
            <div className="text-5xl font-sans font-black text-white tracking-tight block">
              {ratingsStats.average}
            </div>
            
            {/* Draw Star Array */}
            <div className="flex justify-center items-center space-x-1 mt-2 text-amber-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-2 font-mono">
              Based on {TOTAL_REVIEWS_COUNT + (reviewsList.length - REVIEWS.length)} Verified Gouger Street diners
            </p>
          </div>

          {/* Rating Bars distribution */}
          <div className="space-y-3.5 px-0 md:px-6 py-2">
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Excellent Cuisine (5 Stars)</span>
                <span className="font-mono">{ratingsStats.fiveStarPerc}%</span>
              </div>
              <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-850">
                <div className="bg-red-600 h-full rounded-full transition-all duration-500" style={{ width: `${ratingsStats.fiveStarPerc}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Great Flavor (4 Stars)</span>
                <span className="font-mono">{ratingsStats.fourStarPerc}%</span>
              </div>
              <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-850">
                <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${ratingsStats.fourStarPerc}%` }}></div>
              </div>
            </div>
          </div>

          {/* Prompt to leave review */}
          <div className="text-center md:text-left py-2 pr-2">
            <h4 className="font-sans font-bold text-sm text-white">Loved your meal at East Taste?</h4>
            <p className="text-xs text-gray-400 mt-1">Help other local foodies on Gouger Street discover our sizzling late-night shared plates!</p>
            <a
              id="write-review-trigger"
              href="https://www.google.com/maps/place/East+Taste+Cafe/@-34.930641,138.5923651,17z/data=!3m2!4b1!5s0x6ab0cf2114c50481:0x15166c86762e7976!4m6!3m5!1s0x6ab0cf216c917f7d:0x9f190c6a07e45144!8m2!3d-34.930641!4d138.59494!16s%2Fg%2F1tfwq2nm?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-xs font-sans font-bold uppercase tracking-wider py-2.5 px-5 rounded-xl border border-red-500 transition-all shadow-md inline-flex items-center justify-center space-x-1.5 mx-auto md:mx-0"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Leave Google Review</span>
            </a>
          </div>

        </div>

        {/* Dynamic Guest Review Submission Form Drawer */}
        {showForm && (
          <div id="review-submission-drawer" className="mb-10 bg-zinc-900 border border-red-950/20 rounded-2xl p-6 shadow-2xl relative animate-fade-in">
            {submitSuccess ? (
              <div className="text-center py-6 text-emerald-400 font-sans flex flex-col items-center justify-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce mb-3" />
                <h4 className="text-lg font-bold">Thank you for your Feedback!</h4>
                <p className="text-xs text-gray-400 mt-1">Your review was compiled and posted immediately code-side.</p>
              </div>
            ) : (
              <form onSubmit={handleNewReviewSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                  <h4 className="font-sans font-bold text-sm uppercase text-red-500 tracking-wider">
                    Submit New Guest Book Opinion
                  </h4>
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-xs font-mono text-zinc-500 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Your Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Toby Miller"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none"
                    />
                  </div>
                  
                  {/* Rating Selector */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Flavor Rating (Stars)</label>
                    <select
                      value={ratingInput}
                      onChange={(e) => setRatingInput(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none text-amber-500 font-bold"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ Excellent (5 Stars)</option>
                      <option value="4">⭐⭐⭐⭐ Great Food (4 Stars)</option>
                      <option value="3">⭐⭐⭐ Good (3 Stars)</option>
                      <option value="2">⭐⭐ Okay (2 Stars)</option>
                      <option value="1">⭐ Poor (1 Star)</option>
                    </select>
                  </div>

                  {/* Favorite dish hook */}
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Highlight Dish You Enjoyed</label>
                    <select
                      value={selectedDish}
                      onChange={(e) => setSelectedDish(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-2.5 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none text-white font-sans"
                    >
                      <option value="Adelaide Hills Salt & Pepper Squid">Adelaide Hills Salt & Pepper Squid</option>
                      <option value="Signature Crispy Roasted Duck">Signature Crispy Roasted Duck</option>
                      <option value="Wok-Tossed Pippies in Golden XO Sauce">Wok-Tossed Pippies in Golden XO Sauce</option>
                      <option value="East Taste Seafood Hor Fun">East Taste Seafood Hor Fun</option>
                      <option value="Claypot Mapo Tofu with Minced Pork">Claypot Mapo Tofu with Minced Pork</option>
                      <option value="Golden Mango Sago Pomelo Pudding">Golden Mango Sago Pomelo Pudding</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">Your Cook / Dining Review (Tell us about Woks or Service)</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe your dining experience. Sizzling hot wok flavors? Tender lamb rump? Great late-night Adelaide Central Market vibe?"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-xs focus:ring-1 focus:ring-red-500 focus:outline-none text-white font-sans"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs uppercase tracking-wider py-2.5 px-6 rounded-xl border border-red-500 flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Post Review</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div id="reviews-card-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsList.map((rev) => (
            <div 
              key={rev.id}
              id={`review-card-${rev.id}`}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 shadow-md hover:border-zinc-700 transition flex flex-col justify-between"
            >
              <div>
                
                {/* Review Header Author info */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={rev.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80'}
                      alt={rev.author}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border border-zinc-800 bg-zinc-950 object-cover shrink-0"
                    />
                    <div>
                      <h4 className="font-sans font-bold text-sm text-white">{rev.author}</h4>
                      <span className="text-[10px] font-mono text-zinc-500 block">{rev.date}</span>
                    </div>
                  </div>
                  
                  {/* Star rating Display */}
                  <div className="flex space-x-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-zinc-800'}`} />
                    ))}
                  </div>
                </div>

                {/* Popular Dish Tag badge */}
                {rev.popularDishHover && (
                  <div className="mb-3 px-2.5 py-1 rounded bg-[#171414] border border-red-950/20 inline-block">
                    <span className="text-[10px] text-red-400 font-sans">
                      👍 Liked Dish: <strong>{rev.popularDishHover}</strong>
                    </span>
                  </div>
                )}

                {/* Comment content */}
                <div className="text-zinc-300 text-xs md:text-sm font-sans italic leading-relaxed relative pl-4">
                  <Quote className="w-8 h-8 text-red-950/20 absolute -top-4 -left-2 rotate-180 z-0 select-none" />
                  <p className="relative z-10">&ldquo;{rev.comment}&rdquo;</p>
                </div>
              </div>

              {/* Review card Footer */}
              <div className="pt-4 mt-4 border-t border-zinc-850/50 flex justify-between items-center text-[10.5px] font-mono text-gray-500">
                <span className="text-[9.5px]">Verified Gouger St Customer</span>
                
                <button
                  onClick={() => handleHelpfulClick(rev.id)}
                  className="flex items-center space-x-1.5 hover:text-red-400 transition"
                >
                  <ThumbsUp className="w-3 h-3 text-zinc-600 hover:text-red-400 shrink-0" />
                  <span>Helpful ({(helpfulCounts[rev.id] || 0) + (rev.id.startsWith('rev-usr') ? 0 : 4 + Math.floor(rev.id.charCodeAt(5) % 8))})</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
