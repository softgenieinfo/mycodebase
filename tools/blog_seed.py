"""13 SEO articles + original cover art (no AI images, no watermarks).
Run: python tools/blog_seed.py  -> assets/img/blog/<slug>.webp and supabase/seed-blog.sql
"""
import hashlib, json, math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img" / "blog"; IMG.mkdir(parents=True, exist_ok=True)

CATS = [  # slug, name, description, colours (dark, mid, light)
 ("websites", "Websites", "Building websites that load fast and bring enquiries.", ("#0f38b8", "#1546d9", "#0ea5e9")),
 ("ai-automation", "AI & Automation", "Practical AI for small and growing businesses.", ("#8f1b5c", "#c0267d", "#f0569f")),
 ("business-growth", "Business Growth", "Digital tips for Indian MSMEs.", ("#116232", "#15803d", "#3cc46e")),
 ("mobile-apps", "Mobile Apps", "Android, iOS and app-like websites.", ("#5b21b6", "#7c3aed", "#a855f7")),
 ("cloud-devops", "Cloud & Hosting", "Hosting, servers and keeping software running.", ("#0b6f66", "#0d9488", "#22c3a6")),
 ("security", "Security & Privacy", "Keeping your website, customers and data safe.", ("#b02f14", "#e8411f", "#f97316")),
 ("design-ux", "Design & UX", "Design that is clear, accessible and converts.", ("#9a5300", "#d97706", "#f9b318")),
]
CAT = {c[0]: c for c in CATS}

P = []  # slug, title, category, tags, excerpt, read_min, motif, body
def post(slug, title, cat, tags, excerpt, motif, body):
    words = len(" ".join(body).replace("<", " <").split())
    P.append(dict(slug=slug, title=title, cat=cat, tags=tags, excerpt=excerpt, motif=motif, body="".join(body), read_min=max(3, round(words / 200))))

post("ai-agents-for-small-business", "AI agents for small businesses: what they can really do today", "ai-automation",
 ["ai agents", "automation", "small business"],
 "AI agents can now read messages, look things up and take simple actions for you. Here is where they help a small business today, and where a person should stay in charge.", "nodes", [
 "<p>An <strong>AI agent</strong> is software that can understand a request in plain language, decide on the steps to answer it, and use tools — your calendar, your product list, your CRM — to finish the job. Two years ago this was a demo. Today it is practical for everyday business work.</p>",
 "<h2>Where agents already save time</h2><ul><li><strong>Enquiry handling:</strong> answering common questions on WhatsApp or your website, any hour of the day.</li><li><strong>Lead qualification:</strong> asking budget, timeline and requirement, then passing a complete summary to your team.</li><li><strong>Bookings:</strong> checking free slots and confirming appointments with reminders.</li><li><strong>Back-office tasks:</strong> reading invoices, filling spreadsheets, drafting follow-up messages.</li></ul>",
 "<h2>Where a person should stay in charge</h2><p>Agents are good at repetitive, well-defined work. Pricing exceptions, complaints, refunds and anything legal should be routed to a person. A well-built agent knows when to say “let me connect you to our team”.</p>",
 "<h2>How to start without risk</h2><ol><li>Pick one repetitive task that eats hours every week.</li><li>Write down the questions customers ask and the correct answers.</li><li>Launch the agent on that single task, review its conversations weekly, and improve.</li></ol>",
 "<blockquote>Start narrow, measure the hours saved, then expand. That is how AI pays for itself.</blockquote>",
 "<p>Softgenie builds AI assistants that connect to WhatsApp, your website and your CRM. <a href=\"/services/ai-solutions\">See our AI solutions</a>.</p>"])

