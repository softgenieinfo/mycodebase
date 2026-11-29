-- =====================================================================
-- Softgenie starting content (from the Gemini copy + pricing sheet).
-- Only inserts when a table is empty, so it never overwrites admin edits.
-- =====================================================================

insert into public.settings(key, value, is_public) values
 ('site_name',        '"Softgenie"', true),
 ('tagline',          '"Rise Beyond Code. Invent the Next."', true),
 ('hero_badge',       '"AI-ready websites, apps & automation"', true),
 ('hero_title',       '"Rise Beyond Code."', true),
 ('hero_highlight',   '"Invent the Next."', true),
 ('hero_text',        '"We build fast websites, scalable mobile apps, custom software, and practical AI solutions that turn your ideas into revenue-generating digital products."', true),
 ('hero_cta',         '"Start Your Project"', true),
 ('hero_cta2',        '"View Live Demos"', true),
 ('hero_facts',       '[{"value":"3–5 days","label":"Portfolio sites live"},{"value":"Weekly","label":"Live staging links"},{"value":"₹0","label":"Hidden costs"}]', true),
 ('cta_title',        '"Ready to build something that stands out?"', true),
 ('cta_text',         '"Whether you need a sleek portfolio in 5 days or a custom AI-powered app, let''s turn your vision into reality."', true),
 ('footer_bio',       '"Softgenie | Web, Apps, Custom Software & AI Solutions. Rise Beyond Code. Invent the Next."', true),
 ('price_note',       '"All prices are indicative starting rates, exclusive of GST where applicable, and can be adjusted to your scope."', true),
 ('seo_title',        '"Softgenie | Websites, Apps, Custom Software & AI Solutions"', true),
 ('seo_description',  '"Softgenie builds modern websites, mobile apps, portfolios, custom software & AI solutions for growing businesses in India. Rise beyond code at softgenie.in."', true),
 ('show_prices',      'true', true),
 ('show_demos',       'true', true),
 ('show_testimonials','true', true),
 ('show_blog',        'true', true),
 ('whatsapp_message', '"Hi Softgenie, I would like to discuss a project."', true),
 ('ga4_id',           '""', true),
 ('announcement',     '""', true),
 ('notify_email',     '""', false)
on conflict (key) do nothing;

-- contacts: none seeded on purpose. The admin adds the real phone, WhatsApp, email and address.

