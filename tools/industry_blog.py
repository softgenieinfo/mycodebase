"""10 industry articles ("why software matters for <industry>") + original covers.
Run: python tools/industry_blog.py  -> assets/img/blog/<slug>.webp and public/seed-industry.json (loaded through the admin, then deleted)
"""
import hashlib, json, math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img" / "blog"; IMG.mkdir(parents=True, exist_ok=True)

# same colour order as the Built-for strip chips (render.js CYCLE)
COL = {"blue": ("#0f38b8", "#1546d9", "#0ea5e9"), "violet": ("#5b21b6", "#7c3aed", "#a855f7"), "teal": ("#0b6f66", "#0d9488", "#22c3a6"),
       "magenta": ("#8f1b5c", "#c0267d", "#f0569f"), "coral": ("#b02f14", "#e8411f", "#f97316"), "emerald": ("#116232", "#15803d", "#3cc46e"),
       "amber": ("#9a5300", "#d97706", "#f9b318"), "indigo": ("#312a99", "#4338ca", "#7c6cf2")}

A = []
def art(industry, cat_slug, colour, motif, slug, title, excerpt, tags, body):
    words = len(" ".join(body).replace("<", " <").split())
    A.append(dict(industry=industry, cat=cat_slug, colour=colour, motif=motif, slug=slug, title=title, excerpt=excerpt, tags=tags,
                  body="".join(body), read_min=max(3, round(words / 200))))

def links(service, label):
    return f'<p><a href="/services/{service}">{label}</a> · <a href="/#contact">Book a free 20-minute call</a></p>'

art("Clinics & Doctors", "for-clinics-doctors", "blue", "clinic", "software-for-clinics-and-doctors",
 "Why clinics and doctors need the right software in 2026",
 "Online booking, WhatsApp reminders and digital records save a clinic hours every day and keep patients coming back. Here is what to put in place first.",
 ["clinics", "doctors", "healthcare", "appointments"], [
 "<p>Patients now search for a doctor on their phone, compare a few profiles and book with whoever makes it easiest. A clinic that still runs on phone calls and paper registers loses those patients before they ever walk in.</p>",
 "<h2>What software changes for a clinic</h2><ul><li><strong>Online appointment booking</strong> with real available slots, so the front desk is not on the phone all day.</li><li><strong>WhatsApp confirmations and reminders</strong> that reduce no-shows.</li><li><strong>Digital patient records</strong> — visit history, prescriptions and reports in one place, searchable in seconds.</li><li><strong>Billing and receipts</strong> generated automatically, with UPI payments.</li><li><strong>A professional website</strong> showing the doctor’s qualifications, timings, location and reviews.</li></ul>",
 "<h2>Where to start</h2><p>Begin with a fast website and online booking. Add WhatsApp reminders next, then digital records and billing. Each step pays for itself in staff time saved.</p>",
 "<h2>Privacy matters</h2><p>Health information is sensitive. Choose systems with secure logins, role-based access for staff, encrypted storage and regular backups, and publish a clear privacy policy.</p>",
 "<blockquote>The best clinic software is the one your receptionist enjoys using — simple, fast and on the phone they already carry.</blockquote>",
 links("custom-software", "See our custom software for clinics")])

art("D2C Brands", "for-d2c-brands", "violet", "cart", "software-for-d2c-brands",
 "Why D2C brands must own their online store and data",
 "Marketplaces bring traffic, but your own store brings margins, customer data and repeat orders. Here is the software stack a growing D2C brand needs.",
 ["d2c", "ecommerce", "online store", "upi"], [
 "<p>Direct-to-consumer brands grow fastest when they own the relationship with the customer. Marketplaces are useful for reach, but they keep the customer data and take a large share of every sale.</p>",
 "<h2>The essential D2C stack</h2><ul><li><strong>Your own fast online store</strong> with product pages that load instantly on mobile data.</li><li><strong>UPI, cards and COD</strong> through a trusted payment gateway.</li><li><strong>Order and inventory dashboard</strong> so stock never goes negative across channels.</li><li><strong>WhatsApp order updates</strong> — confirmation, dispatch and delivery.</li><li><strong>Customer data you own</strong>: who bought what, when, so you can bring them back.</li></ul>",
 "<h2>Repeat orders are the real profit</h2><p>Simple automations — a reorder reminder, a thank-you message, a birthday offer — bring customers back without paying for ads again.</p>",
 "<h2>Measure what matters</h2><p>Track conversion rate, average order value and repeat rate every month. Software that shows these numbers on one screen helps you decide where to spend.</p>",
 links("website-development", "Build your D2C store with Softgenie")])

