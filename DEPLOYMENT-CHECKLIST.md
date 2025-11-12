# 🚀 Deployment Checklist - PROYECT Escalada

## When You're Ready to Deploy to Production

---

## 📋 Pre-Deployment: Update URLs

### 1. Update `app/layout.tsx`
Replace localhost URLs with your production domain:

```typescript
// Line 50: Update canonical and OG URL
openGraph: {
  url: "https://www.your-domain.com",  // Change this
  // ...
},
alternates: {
  canonical: "https://www.your-domain.com",  // Change this
}
```

### 2. Update `lib/structured-data.ts`
Replace all URLs in schemas:

```typescript
// Line 5: Organization @id
"@id": "https://www.your-domain.com/#organization",

// Line 7: Organization URL
url: "https://www.your-domain.com",

// Line 12: Logo URL
url: "https://www.your-domain.com/logoBlanco.png",

// Line 17: Image URL
image: "https://www.your-domain.com/climbing-real-1.webp",

// And so on for all URLs...
```

**Quick Find & Replace:**
- Find: `https://proyect-escalada.com`
- Replace: `https://www.your-actual-domain.com`

### 3. Update `public/sitemap.xml`
```xml
<!-- Change all URLs -->
<loc>https://www.your-domain.com/</loc>
<image:loc>https://www.your-domain.com/climbing-real-1.webp</image:loc>
<!-- etc... -->
```

### 4. Update `public/robots.txt`
```txt
Sitemap: https://www.your-domain.com/sitemap.xml
```

---

## 🌐 Domain & Hosting Setup

### Recommended Providers:
1. **Vercel** (Best for Next.js) ⭐
   - Automatic deployments from Git
   - Free SSL certificate
   - Great performance
   - https://vercel.com

2. **Netlify** (Alternative)
   - Similar features to Vercel
   - https://netlify.com

3. **Hostinger** (Argentina-based)
   - Local support
   - Decent pricing

### Domain Registrars (Argentina):
- **NIC Argentina**: .ar domains
- **Donweb**: Popular in Argentina
- **Hostinger**: International + local

### Suggested Domains:
1. `proyect-escalada.com.ar` (Best)
2. `proyectescalada.com.ar`
3. `proyectboulder.com.ar`
4. `proyect.com.ar` (if available)

---

## 🔐 Post-Deployment: Technical Setup

### 1. Google Search Console ⭐ PRIORITY
**Why**: Monitor search performance, submit sitemap

**Steps:**
1. Go to: https://search.google.com/search-console
2. Add property: `https://www.your-domain.com`
3. Verify ownership (HTML file or DNS)
4. Submit sitemap: `https://www.your-domain.com/sitemap.xml`
5. Request indexing for homepage

**Expected**: Indexed within 24-48 hours

---

### 2. Google Analytics 4
**Why**: Track visitors, behavior, conversions

**Steps:**
1. Go to: https://analytics.google.com
2. Create account for "PROYECT Escalada"
3. Get Measurement ID (G-XXXXXXXXXX)
4. Add to Next.js (already has Vercel Analytics)

**Optional**: Track events (button clicks, form submissions)

---

### 3. Google Business Profile ⭐⭐⭐ CRITICAL
**Why**: Appear in Google Maps, local 3-pack

**Steps:**
1. Go to: https://business.google.com
2. Create business:
   - Name: **PROYECT Escalada**
   - Address: **24 e/ 46 y 47, La Plata, Buenos Aires**
   - Category: **Gym, Rock Climbing Gym**
   - Phone: **+54 221 456 789**
   - Website: **https://www.your-domain.com**

3. Verify location:
   - Postcard to address (5-7 days)
   - Or instant if eligible

4. Complete profile:
   - Upload 20+ photos
   - Add business hours
   - Write description
   - Add services
   - Link social media

5. Get reviews:
   - Share review link with clients
   - Goal: 10+ reviews in first month

**Impact**: Huge for local SEO! 🔥

---

### 4. Social Media Updates

#### Facebook
- Update bio link: `https://www.your-domain.com`
- Post announcement: "Nuevo sitio web! 🎉"
- Pin post with link

#### Instagram
- Update bio link: `https://www.your-domain.com`
- Story highlight with website link
- Post carousel showing site features

#### Update on:
- WhatsApp Business status
- Instagram DM auto-reply
- Email signature

---

## 🎨 Create OG Image (Important!)

### Recommended Tool:
- **Canva** (free): https://canva.com
- **Figma** (free): https://figma.com

### Specifications:
- **Size**: 1200 x 630 pixels
- **Format**: JPG (< 300KB)
- **Content**:
  - Logo (white)
  - Text: "PROYECT Boulder La Plata"
  - Background: Climbing image
  - Address: "24 e/ 46 y 47"

### Save as:
- `public/og-image.jpg`

### Update in code:
```typescript
// app/layout.tsx - line 55
images: [
  {
    url: "/og-image.jpg",  // Change this
    width: 1200,
    height: 630,
  }
]
```

---

## ✅ Testing Checklist

### Before Going Live:

#### 1. Test Meta Tags
- Tool: https://metatags.io
- Enter your URL
- Check preview for:
  - ✅ Facebook
  - ✅ Twitter
  - ✅ LinkedIn

#### 2. Test Structured Data
- Tool: https://search.google.com/test/rich-results
- Enter your URL
- Should show:
  - ✅ LocalBusiness
  - ✅ Star ratings
  - ✅ Hours, phone, address

#### 3. Test Mobile-Friendly
- Tool: https://search.google.com/test/mobile-friendly
- Enter your URL
- Should pass all tests

#### 4. Test Performance
- Tool: https://pagespeed.web.dev
- Enter your URL
- Goal: 90+ score

#### 5. Test Accessibility
- Tool: https://wave.webaim.org
- Enter your URL
- Fix any errors

---

## 📊 Week 1 Actions

### Day 1 (Launch Day)
- ✅ Deploy to production
- ✅ Update all URLs
- ✅ Submit sitemap to Google
- ✅ Update social media links
- ✅ Announce on social media

### Day 2-3
- ✅ Set up Google Business Profile
- ✅ Ask 5 clients for reviews
- ✅ Monitor Search Console
- ✅ Check analytics

### Day 4-7
- ✅ Get 5+ Google reviews
- ✅ Post on Instagram (2-3 times)
- ✅ Monitor keyword rankings
- ✅ Fix any issues

---

## 🎯 30-Day Goals

### Search Rankings:
- "proyect escalada" → #1
- "boulder la plata" → Top 5
- "muro escalada la plata" → Top 5

### Google Business:
- 10+ reviews (5 stars)
- 50+ photos
- 100+ profile views

### Website Traffic:
- 500+ organic visitors
- 50+ social referrals
- 20+ Google Maps clicks

---

## 🔍 Monitoring Tools

### Weekly Check:
1. **Google Search Console**
   - Impressions, clicks, position
   - Index coverage
   - Mobile usability

2. **Google Business Insights**
   - Profile views
   - Search queries
   - Actions (calls, directions)

3. **Analytics**
   - Visitors
   - Traffic sources
   - Popular pages

### Monthly Reports:
- Keyword rankings
- Competitor analysis
- Conversion rate

---

## 💰 Budget Allocation ($200)

### Suggested Spending:

1. **Domain** (.com.ar)
   - Cost: $10-20/year
   - Priority: HIGH

2. **Professional Photos**
   - Cost: $50-100 (photographer)
   - Priority: MEDIUM
   - Impact: Huge for Google Business

3. **Google Ads** (Optional)
   - Cost: $100-150/month
   - Keywords: "boulder la plata"
   - Only after organic SEO is working

4. **Content Creation**
   - Cost: $50 (blog articles)
   - Priority: MEDIUM
   - 3-5 articles

**Recommendation**: Start with domain + photos

---

## 🚨 Common Mistakes to Avoid

### ❌ Don't:
1. Change URLs after submitting to Google
2. Forget to update structured data URLs
3. Leave OG image as placeholder
4. Ignore Google Business Profile
5. Buy fake reviews (Google penalties)
6. Forget to add Analytics

### ✅ Do:
1. Test everything before launch
2. Monitor Search Console weekly
3. Respond to all reviews (good & bad)
4. Post regularly on social media
5. Ask real clients for reviews
6. Keep NAP consistent everywhere

---

## 📞 Need Help?

### Free SEO Tools:
- Google Search Console
- Google Analytics
- Google Business Profile
- Bing Webmaster Tools

### Paid Tools (Optional):
- Ahrefs ($99/mo) - Competitor analysis
- SEMrush ($119/mo) - Keyword research
- Moz Local ($99/year) - Local SEO

### Communities:
- Reddit: /r/SEO
- Facebook: SEO Argentina groups
- YouTube: Tutorials en español

---

## ✅ Final Checklist

Before deploying, verify:

- [ ] All localhost URLs updated to production
- [ ] Sitemap updated with production URLs
- [ ] Robots.txt updated
- [ ] OG image created (1200x630)
- [ ] Tested on all devices
- [ ] Tested meta tags preview
- [ ] Tested structured data
- [ ] Analytics installed
- [ ] Social media links updated
- [ ] Google Business Profile claimed
- [ ] Contact info is accurate
- [ ] All images have alt text
- [ ] No broken links
- [ ] Fast loading speed
- [ ] SSL certificate active (HTTPS)

---

## 🎉 You're Ready to Launch!

**Remember**: SEO is a marathon, not a sprint. 

Results typically appear in:
- **Week 1-2**: Google indexes your site
- **Week 3-4**: Start ranking for brand terms
- **Month 2-3**: Ranking for competitive keywords
- **Month 4-6**: Top positions for local keywords

**Stay consistent, monitor metrics, and adjust strategy!**

---

**Questions?** Review these documents:
- `SEO-ANALYSIS.md` - Full audit
- `PHASE-1-IMPLEMENTATION.md` - What was done
- `BEFORE-AFTER-COMPARISON.md` - Results

**Good luck! 🚀 ¡Éxitos con PROYECT!**