post("core-web-vitals-explained", "Core Web Vitals in plain words: LCP, INP and CLS", "websites",
 ["core web vitals", "page speed", "seo"],
 "Google measures how fast and stable your pages feel to real visitors. Here is what LCP, INP and CLS mean and how to improve each one.", "gauge", [
 "<p>Google uses three measurements, called <strong>Core Web Vitals</strong>, to judge how a page feels to real visitors. They affect search visibility and, more importantly, whether people stay.</p>",
 "<h2>LCP — how fast the main content appears</h2><p><em>Largest Contentful Paint</em> is the time until the biggest image or text block is visible. Google’s guideline for a good page is <strong>2.5 seconds or less</strong>. Heavy hero images and slow hosting are the usual causes.</p>",
 "<h2>INP — how quickly the page reacts</h2><p><em>Interaction to Next Paint</em> measures the delay between a tap and the page responding. A good score is <strong>200 milliseconds or less</strong>. Too much JavaScript — sliders, trackers, chat widgets — is the common culprit.</p>",
 "<h2>CLS — does the layout jump?</h2><p><em>Cumulative Layout Shift</em> measures unexpected movement, like a button moving just as you tap it. Aim for <strong>0.1 or less</strong>. Give images fixed dimensions and reserve space for banners.</p>",
 "<h2>Quick wins</h2><ul><li>Compress images to WebP or AVIF and size them for the screen.</li><li>Host fonts on your own domain and load only the weights you use.</li><li>Remove plugins and scripts you do not need.</li><li>Use good hosting with a CDN.</li></ul>",
 "<p>Check your site free at <a href=\"https://pagespeed.web.dev\" target=\"_blank\" rel=\"noopener\">PageSpeed Insights</a>. Want help fixing it? <a href=\"/services/website-development\">Talk to us</a>.</p>"])

post("progressive-web-apps-guide", "Progressive Web Apps: app-like websites without the app store", "mobile-apps",
 ["pwa", "mobile", "web apps"],
 "A Progressive Web App installs on a phone like an app, works on poor networks and needs no app-store approval. Is it right for your business?", "phone", [
 "<p>A <strong>Progressive Web App (PWA)</strong> is a website that behaves like an app. Customers can add it to their home screen, open it full-screen and, with the right setup, use parts of it offline.</p>",
 "<h2>Why businesses choose PWAs</h2><ul><li><strong>One build for every device:</strong> Android, iPhone and desktop share the same code.</li><li><strong>No store approval:</strong> updates go live the moment you publish.</li><li><strong>Lighter than native apps:</strong> quick to install, small on storage.</li><li><strong>Found on Google:</strong> every screen is still a web page search engines can read.</li></ul>",
 "<h2>When a native app is still better</h2><p>If you need deep phone features — Bluetooth devices, heavy background tasks, advanced camera work — or a strong presence in the app stores, a native or cross-platform app is the better path.</p>",
 "<h2>Good fits for a PWA</h2><p>Online stores, booking systems, customer portals, field-staff tools and internal dashboards.</p>",
 "<p>Not sure which you need? <a href=\"/services/app-development\">Ask us about app development</a> and we will recommend honestly.</p>"])

post("headless-cms-explained", "Headless CMS explained for business owners", "websites",
 ["cms", "headless", "content"],
 "A headless CMS keeps your content separate from your website design, so one update can appear on your site, app and more. Here is when it makes sense.", "layers", [
 "<p>A <strong>CMS</strong> (content management system) lets your team edit text, images and blog posts without touching code. A <strong>headless CMS</strong> stores that content separately from how it is displayed.</p>",
 "<h2>What “headless” changes</h2><p>Your content lives in one place and is delivered to any screen — website, mobile app, kiosk or WhatsApp catalogue. Designers can rebuild the website without moving content, and the site can be pre-built for speed.</p>",
 "<h2>Benefits</h2><ul><li>Very fast pages, because the site can be generated ahead of time.</li><li>Better security: the editing system is not exposed on the public site.</li><li>One source of truth for multiple channels.</li></ul>",
 "<h2>Things to plan</h2><p>Previewing drafts, editor training and hosting setup need thought. For a small brochure site, a simple editor may be enough.</p>",
 "<p>This very website uses the same idea: content is edited in an admin portal and delivered to fast, pre-built pages.</p>"])

post("passkeys-passwordless-login", "Passkeys: the end of forgotten passwords", "security",
 ["passkeys", "login", "security"],
 "Passkeys let customers sign in with a fingerprint, face or phone PIN instead of a password. They are safer against phishing and easier to use.", "key", [
 "<p>Passwords are hard to remember, often reused and easy to steal through fake login pages. <strong>Passkeys</strong> replace them with the lock you already use on your phone or laptop: fingerprint, face or device PIN.</p>",
 "<h2>How passkeys work</h2><p>Your device creates a pair of keys for each website. The private key never leaves the device; the website only keeps the public key. There is nothing for a fake site to steal.</p>",
 "<h2>Why customers like them</h2><ul><li>No password to remember or reset.</li><li>Sign-in in a second with a fingerprint.</li><li>Works across devices through Google and Apple accounts.</li></ul>",
 "<h2>Should your site offer passkeys?</h2><p>If customers log in to order, book or track — yes, offer passkeys alongside email login. Fewer forgotten-password emails means fewer lost sales.</p>",
 "<p>Planning a customer portal? <a href=\"/services/custom-software\">See our custom software work</a>.</p>"])