art("Coaching Institutes", "for-coaching-institutes", "teal", "cap", "software-for-coaching-institutes",
 "Why coaching institutes need software for admissions, fees and classes",
 "From enquiry to admission to fee reminders, the right software removes registers and spreadsheets so teachers can focus on teaching.",
 ["coaching", "education", "lms", "fees"], [
 "<p>A growing coaching institute juggles enquiries, batches, attendance, fee instalments, test results and parent communication. Spreadsheets and registers break down quickly at that scale.</p>",
 "<h2>What good institute software does</h2><ul><li><strong>Enquiry tracking</strong> — every call, walk-in and website lead followed up on time.</li><li><strong>Admissions and batches</strong> with seat limits and timetables.</li><li><strong>Fee management</strong> with instalments, UPI links and automatic reminders.</li><li><strong>Attendance and test results</strong> shared with parents on WhatsApp.</li><li><strong>Online classes and study material</strong> in one student portal or app.</li></ul>",
 "<h2>Parents notice the difference</h2><p>Regular updates on attendance and marks build trust, and trust brings referrals — the cheapest admissions an institute can get.</p>",
 "<h2>Start simple</h2><p>A clean website with an enquiry form and a fee-reminder system already saves hours every week. Add the student portal once the basics run smoothly.</p>",
 links("custom-software", "Plan software for your institute")])

art("Travel Brands", "for-travel-brands", "magenta", "plane", "software-for-travel-brands",
 "Why travel brands need online booking and automation",
 "Travellers decide fast and book on their phones. A travel brand with instant booking, payments and WhatsApp updates wins the trip.",
 ["travel", "booking", "tours", "upi"], [
 "<p>Most trips are planned on a phone, often late at night. If a traveller cannot see dates, prices and availability right away — and book in a few taps — they move on to another brand.</p>",
 "<h2>The software a travel brand needs</h2><ul><li><strong>A fast, photo-rich website</strong> with clear itineraries and inclusions.</li><li><strong>Online booking</strong> with seat or room availability and departure dates.</li><li><strong>Secure part-payment</strong> through UPI and cards, with balance reminders.</li><li><strong>WhatsApp updates</strong> — booking confirmation, packing list, pickup details.</li><li><strong>A simple admin</strong> to publish new trips, change prices and see bookings.</li></ul>",
 "<h2>Automation keeps the team small</h2><p>Confirmations, reminders and feedback requests can all run on their own, so your team spends its time creating great trips instead of answering the same messages.</p>",
 "<h2>Reviews and photos sell the next trip</h2><p>Collect reviews and traveller photos after every trip and show them on the website. Real experiences convince new travellers better than any advert.</p>",
 links("website-development", "Build your travel booking website")])

art("Retail Shops", "for-retail-shops", "coral", "store", "software-for-retail-shops",
 "Why retail shops need billing, stock and online ordering software",
 "Billing, stock tracking and a simple online catalogue help a local shop compete with big chains — without changing how the shop works.",
 ["retail", "billing", "inventory", "pos"], [
 "<p>Local shops win on trust and service, but they lose time and money on manual billing, guesswork stock and missed online orders. The right software fixes all three.</p>",
 "<h2>What changes with good retail software</h2><ul><li><strong>Fast billing</strong> with barcodes, GST invoices and UPI on the counter.</li><li><strong>Live stock levels</strong> so you reorder before items run out.</li><li><strong>Reports</strong> showing best sellers, slow movers and daily profit.</li><li><strong>An online catalogue</strong> customers can browse and order from on WhatsApp.</li><li><strong>Customer list</strong> for festive offers and loyalty rewards.</li></ul>",
 "<h2>Stock is money</h2><p>Knowing exactly what is on the shelf stops over-ordering and dead stock. Even small shops free up cash once stock is tracked properly.</p>",
 "<h2>Online does not mean complicated</h2><p>A simple catalogue with WhatsApp ordering and home delivery brings neighbourhood orders without the cost of a big marketplace.</p>",
 links("custom-software", "Get billing and stock software for your shop")])

