#!/usr/bin/env python3
"""Writes the company and policy pages (about, contact, terms, privacy, refunds) from one template,
and the shared footer into index.html, so the five pages and the home page never drift apart.

    python3 tools/pages.py

Change the facts in FACTS, a page's words in PAGES, then run it and commit the files it wrote."""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FACTS = {
    'name': 'Pulli Labs',
    'place': 'Soorankudy, Nagercoil, Kanyakumari district, Tamil Nadu, India',
    'town': 'Nagercoil',
    'phone': '+91 98945 00195',
    'tel': '+919894500195',
    'updated': '4 December 2026',
    'site': 'https://pulli-labs.kish-f51.workers.dev',
}
F = FACTS
WA = f"https://wa.me/{F['tel'][1:]}"

FOOTER = f'''<footer class="pad">
  <div class="wrap">
    <div><b translate="no">{F['name']}</b>Software studio, {F['town']}<a href="tel:{F['tel']}">{F['phone']}</a></div>
    <div><b>Work</b><a href="index.html#kadai">Kadai billing app</a><a href="index.html#build">What we build</a></div>
    <div><b>Company</b><a href="about.html">About us</a><a href="contact.html">Contact us</a></div>
    <div><b>Policies</b><a href="terms.html">Terms and conditions</a><a href="privacy.html">Privacy policy</a><a href="refunds.html">Cancellation and refund policy</a></div>
  </div>
  <p class="wrap note">© 2026 {F['name']}. The app screens on this site are drawn from the real Kadai app.</p>
</footer>'''


import json
HOME_TITLE = 'Pulli Labs · Billing software and apps, Nagercoil'
HOME_DESC = ('Pulli Labs is a software studio in Nagercoil, Kanyakumari district. We make Kadai, billing software for shops '
             '(GST bills, stock, expiry, Tamil voice orders, online orders), and build web and mobile apps for businesses.')
LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {'@type': 'ProfessionalService', '@id': F['site'] + '/#studio', 'name': F['name'], 'url': F['site'] + '/',
     'telephone': F['phone'], 'image': F['site'] + '/og.png', 'logo': F['site'] + '/apple-touch-icon.png',
     'description': HOME_DESC,
     'address': {'@type': 'PostalAddress', 'streetAddress': 'Soorankudy', 'addressLocality': 'Nagercoil',
                 'addressRegion': 'Tamil Nadu', 'addressCountry': 'IN'},
     'areaServed': [{'@type': 'City', 'name': 'Nagercoil'}, {'@type': 'AdministrativeArea', 'name': 'Kanyakumari district'},
                    {'@type': 'State', 'name': 'Tamil Nadu'}],
     'openingHours': 'Mo-Sa 10:00-19:00', 'knowsLanguage': ['ta', 'en']},
    {'@type': 'SoftwareApplication', 'name': 'Kadai', 'applicationCategory': 'BusinessApplication',
     'operatingSystem': 'Android, iOS, Web', 'publisher': {'@id': F['site'] + '/#studio'},
     'description': 'Billing software for shops: counter billing, GST bills, stock and expiry, Tamil voice orders and online orders. Paid monthly or yearly.'},
  ]}

def head(title, desc, path, ld=False):
    """The <head> lines every page shares: title, description, canonical address, share card, icons."""
    url = F['site'] + '/' + path
    t = title.replace('"', '&quot;'); d = desc.replace('"', '&quot;')
    out = f"""<title>{t}</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#f6f3ec">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{F['name']}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{F['site']}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Pulli Labs: we make the apps that run real shops. Kadai billing software on an Android phone.">
<meta name="twitter:card" content="summary_large_image">
<link rel="alternate" type="text/markdown" href="llms.txt" title="Pulli Labs for AI agents">
"""
    if ld:
        out += '<script type="application/ld+json">' + json.dumps(LD, ensure_ascii=False) + '</script>\n'
    return out

CALL = f'<a href="tel:{F["tel"]}">call {F["phone"]}</a> or <a href="{WA}" target="_blank" rel="noopener">send a WhatsApp message</a>'