post("upi-razorpay-website-payments", "Adding UPI and Razorpay to your website: a practical guide", "business-growth",
 ["upi", "razorpay", "payments", "ecommerce"],
 "Indian customers expect to pay by UPI in seconds. Here is how online payments work on a website, what to prepare and how to avoid common mistakes.", "card", [
 "<p>For Indian customers, <strong>UPI</strong> is the default way to pay. A website that accepts UPI, cards and net banking through a payment gateway like <strong>Razorpay</strong> turns visitors into paying customers without a phone call.</p>",
 "<h2>What you need before you start</h2><ul><li>A business bank account and business documents for the gateway’s verification (KYC).</li><li>Clear prices, refund policy, terms and contact details on your website — gateways check these.</li><li>A website on HTTPS (the padlock).</li></ul>",
 "<h2>How a payment flows</h2><ol><li>The customer chooses products or a booking slot.</li><li>The website creates an order and opens the gateway’s secure checkout.</li><li>The customer pays by UPI app, QR, card or net banking.</li><li>The gateway confirms the payment to your server, and only then the order is marked paid.</li></ol>",
 "<h2>Common mistakes</h2><ul><li>Marking orders paid from the browser alone instead of the server-side confirmation.</li><li>No automatic message to the customer after payment.</li><li>No daily matching of gateway settlements with orders.</li></ul>",
 "<p>We set up stores and booking sites with UPI and WhatsApp order alerts. <a href=\"/services/website-development\">Start your online store</a>.</p>"])

post("flutter-vs-react-native", "Flutter vs React Native: choosing a cross-platform app stack", "mobile-apps",
 ["flutter", "react native", "app development"],
 "Both let you build one app for Android and iPhone. Here is how Flutter and React Native differ and how to choose for your project.", "split", [
 "<p>Building separate Android and iOS apps doubles cost. <strong>Cross-platform</strong> frameworks let one team ship both from one codebase. The two leaders are <strong>Flutter</strong> (from Google) and <strong>React Native</strong> (from Meta).</p>",
 "<h2>Flutter</h2><ul><li>Draws every pixel itself, so designs look identical on every phone.</li><li>Uses the Dart language.</li><li>Strong for custom, animated, brand-heavy interfaces.</li></ul>",
 "<h2>React Native</h2><ul><li>Uses the phone’s native components with JavaScript or TypeScript.</li><li>Shares skills and sometimes code with React websites.</li><li>Large library ecosystem.</li></ul>",
 "<h2>How we choose</h2><p>We look at your design, the phone features you need, whether you already have a React website, and who will maintain the app. Both produce fast, professional apps — the right choice depends on your situation, not on hype.</p>",
 "<p><a href=\"/services/app-development\">Plan your app with us</a>.</p>"])

post("serverless-edge-hosting", "Serverless and edge hosting: faster sites with less server work", "cloud-devops",
 ["serverless", "edge", "hosting", "cdn"],
 "Serverless functions and edge networks run your website close to every visitor and scale automatically. What they are and when to use them.", "cloud", [
 "<p>Traditional hosting means one server, in one city, that you must maintain. <strong>Serverless</strong> and <strong>edge</strong> hosting change that: your code runs on demand, on networks spread across many locations.</p>",
 "<h2>Serverless in one line</h2><p>You upload small functions; the provider runs them when needed and scales them automatically. You pay for what runs, not for an idle server.</p>",
 "<h2>The edge in one line</h2><p>Pages and code are served from the location nearest to each visitor, so someone in Bengaluru and someone in Dubai both get a fast response.</p>",
 "<h2>Good uses</h2><ul><li>Marketing websites and blogs (pre-built pages on a CDN).</li><li>Forms, payment confirmations and small APIs.</li><li>Traffic spikes during sales or campaigns.</li></ul>",
 "<h2>Things to watch</h2><p>Long-running jobs and heavy databases still need the right backend. A good architecture mixes both.</p>"])