art("Logistics", "for-logistics", "emerald", "truck", "software-for-logistics-companies",
 "Why logistics companies need tracking and dispatch software",
 "Live tracking, digital proof of delivery and automatic customer updates cut calls, delays and disputes for logistics businesses.",
 ["logistics", "transport", "tracking", "dispatch"], [
 "<p>In logistics, every phone call asking “where is my shipment?” costs time. Every lost delivery slip can turn into a payment dispute. Software turns that chaos into a clear, trackable flow.</p>",
 "<h2>Core logistics software</h2><ul><li><strong>Booking and dispatch</strong> — assign vehicles and drivers in a few clicks.</li><li><strong>Live tracking</strong> shared with customers through a link.</li><li><strong>Driver app</strong> for pickup and delivery confirmation with photos and signatures.</li><li><strong>Digital proof of delivery</strong> and automatic invoices.</li><li><strong>Reports</strong> on trips, fuel, delays and vehicle use.</li></ul>",
 "<h2>Fewer calls, faster payments</h2><p>When customers can see status themselves and receive proof of delivery instantly, support calls drop and invoices get paid sooner.</p>",
 "<h2>Built around your routes</h2><p>Every transport business runs differently. Custom software can match your exact process instead of forcing you into a generic tool.</p>",
 links("custom-software", "Talk to us about logistics software")])

art("Consultants", "for-consultants", "amber", "briefcase", "software-for-consultants",
 "Why consultants need a professional website and client portal",
 "A sharp website, online booking and a simple client portal help consultants win trust, save admin time and look as professional as their advice.",
 ["consultants", "professional services", "portfolio", "booking"], [
 "<p>Clients choose a consultant they trust. Before the first call, most of them check the website and LinkedIn. A clear, professional online presence does a lot of the selling for you.</p>",
 "<h2>What a consultant’s software should include</h2><ul><li><strong>A professional website</strong> with services, case studies and a clear way to book.</li><li><strong>Online booking</strong> for discovery calls, synced with your calendar.</li><li><strong>Proposals and invoices</strong> generated from templates, payable online.</li><li><strong>A client portal</strong> to share documents, notes and progress securely.</li><li><strong>An AI assistant</strong> that answers common questions and books calls while you are busy.</li></ul>",
 "<h2>Less admin, more billable time</h2><p>Scheduling, follow-ups and invoicing eat hours every week. Automating them returns that time to client work.</p>",
 "<h2>Show your expertise</h2><p>Short articles and case studies on your website show how you think and help clients find you on Google.</p>",
 links("digital-portfolios", "Get a professional consultant website")])

art("Creators", "for-creators", "indigo", "camera", "software-for-creators",
 "Why creators need their own website, not just social media",
 "Social platforms can change overnight. Your own website, email list and booking page give creators a home they fully control.",
 ["creators", "personal brand", "portfolio", "website"], [
 "<p>Creators build audiences on platforms they do not own. An algorithm change or a locked account can cut off reach overnight. A personal website is the one place you fully control.</p>",
 "<h2>What a creator’s website should do</h2><ul><li><strong>Showcase your best work</strong> — videos, photos, writing — in one fast, beautiful page.</li><li><strong>Collaboration enquiries</strong> through a simple form brands can use.</li><li><strong>A media kit</strong> with your niche, audience and past collaborations.</li><li><strong>Email or WhatsApp list</strong> so you can reach fans directly.</li><li><strong>Sell directly</strong> — courses, presets, merchandise or paid sessions with UPI.</li></ul>",
 "<h2>Look professional to brands</h2><p>Brands prefer creators who make collaboration easy. A clean site with clear rates and a contact form often wins the deal.</p>",
 "<h2>Fast and mobile-first</h2><p>Your audience lives on phones. The site must load instantly and look great on a small screen.</p>",
 links("digital-portfolios", "Build your creator website")])