insert into public.services(slug,title,icon,summary,body,features,price_from,timeline,featured,sort,seo_desc)
select * from (values
 ('website-development','Website Development','web',
  'High-converting business websites and e-commerce stores engineered for speed, SEO, and seamless UPI/Razorpay checkouts.',
  '<p>Your website is your best salesperson. We design and build business websites that load fast on every phone, rank on Google and turn visitors into enquiries.</p><h2>What you get</h2><ul><li>5–7 custom-designed pages written around your customers</li><li>Lead capture forms connected to WhatsApp and email</li><li>Google Maps, Google Analytics and Search Console set up</li><li>Speed optimisation and on-page SEO</li><li>Razorpay / UPI checkout for stores and bookings</li></ul><h2>Who it is for</h2><p>Clinics, local businesses, agencies, travel brands and every business that wants more enquiries from the web.</p>',
  array['5–7 custom pages & lead forms','Google Maps & Analytics','Speed & SEO setup','UPI / Razorpay checkout'],'₹18,000','7–14 days',true,10,
  'Business websites and e-commerce stores built for speed, SEO and UPI/Razorpay checkout.'),
 ('app-development','App Development','app',
  'Smooth Android and iOS applications built with modern cross-platform tech to get your startup or business to market faster.',
  '<p>One codebase, two app stores. We build Android and iOS apps with Flutter or React Native so you launch faster and spend less.</p><h2>What you get</h2><ul><li>Cross-platform Android & iOS app</li><li>User sign-up and login</li><li>Admin panel to manage your data</li><li>Push notifications and payments</li><li>Play Store and App Store launch</li></ul><h2>Who it is for</h2><p>Startups, retail chains and booking platforms that need an MVP in weeks, not months.</p>',
  array['Flutter / React Native','User login & admin panel','Play Store & App Store launch'],'₹75,000','4–8 weeks',true,20,
  'Android and iOS apps built with Flutter / React Native, launched on both stores.'),
 ('custom-software','Custom Software','code',
  'Tailored CRMs, booking engines, and internal tools designed around how your team actually works.',
  '<p>Stop forcing your business into spreadsheets and off-the-shelf tools. We build software that fits the way your team already works.</p><h2>What you get</h2><ul><li>Custom CRM, billing or inventory system</li><li>Role-based access for every team member</li><li>Secure cloud database with backups</li><li>Integrations with Zoho, Tally, WhatsApp and payment gateways</li><li>Reports and dashboards</li></ul><h2>Who it is for</h2><p>SMEs, coaching institutes, clinics and logistics companies.</p>',
  array['CRM, billing & inventory','Role-based access','Cloud database & APIs'],'₹60,000','4–10 weeks',true,30,
  'Custom CRMs, billing, inventory and booking software built around your team.'),
 ('ai-solutions','AI Solutions & Applications','ai',
  'Smart WhatsApp chatbots, automated lead funnels, and custom AI workflows that save hours of manual work every day.',
  '<p>Put AI to work on the repetitive jobs: answering enquiries, qualifying leads, reading invoices and updating your CRM.</p><h2>What you get</h2><ul><li>AI chatbot for WhatsApp and your website</li><li>Automated lead qualification and follow-ups</li><li>Document and invoice AI workflows</li><li>CRM sync and instant alerts</li></ul><h2>Who it is for</h2><p>Sales teams, clinics, e-commerce brands and B2B operations.</p>',
  array['AI WhatsApp / web chatbot','Lead qualification','Document & invoice AI'],'₹20,000','1–3 weeks',true,40,
  'AI WhatsApp chatbots, lead automation and document AI workflows for Indian businesses.'),
 ('digital-portfolios','Digital Portfolios','user',
  'Standout personal websites for doctors, creators, and consultants who want to convert visitors into clients.',
  '<p>A professional personal website that tells your story and brings you clients — live in 3–5 days.</p><h2>What you get</h2><ul><li>1–3 page responsive site</li><li>Bio, services and showcase</li><li>WhatsApp and enquiry form</li><li>Basic SEO and mobile-first design</li></ul><h2>Who it is for</h2><p>Doctors, creators, consultants and freelancers.</p>',
  array['1–3 responsive pages','WhatsApp / enquiry form','Live in 3–5 days'],'₹7,999','3–5 days',false,50,
  'Professional portfolio websites for doctors, creators and consultants, live in 3–5 days.'),
 ('maintenance-support','Maintenance & Support','shield',
  'Hosting management, SSL, monthly backups, security checks and minor updates — so your site stays fast and safe.',
  '<p>Launch is the beginning. Our annual maintenance keeps your website secure, backed up and up to date.</p><h2>What you get</h2><ul><li>Hosting management and SSL</li><li>Monthly backups</li><li>Security checks</li><li>Minor text and image updates</li><li>AI & automation monitoring on retainer</li></ul>',
  array['Annual maintenance (AMC)','AI & automation retainers','Monthly reporting'],'₹6,000/yr','Yearly',false,60,
  'Website AMC: hosting, SSL, backups, security checks and updates.')
) v(slug,title,icon,summary,body,features,price_from,timeline,featured,sort,seo_desc)
where not exists (select 1 from public.services);

insert into public.packages(grp,name,audience,price,timeline,features,tagline,highlight,service_slug,sort)
select * from (values
 ('project','Digital Portfolio','Doctors, creators, consultants','₹7,999 – ₹14,999','3–5 days',array['1–3 page responsive site','Bio & showcase','WhatsApp / enquiry form','Basic SEO, mobile-first'],'Fastest launch',false,'digital-portfolios',10),
 ('project','Business Website','Clinics, local businesses, travel brands','₹18,000 – ₹35,000','7–14 days',array['5–7 custom pages','Lead capture forms','Google Maps & Analytics','Speed & SEO setup'],'Best for growth',true,'website-development',20),
 ('project','E-Commerce / Booking Store','D2C brands, retail, aggregators','₹35,000 – ₹75,000','2–4 weeks',array['Product / service catalogue','Razorpay / UPI checkout','Order & inventory dashboard','WhatsApp order alerts'],'Sell online',false,'website-development',30),
 ('project','Mobile App (MVP)','Startups, retail chains, booking platforms','₹75,000 – ₹2,00,000+','4–8 weeks',array['Android & iOS (Flutter / RN)','User login','Admin panel','Play Store & App Store launch'],'Go mobile',false,'app-development',40),
 ('project','Custom Software / SaaS','SMEs, coaching, clinics, logistics','₹60,000 – ₹2,50,000+','4–10 weeks',array['Custom CRM, billing, inventory','Role-based access','Cloud database','API integrations'],'Run your business',false,'custom-software',50),
 ('project','AI Solutions & Automation','Sales teams, clinics, e-commerce, B2B','₹20,000 – ₹60,000','1–3 weeks',array['AI WhatsApp / web chatbot','Automated lead qualification','Document / invoice AI workflow','CRM sync'],'Save hours daily',false,'ai-solutions',60),
 ('retainer','Website AMC','For every website we build','₹6,000 – ₹15,000','per year',array['Hosting management & SSL','Monthly backups','Security checks','Minor text / image updates'],'Peace of mind',false,'maintenance-support',70),
 ('retainer','AI & Automation Retainer','For AI & automation clients','₹5,000 – ₹15,000','per month · API usage at actuals',array['API monitoring','Prompt tuning','Workflow maintenance','Monthly reporting'],'Always improving',false,'ai-solutions',80),
 ('terms','Payment Terms','Simple, milestone based','50 · 30 · 20','percent, by milestone',array['50% advance to kick off','30% on staging / design approval','20% before final deployment','No hidden costs'],'Transparent',false,'',90)
) v(grp,name,audience,price,timeline,features,tagline,highlight,service_slug,sort)
where not exists (select 1 from public.packages);