post("rag-chatbots-business-knowledge", "Chatbots that know your business: how RAG works", "ai-automation",
 ["rag", "chatbot", "ai", "knowledge base"],
 "Retrieval-augmented generation lets an AI assistant answer from your own documents, prices and policies instead of guessing. A simple explanation.", "doc", [
 "<p>A general AI model knows a lot about the world but nothing about your price list or return policy. <strong>Retrieval-augmented generation (RAG)</strong> fixes that by letting the assistant look up your own documents before it answers.</p>",
 "<h2>How it works</h2><ol><li>Your documents — FAQs, brochures, policies, product sheets — are split into small passages and indexed.</li><li>When a customer asks a question, the system finds the most relevant passages.</li><li>The AI writes the answer using only those passages, and can show where it came from.</li></ol>",
 "<h2>Why it matters</h2><ul><li>Answers match your real policies.</li><li>Update a document and the assistant knows instantly — no retraining.</li><li>Fewer wrong answers, because the assistant is told to say “I don’t know” when the documents don’t cover it.</li></ul>",
 "<h2>Where it helps</h2><p>Customer support, staff help desks, product advice and internal SOPs.</p>",
 "<p><a href=\"/services/ai-solutions\">Build a knowledge assistant with Softgenie</a>.</p>"])

post("website-security-checklist-india", "Website security checklist for Indian SMEs", "security",
 ["security", "dpdp", "backups", "ssl"],
 "A practical checklist to protect your website and customer data, including what India’s data protection law means for small businesses.", "shield", [
 "<p>Small business websites are attacked every day — usually by automated tools looking for old plugins and weak passwords. A short checklist prevents most problems.</p>",
 "<h2>The checklist</h2><ol><li><strong>HTTPS everywhere</strong> with an auto-renewing certificate.</li><li><strong>Updates:</strong> keep the CMS, plugins and server software current.</li><li><strong>Strong admin logins</strong> with two-step verification or passkeys.</li><li><strong>Backups</strong> taken automatically and tested by restoring one.</li><li><strong>Least access:</strong> staff accounts only see what their job needs.</li><li><strong>Form spam protection</strong> on every public form.</li><li><strong>Monitoring</strong> for downtime and unexpected file changes.</li></ol>",
 "<h2>Customer data and the law</h2><p>India’s <strong>Digital Personal Data Protection Act, 2023</strong> sets duties for businesses that collect personal data: collect only what you need, use it for the stated purpose, keep it safe, and let people ask for corrections or deletion. A clear privacy policy and secure storage are the starting point. For specific obligations, take advice from a legal professional.</p>",
 "<p>Our <a href=\"/services/maintenance-support\">maintenance plans</a> cover updates, backups and security checks.</p>"])

post("seo-for-ai-search-answers", "SEO in the age of AI answers: how to stay visible", "websites",
 ["seo", "ai search", "content"],
 "Search engines and AI assistants now answer questions directly. Here is how to write and structure pages so your business is the source they rely on.", "search", [
 "<p>More and more searches end with an AI-written answer at the top of the page. The good news: those answers are built from web pages, and clear, trustworthy pages are the ones that get used and cited.</p>",
 "<h2>What still matters most</h2><ul><li><strong>Answer real questions directly</strong> — in the first lines of a section, then explain.</li><li><strong>Show expertise:</strong> real examples, real prices, real process, written by people who do the work.</li><li><strong>Structure:</strong> clear headings, lists and FAQs that machines can parse.</li><li><strong>Speed and mobile quality:</strong> slow pages lose both visitors and rankings.</li></ul>",
 "<h2>Technical basics</h2><ul><li>Structured data (schema) for your business, services, FAQs and articles.</li><li>A clean sitemap and descriptive page titles.</li><li>An up-to-date Google Business Profile for local searches.</li></ul>",
 "<h2>Measure</h2><p>Use Search Console to see which questions bring visitors, then improve those pages first.</p>",
 "<p>Every Softgenie website ships with these foundations. <a href=\"/services/website-development\">See what is included</a>.</p>"])