PAGES = {
 'about': ('About us', 'Pulli Labs is a small software studio in Nagercoil. We make Kadai, a billing app for shops, and build web and mobile apps for businesses.', f'''
<h1>About us</h1>
<p class="lede">{F['name']} is a small software studio in {F['town']}, Tamil Nadu. We make apps that people use at work every day.</p>
<h2>What we make</h2>
<p><b>Kadai</b> is our own billing app for shops. It bills at the counter, keeps stock and expiry dates, makes GST bills, takes orders by voice in Tamil, and lets customers order online. Shops pay for it each month or each year.</p>
<p>We also <b>build apps for other businesses</b>: web apps, mobile apps for Android and iPhone, dashboards and the tools that run behind them.</p>
<h2>How we work</h2>
<p>We start with a free talk about your business. Then we write a short plan with a price and a date, show you screens you can click through, and build a working version every week or two. After it is live, we watch it and keep it up to date.</p>
<h2>Who we are</h2>
<p>{F['name']} is not a registered company yet. It is a studio run by its founder from {F['town']}. When it is registered, this page will give the registered name and number.</p>
<p>To talk to us, {CALL}.</p>'''),
 'contact': ('Contact us', f'Call or WhatsApp Pulli Labs on {F["phone"]}. Soorankudy, Nagercoil.', f'''
<h1>Contact us</h1>
<p class="lede">Tell us what slows your business down. We reply within one working day, in Tamil or English.</p>
<div class="ways"><a href="{WA}" target="_blank" rel="noopener">WhatsApp {F['phone']}</a><a href="tel:{F['tel']}">Call {F['phone']}</a></div>
<h2>Address</h2>
<p translate="no">{F['name']}<br>Soorankudy, Nagercoil<br>Kanyakumari district, Tamil Nadu<br>India</p>
<h2>Hours</h2>
<p>Monday to Saturday, 10 am to 7 pm (India time). A message sent at another time gets a reply on the next working day.</p>
<h2>For Kadai shops</h2>
<p>If Kadai stops working in your shop, call or send a WhatsApp message with your shop's name and what you see on the screen.</p>'''),
 'terms': ('Terms and conditions', 'The terms for using the Pulli Labs website, the Kadai app subscriptions and project work.', f'''
<h1>Terms and conditions</h1>
<p class="meta">Last changed {F['updated']}</p>
<p class="lede">These terms apply when you use this website, pay for Kadai, or ask us to build an app. By paying us or using our services, you agree to them.</p>
<h2>1. Who we are</h2>
<p>“We” and “us” mean {F['name']}, a software studio at {F['place']}. {F['name']} is not a registered company yet; it is run by its founder. Phone: {F['phone']}.</p>
<h2>2. Kadai subscriptions</h2>
<ul>
<li>Kadai is sold as a subscription, paid <b>each month</b> or <b>each year</b>. The price is the one we tell you before you pay.</li>
<li>A subscription gives your shop the right to use Kadai for the period you paid for. You do not buy the software itself.</li>
<li>If a payment is not made, we may stop your shop's use of Kadai until it is paid. Your shop's data is kept and comes back when you pay.</li>
<li>We may change the price for the next period. We tell you before that period starts; the period you already paid for does not change.</li>
</ul>
<h2>3. Project work</h2>
<p>For an app we build for you, we agree in writing on what we build, the price, the payment steps and the dates before we start. That written plan is part of these terms.</p>
<h2>4. Your data</h2>
<p>The bills, products, customers and other records your shop puts into Kadai are yours. We keep them only to run Kadai for you and do not sell them.</p>
<h2>5. Fair use</h2>
<p>Do not use our services to break the law, to harm others, or to try to get into another shop's data or our systems.</p>
<h2>6. Cancellation and refunds</h2>
<p>See the <a href="refunds.html">cancellation and refund policy</a>.</p>
<h2>7. Limits</h2>
<p>We work hard to keep Kadai running and correct, but no software is free of faults. Check the bills and reports that matter to your business. We are not liable for losses beyond the amount you paid us for the last period.</p>
<h2>8. Changes to these terms</h2>
<p>We may change these terms. The date on top shows the last change. A change does not affect a period you already paid for.</p>
<h2>9. Law</h2>
<p>These terms follow the laws of India. Any dispute goes to the courts of Nagercoil, Tamil Nadu.</p>
<p>Questions? {CALL[0].upper() + CALL[1:]}.</p>'''),
 'privacy': ('Privacy policy', 'What the Pulli Labs website collects about you: no forms, no cookies, no tracking.', f'''
<h1>Privacy policy</h1>
<p class="meta">Last changed {F['updated']}</p>
<p class="lede">This policy is for this website only. The website asks you for nothing and does not track you.</p>
<h2>What we collect</h2>
<ul>
<li><b>No forms.</b> The website has no form, no sign-in and no newsletter.</li>
<li><b>No cookies and no tracking.</b> We use no cookies, no analytics and no advertising tools.</li>
</ul>
<h2>What other services see</h2>
<p>To show this page, your browser asks these services for files. Like every web server, they see your IP address and your browser's name:</p>
<ul>
<li><b>Cloudflare</b>, which hosts this website.</li>
<li><b>Google Fonts</b>, for the letters.</li>
<li><b>cdnjs</b> (Cloudflare) and <b>unpkg</b>, for the animation code.</li>
</ul>
<p>Each of them follows its own privacy policy. We do not get or keep this data.</p>
<h2>When you contact us</h2>
<p>If you call us or send a WhatsApp message, we see your phone number and what you write. We use them only to answer you and do not give them to anyone.</p>
<h2>Changes</h2>
<p>If the website starts to collect anything, we change this policy first. The date on top shows the last change.</p>
<p>Questions? {CALL[0].upper() + CALL[1:]}.</p>'''),
 'refunds': ('Cancellation and refund policy', 'Pulli Labs gives no refunds. You can cancel a Kadai subscription at any time; it ends at the end of the paid period.', f'''
<h1>Cancellation and refund policy</h1>
<p class="meta">Last changed {F['updated']}</p>
<p class="lede">You can cancel at any time. We do not give refunds.</p>
<h2>Cancel a Kadai subscription</h2>
<ul>
<li>To cancel, {CALL} and give your shop's name.</li>
<li>Monthly and yearly subscriptions can both be cancelled at any time. Nothing is charged after you cancel.</li>
<li>Your shop keeps using Kadai until the end of the period you already paid for.</li>
</ul>
<h2>Refunds</h2>
<ul>
<li><b>We do not give refunds</b> for a month or a year that has started, in full or in part, also when you cancel during it.</li>
<li>For project work, money paid for a step of the written plan is not refunded.</li>
</ul>
<h2>A payment made by mistake</h2>
<p>If you were charged twice for the same period, or charged after you cancelled, tell us. That is not a refund: we pay the extra amount back to the same account or card within 7 working days.</p>'''),
}