insert into public.projects(title,category,summary,url,theme,sort)
select * from (values
 ('Grain Bazar','E-commerce · ERP','Online grocery store with UPI payments, godown stock, batches and Zoho sync.','https://grainbazar.com','s1',10),
 ('DriverHub','Job platform','Jobs portal for drivers with free posts, voice search and WhatsApp alerts.','https://driverhub.in','s2',20),
 ('Sanchari Trips','Travel · Booking','Micro-trip booking website for a travel brand, fast on every phone.','https://www.sancharitrips.com','s3',30),
 ('HR Portfolio','Digital portfolio','Professional portfolio and resume site for an HR professional.','https://narasimha-six.vercel.app','s4',40)
) v(title,category,summary,url,theme,sort)
where not exists (select 1 from public.projects);

insert into public.faqs(question,answer,sort)
select * from (values
 ('How long does a website take?','A digital portfolio goes live in 3–5 days, a business website in 7–14 days, and an online store in 2–4 weeks. Apps and custom software take 4–10 weeks depending on scope.',10),
 ('How do payments work?','50% advance to start, 30% when you approve the staging / design, and 20% before final deployment. Prices exclude GST where applicable.',20),
 ('Do you handle hosting and maintenance?','Yes. Our Website AMC (₹6,000 – ₹15,000 per year) covers hosting management, SSL, monthly backups, security checks and minor text or image updates.',30),
 ('Can you add UPI / Razorpay payments?','Yes. Our stores and booking sites take UPI, cards and net banking through Razorpay, with WhatsApp alerts for every order.',40),
 ('Will I see progress before launch?','Always. You get a live staging link every week, so you can check the work on your own phone before anything goes public.',50)
) v(question,answer,sort)
where not exists (select 1 from public.faqs);

insert into public.steps(label,title,body,badge,sort)
select * from (values
 ('Discover','Discovery Call','A quick 20-minute call to map your goals, timeline, and budget.','Day 1',10),
 ('Design','Wireframes','Interactive wireframes approved by you before a single line of code is written.','Week 1',20),
 ('Build & Test','Agile Build','Weekly previews with full mobile and speed optimisation.','Weekly previews',30),
 ('Launch & Scale','Go Live','Smooth deployment, handover training, and ongoing support as you grow.','Launch day +',40)
) v(label,title,body,badge,sort)
where not exists (select 1 from public.steps);

insert into public.reasons(icon,title,body,sort)
select * from (values
 ('target','Built for Business Outcomes','Every page, button, and workflow is designed to drive leads, bookings, and efficiency.',10),
 ('bolt','Rapid, Transparent Delivery','Weekly live staging links, clear milestones, and zero hidden costs.',20),
 ('ai','AI-First Approach','Every product we build is ready for modern automation, giving you an edge over slower competitors.',30)
) v(icon,title,body,sort)
where not exists (select 1 from public.reasons);

insert into public.industries(name,icon,sort)
select * from (values
 ('Clinics & Doctors','clinic',10),('D2C Brands','cart',20),('Coaching Institutes','cap',30),('Travel Brands','plane',40),
 ('Retail Shops','store',50),('Logistics','truck',60),('Consultants','briefcase',70),('Creators','camera',80),
 ('Startups','rocket',90),('Agencies','megaphone',100)
) v(name,icon,sort)
where not exists (select 1 from public.industries);

insert into public.pages(slug,title,body,seo_desc,in_footer,sort)
select * from (values
 ('privacy-policy','Privacy Policy',
  '<p>This policy explains what information Softgenie collects through this website and how it is used.</p><h2>What we collect</h2><ul><li>Details you send through our enquiry form: name, phone, email and your message.</li><li>Your email address if you subscribe to updates.</li><li>Anonymous visit statistics (pages viewed, device type, referring site). We do not use advertising cookies.</li></ul><h2>How we use it</h2><p>Only to reply to your enquiry, send updates you asked for, and improve this website. We never sell your details.</p><h2>Your choices</h2><p>Ask us anytime to see, correct or delete your information using the contact details on this site.</p>',
  'How Softgenie handles the information you share through this website.',true,10),
 ('terms','Terms of Service',
  '<p>By using this website you agree to these terms.</p><h2>Quotes and pricing</h2><p>Prices shown are indicative starting rates, exclusive of GST where applicable. Every project is confirmed by a written quote.</p><h2>Payments</h2><p>50% advance to start, 30% on staging / design approval, 20% before final deployment, unless agreed otherwise in writing.</p><h2>Content</h2><p>All content on this site belongs to Softgenie unless stated otherwise.</p>',
  'Terms for using the Softgenie website and our project pricing.',true,20)
) v(slug,title,body,seo_desc,in_footer,sort)
where not exists (select 1 from public.pages);