post("low-code-vs-custom-software", "Low-code or custom software? How to decide", "business-growth",
 ["low-code", "custom software", "crm"],
 "Low-code tools are quick to start; custom software fits your process exactly. A simple way to decide which is right for your business.", "blocks", [
 "<p>Every growing business reaches a point where spreadsheets stop working. The two paths forward are <strong>low-code tools</strong> (configure ready-made building blocks) and <strong>custom software</strong> (built for your exact process).</p>",
 "<h2>Low-code is great when</h2><ul><li>Your process is common — simple CRM, forms, approvals.</li><li>You need something running this week.</li><li>A few users, modest data.</li></ul>",
 "<h2>Custom software wins when</h2><ul><li>Your process is your advantage and tools force you to change it.</li><li>Many users and roles need different access.</li><li>You need deep integrations — billing, inventory, WhatsApp, Zoho, Tally.</li><li>Monthly per-user fees are adding up.</li></ul>",
 "<h2>A middle path</h2><p>Start with a low-code prototype to learn what you really need, then build the core in custom software once the process is proven.</p>",
 "<p><a href=\"/services/custom-software\">Talk to us about custom software</a>.</p>"])

post("accessible-websites-reach-more-customers", "Accessible websites reach more customers", "design-ux",
 ["accessibility", "wcag", "ux"],
 "Accessibility means everyone can use your website — including people with low vision, older customers and anyone on a small phone in bright sun.", "eye", [
 "<p><strong>Web accessibility</strong> is about making sure everyone can use your site: people with low vision or colour blindness, older visitors, people using screen readers, and anyone holding a phone in bright sunlight.</p>",
 "<h2>Simple improvements with big impact</h2><ul><li><strong>Contrast:</strong> text clearly darker than its background.</li><li><strong>Readable sizes:</strong> body text around 16px or more on phones.</li><li><strong>Big tap targets:</strong> buttons at least about 44px tall.</li><li><strong>Alt text:</strong> describe meaningful images.</li><li><strong>Keyboard friendly:</strong> every menu and form works with the Tab key, with a visible focus outline.</li><li><strong>Labels on forms:</strong> not just placeholder text.</li></ul>",
 "<h2>Why it is good business</h2><p>Accessible sites are easier for everyone, convert better on phones and are better understood by search engines. The international guideline is <strong>WCAG</strong>; following its main points is a strong quality standard.</p>",
 "<p>We design every page with these checks built in. <a href=\"/services/digital-portfolios\">See our design work</a>.</p>"])