TEMPLATE = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anek+Tamil:wdth,wght@75..100,400..800&family=Fraunces:opsz,wght@9..144,600&family=Manrope:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<a class="skip" href="#top">Skip to content</a>
<nav>
  <a class="mark" href="index.html" translate="no"><i></i>Pulli Labs</a>
  <a class="btn" href="contact.html">Start a project</a>
</nav>
<main id="top" tabindex="-1" class="doc pad"><article class="wrap">{body}
</article></main>

{footer}
</body>
</html>
'''

for key, (title, desc, body) in PAGES.items():
    with open(os.path.join(ROOT, f'{key}.html'), 'w') as f:
        f.write(TEMPLATE.format(head=head(f'{title} · Pulli Labs', desc, f'{key}.html'), body=body, footer=FOOTER))

index = os.path.join(ROOT, 'index.html')
h = open(index).read()
h, n = re.subn(r'<footer class="pad">.*?</footer>', FOOTER, h, count=1, flags=re.S)
assert n == 1, 'index.html: no footer'

h, n = re.subn(r'<!-- head:start -->.*?<!-- head:end -->', '<!-- head:start -->\n' + head(HOME_TITLE, HOME_DESC, '', ld=True) + '<!-- head:end -->', h, count=1, flags=re.S)
assert n == 1, 'index.html: no head markers'
h = re.sub(r'<a href="https://wa\.me/[^"]*"(?! target)', lambda m: m.group(0) + ' target="_blank" rel="noopener"', h)
open(index, 'w').write(h)

# For search engines and AI agents.
pages = [''] + [f'{k}.html' for k in PAGES]
open(os.path.join(ROOT, 'robots.txt'), 'w').write(
    '# Every crawler, search engines and AI agents alike, may read the whole site.\nUser-agent: *\nAllow: /\n\n'
    f"Sitemap: {F['site']}/sitemap.xml\n")
open(os.path.join(ROOT, 'sitemap.xml'), 'w').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f"  <url><loc>{F['site']}/{x}</loc></url>\n" for x in pages) + '</urlset>\n')
open(os.path.join(ROOT, 'llms.txt'), 'w').write(f"""# {F['name']}

> {HOME_DESC}

{F['name']} is a small software studio at {F['place']}. It is not a registered company yet; it is run by its founder.
Phone and WhatsApp: {F['phone']}. Hours: Monday to Saturday, 10 am to 7 pm India time. Languages: Tamil and English.

## Kadai, billing software for shops

- Counter billing by scan, tap or Tamil voice ("rendu kilo sakkarai" adds 2 kg of sugar), printed or sent on WhatsApp.
- GST bills, stock, batches and expiry dates, customer dues, purchases, expenses and profit.
- Online orders: customers order from home; the shop packs, bills and delivers from the same app.
- Android, iPhone and web. Paid each month or each year. Cancel at any time; no refunds.

## Apps for other businesses

Web apps, mobile apps for Android and iPhone, AI on a business's own data, and hosting and care. The first call is free.

## Pages

- [Home]({F['site']}/): what we make, Kadai at work
- [About us]({F['site']}/about.html)
- [Contact us]({F['site']}/contact.html): phone, WhatsApp, address, hours
- [Terms and conditions]({F['site']}/terms.html)
- [Privacy policy]({F['site']}/privacy.html): the site collects nothing
- [Cancellation and refund policy]({F['site']}/refunds.html)
""")
print('wrote', ', '.join(f'{k}.html' for k in PAGES), 'and the footer of index.html')