art("Startups", "for-startups", "blue", "rocket", "software-for-startups",
 "Why startups should build an MVP first, the smart way",
 "A focused minimum viable product tests your idea with real users quickly and cheaply. Here is how to plan an MVP that can grow.",
 ["startups", "mvp", "app development", "saas"], [
 "<p>Many startups spend months building features nobody asked for. A <strong>minimum viable product (MVP)</strong> flips that: build the smallest version that solves the core problem, put it in front of real users, and learn fast.</p>",
 "<h2>What a good MVP includes</h2><ul><li><strong>One core workflow</strong> done really well.</li><li><strong>Sign-up and login</strong> that just works.</li><li><strong>An admin panel</strong> so your team can support users from day one.</li><li><strong>Analytics</strong> to see what users actually do.</li><li><strong>Payments</strong> if you want to validate that people will pay.</li></ul>",
 "<h2>Build to grow</h2><p>Cutting scope is good; cutting quality is not. A clean architecture, a proper database and secure logins mean the MVP can grow into the real product instead of being thrown away.</p>",
 "<h2>Web app or mobile app?</h2><p>Many MVPs start as a fast web app or progressive web app, then move to native apps once usage proves the need. We help you choose honestly.</p>",
 links("app-development", "Plan your MVP with Softgenie")])

art("Agencies", "for-agencies", "violet", "megaphone", "software-for-agencies",
 "Why agencies need project, client and reporting software",
 "Agencies grow by delivering on time and showing results. Software for projects, client approvals and reporting keeps every account on track.",
 ["agencies", "marketing", "project management", "reporting"], [
 "<p>Agencies juggle many clients, deadlines and approvals at once. When everything lives in chats and spreadsheets, details slip and clients feel it.</p>",
 "<h2>Software that helps agencies scale</h2><ul><li><strong>Project and task tracking</strong> with owners and due dates for every deliverable.</li><li><strong>Client approval portal</strong> for designs, posts and copy — no more lost feedback.</li><li><strong>Automated reports</strong> that pull campaign results into a clean monthly summary.</li><li><strong>Lead and proposal tracking</strong> for new business.</li><li><strong>White-label websites and dashboards</strong> delivered to clients under your brand.</li></ul>",
 "<h2>Results clients can see</h2><p>Clients stay when they see clear results. A live dashboard or a tidy monthly report shows the value you deliver.</p>",
 "<h2>Partner instead of hiring</h2><p>Agencies often partner with a development team for websites, apps and automations. We work white-label with agencies who want to offer more without growing headcount.</p>",
 links("custom-software", "Partner with Softgenie")])