# ---------- cover art ----------
def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
W, H = 1200, 630
def cover(p):
    d, m, l = (hexrgb(c) for c in CAT[p["cat"]][3])
    rnd = random.Random(hashlib.md5(p["slug"].encode()).hexdigest())
    img = Image.new("RGB", (W, H))
    px = img.load()
    for y in range(H):
        for x in range(0, W):
            t = (x / W) * 0.65 + (y / H) * 0.35
            c = [int(d[i] + (m[i] - d[i]) * min(1, t * 1.6)) if t < .62 else int(m[i] + (l[i] - m[i]) * (t - .62) / .38) for i in range(3)]
            px[x, y] = tuple(c)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
    # dot pattern
    for y in range(10, H, 22):
        for x in range(10, W, 22):
            dr.ellipse((x - 1.6, y - 1.6, x + 1.6, y + 1.6), fill=(255, 255, 255, 46))
    # soft glows
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(glow)
    g.ellipse((780, -160, 1360, 420), fill=(249, 179, 24, 90)); g.ellipse((-200, 380, 360, 900), fill=(255, 255, 255, 50))
    glow = glow.filter(ImageFilter.GaussianBlur(70))
    img = Image.alpha_composite(img.convert("RGBA"), glow); img = Image.alpha_composite(img, ov)
    dr = ImageDraw.Draw(img)
    wt = (255, 255, 255, 235); ws = (255, 255, 255, 120); cx, cy = 820, 315
    mo = p["motif"]
    if mo == "nodes":
        pts = [(cx + 200 * math.cos(a), cy + 170 * math.sin(a)) for a in [i * 2 * math.pi / 6 + .3 for i in range(6)]]
        for a in pts: dr.line([a, (cx, cy)], fill=ws, width=5)
        for i in range(6): dr.line([pts[i], pts[(i + 1) % 6]], fill=(255, 255, 255, 70), width=3)
        for a in pts: dr.ellipse((a[0] - 26, a[1] - 26, a[0] + 26, a[1] + 26), fill=wt)
        dr.ellipse((cx - 62, cy - 62, cx + 62, cy + 62), fill=(255, 255, 255, 250)); dr.ellipse((cx - 34, cy - 34, cx + 34, cy + 34), fill=m + (255,))
    elif mo == "gauge":
        dr.arc((cx - 230, cy - 200, cx + 230, cy + 260), 180, 360, fill=ws, width=34)
        dr.arc((cx - 230, cy - 200, cx + 230, cy + 260), 180, 300, fill=wt, width=34)
        dr.line([(cx, cy + 30), (cx + 150, cy - 110)], fill=wt, width=14); dr.ellipse((cx - 30, cy, cx + 30, cy + 60), fill=wt)
    elif mo == "phone":
        dr.rounded_rectangle((cx - 120, cy - 230, cx + 120, cy + 230), 36, fill=(255, 255, 255, 235))
        for i in range(3):
            for j in range(3): dr.rounded_rectangle((cx - 90 + j * 64, cy - 170 + i * 74, cx - 40 + j * 64, cy - 120 + i * 74), 12, fill=[d, m, l][(i + j) % 3] + (255,))
        dr.rounded_rectangle((cx - 90, cy + 70, cx + 90, cy + 170), 16, fill=m + (255,))
    elif mo == "layers":
        for k in range(3):
            o = k * 70
            dr.polygon([(cx - 230, cy - 40 + o), (cx, cy - 150 + o), (cx + 230, cy - 40 + o), (cx, cy + 70 + o)], fill=(255, 255, 255, 235 - k * 60), outline=(255, 255, 255, 255))
    elif mo == "key":
        dr.ellipse((cx - 230, cy - 110, cx - 10, cy + 110), outline=wt, width=34)
        dr.rounded_rectangle((cx - 20, cy - 22, cx + 260, cy + 22), 10, fill=wt)
        dr.rectangle((cx + 170, cy + 10, cx + 200, cy + 90), fill=wt); dr.rectangle((cx + 220, cy + 10, cx + 250, cy + 70), fill=wt)
    elif mo == "card":
        dr.rounded_rectangle((cx - 250, cy - 150, cx + 210, cy + 130), 30, fill=(255, 255, 255, 120))
        dr.rounded_rectangle((cx - 210, cy - 110, cx + 250, cy + 170), 30, fill=(255, 255, 255, 240))
        dr.rectangle((cx - 210, cy - 50, cx + 250, cy - 10), fill=d + (255,)); dr.rounded_rectangle((cx - 170, cy + 40, cx - 60, cy + 110), 12, fill=(249, 179, 24, 255))
        for i in range(4): dr.rounded_rectangle((cx + 20 + i * 52, cy + 80, cx + 60 + i * 52, cy + 110), 8, fill=m + (255,))
    elif mo == "split":
        dr.rounded_rectangle((cx - 250, cy - 210, cx - 30, cy + 210), 34, fill=(255, 255, 255, 240))
        dr.rounded_rectangle((cx + 30, cy - 210, cx + 250, cy + 210), 34, outline=wt, width=12)
        dr.ellipse((cx - 175, cy - 70, cx - 105, cy), fill=m + (255,)); dr.polygon([(cx + 140, cy - 80), (cx + 205, cy + 30), (cx + 75, cy + 30)], fill=wt)
    elif mo == "cloud":
        for (x0, y0, r) in [(cx - 120, cy + 10, 110), (cx + 10, cy - 60, 150), (cx + 150, cy + 20, 100)]: dr.ellipse((x0 - r, y0 - r, x0 + r, y0 + r), fill=wt)
        dr.rounded_rectangle((cx - 230, cy + 10, cx + 250, cy + 120), 50, fill=wt)
        for i in range(5): dr.line([(cx - 180 + i * 90, cy + 150), (cx - 180 + i * 90, cy + 250)], fill=ws, width=6); dr.ellipse((cx - 196 + i * 90, cy + 240, cx - 164 + i * 90, cy + 272), fill=wt)
    elif mo == "doc":
        for k in range(3): dr.rounded_rectangle((cx - 170 + k * 40, cy - 220 + k * 30, cx + 150 + k * 40, cy + 200 + k * 30), 24, fill=(255, 255, 255, 110 + k * 65))
        for i in range(6): dr.rounded_rectangle((cx - 40, cy - 140 + i * 50, cx + 230 - (i % 3) * 50, cy - 116 + i * 50), 10, fill=m + (255,) if i != 2 else (249, 179, 24, 255))
    elif mo == "shield":
        dr.polygon([(cx, cy - 240), (cx + 210, cy - 160), (cx + 190, cy + 60), (cx, cy + 240), (cx - 190, cy + 60), (cx - 210, cy - 160)], fill=wt)
        dr.line([(cx - 90, cy), (cx - 20, cy + 75), (cx + 110, cy - 80)], fill=m + (255,), width=34, joint="curve")
    elif mo == "search":
        dr.ellipse((cx - 210, cy - 210, cx + 110, cy + 110), outline=wt, width=36); dr.line([(cx + 80, cy + 80), (cx + 230, cy + 230)], fill=wt, width=48)
        for i in range(3): dr.rounded_rectangle((cx - 140, cy - 110 + i * 60, cx + 40 - i * 40, cy - 86 + i * 60), 10, fill=(255, 255, 255, 200))
    elif mo == "blocks":
        cols = [d, m, l, (249, 179, 24)]
        for i in range(3):
            for j in range(3 - i): dr.rounded_rectangle((cx - 230 + j * 160 + i * 80, cy + 120 - i * 130, cx - 90 + j * 160 + i * 80, cy + 230 - i * 130), 22, fill=(255, 255, 255, 240) if (i + j) % 2 == 0 else cols[(i + j) % 4] + (255,), outline=(255, 255, 255, 255), width=4)
    elif mo == "eye":
        dr.ellipse((cx - 260, cy - 140, cx + 260, cy + 140), fill=wt); dr.ellipse((cx - 110, cy - 110, cx + 110, cy + 110), fill=m + (255,)); dr.ellipse((cx - 48, cy - 48, cx + 48, cy + 48), fill=d + (255,)); dr.ellipse((cx - 20, cy - 70, cx + 20, cy - 30), fill=wt)
    # left-side abstract UI lines (no text)
    for i in range(4):
        dr.rounded_rectangle((90, 210 + i * 56, 90 + [380, 300, 340, 220][i], 236 + i * 56), 13, fill=(255, 255, 255, 150 if i else 220))
    dr.rounded_rectangle((90, 470, 290, 520), 25, fill=(249, 179, 24, 255) if p["cat"] != "design-ux" else (255, 255, 255, 240))
    out = img.convert("RGB")
    out.save(IMG / f'{p["slug"]}.webp', "WEBP", quality=82, method=6)