insert into public.categories(slug,name,description,sort)
select * from (values
 ('websites','Websites','Building websites that load fast and bring enquiries.',10),
 ('ai-automation','AI & Automation','Practical AI for small and growing businesses.',20),
 ('business-growth','Business Growth','Digital tips for Indian MSMEs.',30)
) v(slug,name,description,sort)
where not exists (select 1 from public.categories);

insert into public.posts(slug,title,excerpt,body,category_id,tags,status,featured,published_at,read_min,seo_desc)
select v.slug, v.title, v.excerpt, v.body, (select id from public.categories c where c.slug = v.cat), v.tags, 'published', v.featured, now() - (v.age || ' days')::interval, v.read_min, v.excerpt
from (values
 ('why-website-speed-matters','Why website speed decides how many enquiries you get',
  'Most visitors in India open your site on a phone with mobile data. Every extra second of loading costs you enquiries. Here is what makes a site fast.',
  '<p>Most people who find your business on Google open your website on a phone, often on mobile data. If the page takes too long to appear, they press back and open your competitor instead.</p><h2>What slows a website down</h2><ul><li><strong>Heavy images</strong> uploaded straight from a camera or phone.</li><li><strong>Too many plugins and scripts</strong> — chat widgets, sliders, trackers — each one adds waiting time.</li><li><strong>Fonts and libraries loaded from many different servers.</strong></li><li><strong>Cheap, overloaded hosting.</strong></li></ul><h2>What we do differently</h2><p>We compress every image to modern formats, load fonts from your own domain, avoid unnecessary libraries and keep the code lean. The result is a site that appears almost instantly, even on a slow connection.</p><h2>Check your own site</h2><p>Open <a href="https://pagespeed.web.dev" target="_blank" rel="noopener">PageSpeed Insights</a>, enter your website address and look at the mobile score. If it is below 70, you are losing visitors before they read a single word.</p><blockquote>A fast website is not a luxury. It is the first impression of your business.</blockquote>',
  'websites', array['speed','seo','mobile'], true, 2, 4),
 ('whatsapp-ai-chatbot-for-small-business','How a WhatsApp AI assistant can answer your customers 24/7',
  'Customers message at night, on Sundays and during busy hours. An AI assistant on WhatsApp replies instantly, books appointments and passes hot leads to your team.',
  '<p>Your customers already use WhatsApp every day. But when they message at 11 PM or during a busy clinic hour, nobody is free to reply — and the lead goes cold.</p><h2>What an AI assistant does</h2><ul><li>Replies instantly to common questions: prices, timings, location.</li><li>Asks a few questions to understand what the customer needs.</li><li>Books an appointment or a call into your calendar.</li><li>Sends the qualified lead to your team or CRM with all the details.</li></ul><h2>Where it works best</h2><p>Clinics, coaching institutes, real-estate agents, travel brands and online stores — any business that gets the same questions again and again.</p><h2>Is it expensive?</h2><p>A focused WhatsApp assistant usually costs far less than a full-time person, and it never takes a day off. We set up most assistants within 1–3 weeks.</p>',
  'ai-automation', array['whatsapp','ai','chatbot'], false, 5, 4),
 ('website-checklist-before-launch','The 10-point checklist before you launch a business website',
  'From mobile layout to Google Search Console — the ten things we check before any website goes live.',
  '<p>Launching a website is exciting. Launching one with broken forms or missing contact details is not. Here is the checklist we use before every launch.</p><h2>The checklist</h2><ol><li>Every page works on a small phone screen, with no sideways scrolling.</li><li>Phone number and WhatsApp buttons open correctly.</li><li>The enquiry form reaches the right person.</li><li>Every image is compressed.</li><li>Each page has its own title and description for Google.</li><li>Google Analytics and Search Console are connected.</li><li>The site has SSL (the padlock).</li><li>A privacy policy is published.</li><li>Your Google Business Profile links to the website.</li><li>A backup is taken.</li></ol><p>Want us to review your current website against this list? Send us a message — it is free.</p>',
  'business-growth', array['launch','checklist','seo'], false, 9, 3)
) v(slug,title,excerpt,body,cat,tags,featured,age,read_min)
where not exists (select 1 from public.posts);
