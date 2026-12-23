# ইমতিয়াজ কম্পিউটার এন্ড স্টেশনারি – Portfolio Website

React + Vite + Tailwind CSS + Framer Motion দিয়ে তৈরি Single Page ওয়েবসাইট। কোনো Backend/Database নেই।

## ইনস্টল ও লোকাল রান
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```
Node.js 18 বা তার বেশি প্রয়োজন।

## ব্যবসার তথ্য পরিবর্তন
সব তথ্য `src/data/businessInfo.js`-এ। সার্ভিস তালিকা `src/data/services.js`-এ।

## যে বিষয়গুলো নিজে যাচাই করে বসাতে হবে (অনুমানে বসানো হয়নি)
1. **Google Maps Embed:** Google Maps-এ দোকানটি খুঁজে Share → Embed a map থেকে `src` লিংক নিয়ে `mapEmbedUrl`-এ বসান। ততক্ষণ শুধু "Google Maps-এ খুঁজুন" লিংক দেখাবে।
2. **Facebook Page:** `facebookUrl`-এ আসল লিংক দিন; ফাঁকা থাকলে বাটন দেখাবে না।
3. **ফোন নম্বর:** সাইনবোর্ডের শেষ অংশ ছবিতে কাটা ছিল; ডকুমেন্টের নম্বর (01606-111887) ব্যবহার হয়েছে। মিলিয়ে নিন। WhatsApp নম্বরও একই ধরা হয়েছে, নিশ্চিত করুন।
4. **ডোমেইন:** `index.html` (canonical, og:url, og:image), `public/sitemap.xml` ও `public/robots.txt`-এ `https://imtiaz-computer-stationery.vercel.app` অস্থায়ী নাম। Vercel-এ আসল URL পাওয়ার পর সব জায়গায় বদলান।
5. **Gallery:** `src/sections/Gallery.jsx`-এ placeholder ছবিগুলো আসল ছবি দিয়ে বদলান।
6. **Google Reviews:** আসল Google Business Profile পেলে তবেই রিভিউ যোগ করুন; ভুয়া রিভিউ দেওয়া হয়নি।

## Vercel-এ ডেপ্লয়
1. প্রজেক্ট GitHub-এ push করুন।
2. vercel.com → Add New Project → রিপোজিটরি ইমপোর্ট করুন।
3. Framework: **Vite**, Build: `npm run build`, Output: `dist`।
4. Deploy চাপুন।