for p in P: cover(p); print("cover", p["slug"])

# ---------- SQL ----------
def q(s): return "'" + s.replace("'", "''") + "'"
lines = ["-- 13 SEO articles (written for Softgenie, 29 Nov 2026). Safe to re-run: skips slugs that exist.",
         "insert into public.categories(slug,name,description,sort) values"]
lines.append(",\n".join(f" ({q(c[0])},{q(c[1])},{q(c[2])},{(i+1)*10})" for i, c in enumerate(CATS)))
lines.append("on conflict (slug) do update set name = excluded.name, description = excluded.description, sort = excluded.sort;\n")
for i, p in enumerate(P):
    days = 1 + i * 2
    lines.append(f"""insert into public.posts(slug,title,excerpt,body,cover_url,category_id,tags,author_name,status,featured,published_at,read_min,seo_title,seo_desc)
select {q(p['slug'])},{q(p['title'])},{q(p['excerpt'])},{q(p['body'])},{q('/assets/img/blog/' + p['slug'] + '.webp')},
 (select id from public.categories where slug = {q(p['cat'])}), array[{','.join(q(t) for t in p['tags'])}]::text[], 'Softgenie Team', 'published', {'true' if i == 0 else 'false'},
 now() - interval '{days} days', {p['read_min']}, {q(p['title'][:60])}, {q(p['excerpt'][:158])}
where not exists (select 1 from public.posts where slug = {q(p['slug'])});
""")
lines.append("update public.posts set featured = false where slug <> 'ai-agents-for-small-business' and featured;")
(ROOT / "supabase" / "seed-blog.sql").write_text("\n".join(lines), encoding="utf-8")
print("sql written,", len(P), "posts")