# ---------- covers ----------
def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
W, H = 1200, 630
def cover(a):
    d, m, l = (hexrgb(c) for c in ("#053a2a", "#0b6e4f", "#13a37a"))  # one brand colour
    img = Image.new("RGB", (W, H)); px = img.load()
    for y in range(H):
        for x in range(W):
            t = (x / W) * 0.65 + (y / H) * 0.35
            px[x, y] = tuple(int(d[i] + (m[i] - d[i]) * min(1, t * 1.6)) if t < .62 else int(m[i] + (l[i] - m[i]) * (t - .62) / .38) for i in range(3))
    img = img.convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); o = ImageDraw.Draw(ov)
    for y in range(10, H, 22):
        for x in range(10, W, 22): o.ellipse((x - 1.6, y - 1.6, x + 1.6, y + 1.6), fill=(255, 255, 255, 46))
    gl = Image.new("RGBA", (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(gl)
    g.ellipse((780, -160, 1360, 420), fill=(249, 179, 24, 95)); g.ellipse((-200, 380, 360, 900), fill=(255, 255, 255, 55))
    img = Image.alpha_composite(img, gl.filter(ImageFilter.GaussianBlur(70))); img = Image.alpha_composite(img, ov)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))   # draw on a transparent layer so soft shapes blend
    dr = ImageDraw.Draw(layer); wt = (255, 255, 255, 240); cx, cy = 820, 315; M = m + (255,)
    # soft disc behind the motif
    dr.ellipse((cx - 250, cy - 250, cx + 250, cy + 250), fill=(255, 255, 255, 40))
    mo = a["motif"]
    if mo == "clinic":
        dr.ellipse((cx - 160, cy - 150, cx, cy + 10), fill=wt); dr.ellipse((cx, cy - 150, cx + 160, cy + 10), fill=wt)
        dr.polygon([(cx - 160, cy - 60), (cx + 160, cy - 60), (cx, cy + 170)], fill=wt)
        dr.rectangle((cx - 22, cy - 110, cx + 22, cy + 30), fill=M); dr.rectangle((cx - 70, cy - 62, cx + 70, cy - 18), fill=M)
    elif mo == "cart":
        dr.line([(cx - 230, cy - 150), (cx - 170, cy - 150), (cx - 120, cy + 70), (cx + 170, cy + 70), (cx + 210, cy - 90), (cx - 150, cy - 90)], fill=wt, width=26, joint="curve")
        for x0 in (cx - 90, cx + 130): dr.ellipse((x0 - 34, cy + 110, x0 + 34, cy + 178), fill=wt)
        for i in range(3): dr.rounded_rectangle((cx - 100 + i * 90, cy - 60, cx - 30 + i * 90, cy + 40), 10, fill=(249, 179, 24, 255) if i == 1 else (255, 255, 255, 170))
    elif mo == "cap":
        dr.polygon([(cx - 250, cy - 40), (cx, cy - 160), (cx + 250, cy - 40), (cx, cy + 80)], fill=wt)
        dr.rounded_rectangle((cx - 140, cy + 10, cx + 140, cy + 150), 30, fill=(255, 255, 255, 200))
        dr.line([(cx + 200, cy - 20), (cx + 200, cy + 130)], fill=(249, 179, 24, 255), width=12); dr.ellipse((cx + 180, cy + 120, cx + 220, cy + 160), fill=(249, 179, 24, 255))
    elif mo == "plane":
        dr.polygon([(cx - 250, cy + 20), (cx + 230, cy - 160), (cx + 60, cy + 200), (cx - 10, cy + 60)], fill=wt)
        dr.polygon([(cx - 10, cy + 60), (cx + 230, cy - 160), (cx + 10, cy + 150)], fill=(255, 255, 255, 170))
        for i in range(4): dr.ellipse((cx - 250 + i * 45, cy + 130 + i * 18, cx - 236 + i * 45, cy + 144 + i * 18), fill=(255, 255, 255, 200))
    elif mo == "store":
        dr.polygon([(cx - 230, cy - 70), (cx - 190, cy - 170), (cx + 190, cy - 170), (cx + 230, cy - 70)], fill=wt)
        for i in range(5): dr.pieslice((cx - 230 + i * 92, cy - 110, cx - 138 + i * 92, cy - 20), 0, 180, fill=M if i % 2 else (249, 179, 24, 255))
        dr.rectangle((cx - 200, cy - 40, cx + 200, cy + 180), fill=wt); dr.rectangle((cx - 50, cy + 50, cx + 50, cy + 180), fill=M)
    elif mo == "truck":
        dr.rounded_rectangle((cx - 250, cy - 130, cx + 60, cy + 90), 18, fill=wt)
        dr.polygon([(cx + 60, cy - 60), (cx + 170, cy - 60), (cx + 240, cy + 10), (cx + 240, cy + 90), (cx + 60, cy + 90)], fill=(255, 255, 255, 215))
        for x0 in (cx - 150, cx + 150): dr.ellipse((x0 - 52, cy + 60, x0 + 52, cy + 164), fill=M, outline=wt, width=16)
        dr.rectangle((cx - 210, cy - 90, cx + 20, cy - 60), fill=(249, 179, 24, 255))
    elif mo == "briefcase":
        dr.rounded_rectangle((cx - 230, cy - 110, cx + 230, cy + 170), 34, fill=wt)
        dr.rounded_rectangle((cx - 90, cy - 190, cx + 90, cy - 100), 24, outline=wt, width=22)
        dr.rectangle((cx - 230, cy - 10, cx + 230, cy + 20), fill=M); dr.rounded_rectangle((cx - 40, cy - 30, cx + 40, cy + 40), 10, fill=(249, 179, 24, 255))
    elif mo == "camera":
        dr.rounded_rectangle((cx - 240, cy - 130, cx + 240, cy + 170), 40, fill=wt); dr.rounded_rectangle((cx - 90, cy - 190, cx + 90, cy - 110), 20, fill=wt)
        dr.ellipse((cx - 110, cy - 90, cx + 110, cy + 130), fill=M); dr.ellipse((cx - 60, cy - 40, cx + 60, cy + 80), fill=(255, 255, 255, 120)); dr.ellipse((cx + 150, cy - 100, cx + 190, cy - 60), fill=(249, 179, 24, 255))
    elif mo == "rocket":
        dr.polygon([(cx, cy - 240), (cx + 90, cy - 60), (cx + 90, cy + 120), (cx - 90, cy + 120), (cx - 90, cy - 60)], fill=wt)
        dr.polygon([(cx - 90, cy + 20), (cx - 180, cy + 140), (cx - 90, cy + 120)], fill=(255, 255, 255, 200)); dr.polygon([(cx + 90, cy + 20), (cx + 180, cy + 140), (cx + 90, cy + 120)], fill=(255, 255, 255, 200))
        dr.ellipse((cx - 44, cy - 80, cx + 44, cy + 8), fill=M); dr.polygon([(cx - 60, cy + 120), (cx + 60, cy + 120), (cx, cy + 240)], fill=(249, 179, 24, 255))
    elif mo == "megaphone":
        dr.polygon([(cx - 200, cy - 50), (cx + 140, cy - 200), (cx + 140, cy + 200), (cx - 200, cy + 60)], fill=wt)
        dr.rounded_rectangle((cx - 250, cy - 60, cx - 180, cy + 70), 16, fill=(255, 255, 255, 200)); dr.rectangle((cx - 170, cy + 60, cx - 110, cy + 190), fill=(255, 255, 255, 200))
        for r_ in (60, 110): dr.arc((cx + 160 - r_, cy - r_, cx + 160 + r_, cy + r_), -40, 40, fill=(249, 179, 24, 255), width=14)
    for i in range(4): dr.rounded_rectangle((90, 210 + i * 56, 90 + [380, 300, 340, 220][i], 236 + i * 56), 13, fill=(255, 255, 255, 150 if i else 220))
    dr.rounded_rectangle((90, 470, 290, 520), 25, fill=(249, 179, 24, 255))
    img = Image.alpha_composite(img, layer)
    img.convert("RGB").save(IMG / f'{a["slug"]}.webp', "WEBP", quality=82, method=6)

for a in A: cover(a); print("cover", a["slug"], a["read_min"], "min")
cats = [dict(slug=a["cat"], name=a["industry"], description=f'Software guides for {a["industry"].lower()}.', sort=100 + i * 10) for i, a in enumerate(A)]
posts = [dict(slug=a["slug"], title=a["title"], excerpt=a["excerpt"], body=a["body"], cover_url=f'/assets/img/blog/{a["slug"]}.webp', cat=a["cat"],
              tags=a["tags"], read_min=a["read_min"], industry=a["industry"]) for a in A]
(ROOT / "public").mkdir(exist_ok=True)
(ROOT / "public" / "seed-industry.json").write_text(json.dumps(dict(cats=cats, posts=posts), ensure_ascii=False), encoding="utf-8")
(ROOT / "supabase" / "seed-industry.json").write_text(json.dumps(dict(cats=cats, posts=posts), ensure_ascii=False, indent=1), encoding="utf-8")
print(len(posts), "industry articles ready")
