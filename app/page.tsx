'use client';

import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BedDouble,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock3,
  FileCheck2,
  Hammer,
  Home,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PiggyBank,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  WalletCards,
  X,
} from 'lucide-react';

const phone = '+254711843542';
const whatsapp = 'https://wa.me/254711843542?text=Hello%20Visionar%20Care%2C%20I%27d%20like%20to%20make%20an%20enquiry.';

const services = [
  { icon: Building2, title: 'Property management', text: 'Reliable, hands-on oversight that keeps your property performing and your tenants supported.' },
  { icon: Search, title: 'Tenant sourcing', text: 'We connect well-matched tenants with homes that fit their needs, budget and lifestyle.' },
  { icon: WalletCards, title: 'Rent collection', text: 'Simple, accountable rent administration with clear updates for property owners.' },
  { icon: Hammer, title: 'Maintenance & repairs', text: 'Prompt coordination of practical repairs, preventative care and trusted local artisans.' },
  { icon: ShieldCheck, title: 'Caretaking & security', text: 'A dependable local eye on your property, with security coordination when it matters.' },
  { icon: Home, title: 'Viewings & sales', text: 'Helpful viewings and straight-talking guidance when you are finding or selling a home.' },
];

const properties = [
  { title: 'Quiet 2-bedroom bungalow', location: 'Naro Moru', price: 'KES 25,000 / month', beds: 2, status: 'Available', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Modern family home', location: 'Nyeri', price: 'KES 42,000 / month', beds: 3, status: 'Viewing soon', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Green-view cottage', location: 'Nanyuki', price: 'KES 35,000 / month', beds: 2, status: 'Available', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Central 1-bedroom apartment', location: 'Karatina', price: 'KES 15,000 / month', beds: 1, status: 'Available', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85' },
];

const faqs = [
  { question: 'How do your property management fees work?', answer: 'We tailor our fee to the property and service level required. After a short conversation, we share a clear proposal with no hidden surprises.' },
  { question: 'Can I book a viewing before I decide?', answer: 'Yes. Send us a WhatsApp message with the property you like and your preferred day. We will confirm availability and guide you through the viewing.' },
  { question: 'Do you handle rent collection for owners?', answer: 'Yes. We can coordinate rent collection, tenant communication and regular owner updates as part of a management arrangement.' },
  { question: 'Which areas do you serve?', answer: 'Our home base is Naro Moru, with services and listings extending across Nyeri, Karatina and Nanyuki.' },
  { question: 'How do I list my property with Visionar Care?', answer: 'Call or WhatsApp us with the property location and a few details. We will arrange a conversation and recommend the right way to present it.' },
];

const testimonials = [
  { quote: 'Visionar Care brought calm and consistency to managing my rental. I always know what is happening.', name: 'Property owner', location: 'Naro Moru' },
  { quote: 'The viewing was organised, honest and easy. We found a home that genuinely suited our family.', name: 'Tenant', location: 'Nyeri County' },
  { quote: 'They understand the area and respond quickly. That local knowledge makes a real difference.', name: 'Landlord', location: 'Karatina' },
];

function Button({ children, secondary = false, href = whatsapp }: { children: React.ReactNode; secondary?: boolean; href?: string }) {
  return <a className={secondary ? 'button button-secondary' : 'button'} href={href}>{children}<ArrowRight size={16} /></a>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main>
      <header className="site-header">
        <div className="shell nav-wrap">
          <a className="wordmark" href="#top" aria-label="Visionar Care home">
            <img className="brand-logo-header" src="/brand/visionar-care-logo-header.png" alt="Visionar Care" />
          </a>
          <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#properties" onClick={() => setMenuOpen(false)}>Properties</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>Process</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="nav-cta" href={whatsapp}><MessageCircle size={16} /> WhatsApp us</a>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> Naro Moru, Nyeri County</div>
            <h1>Good homes.<br /><em>Well cared for.</em></h1>
            <p className="hero-lead">Thoughtful property management and rental support for owners and tenants who value peace of mind.</p>
            <div className="hero-actions"><Button>Start on WhatsApp</Button><Button secondary href={`tel:${phone}`}><Phone size={16} /> Call Visionar Care</Button></div>
            <div className="trust-note"><div className="avatar-stack"><span>JM</span><span>AK</span><span>+</span></div><span>Trusted locally by owners & tenants</span><span className="stars">★★★★★</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Warm, well-kept modern living room" /></div>
            <div className="hero-card card-top"><span className="mini-icon"><ShieldCheck size={17} /></span><span><b>Local & dependable</b><small>Right here when you need us</small></span></div>
            <div className="hero-card card-bottom"><span className="mini-icon gold"><Star size={17} fill="currentColor" /></span><span><b>4.9 / 5</b><small>Care that shows</small></span></div>
            <div className="image-stamp"><span>VC</span><small>Homes with<br />heart</small></div>
          </div>
        </div>
        <div className="shell stats-row"><div><strong>10+</strong><span>years of local care</span></div><div><strong>4</strong><span>towns covered</span></div><div><strong>100%</strong><span>personal attention</span></div></div>
      </section>

      <section className="section section-light" id="services"><div className="shell"><div className="section-intro"><div><div className="eyebrow"><span className="eyebrow-line" /> What we do</div><h2>More than a manager.<br /><em>A partner in your property.</em></h2></div><p>From the first viewing to the everyday details, we keep property simple, responsive and human.</p></div><div className="service-grid">{services.map(({ icon: Icon, title, text }, index) => <article className="service-card" key={title}><div className="service-number">0{index + 1}</div><div className="service-icon"><Icon size={21} strokeWidth={1.8} /></div><h3>{title}</h3><p>{text}</p><a href={whatsapp} aria-label={`Enquire about ${title}`}>Learn more <ArrowRight size={15} /></a></article>)}</div></div></section>

      <section className="section section-cream" id="properties"><div className="shell"><div className="section-intro"><div><div className="eyebrow"><span className="eyebrow-line" /> Available homes</div><h2>Find a place<br /><em>to feel at home.</em></h2></div><p>Explore a few of the homes we are currently helping people find in the region.</p></div><div className="property-grid">{properties.map((property) => <article className="property-card" key={property.title}><div className="property-image"><img src={property.image} alt={property.title} loading="lazy" /><span className={property.status === 'Available' ? 'status' : 'status status-muted'}>{property.status}</span><button aria-label={`Save ${property.title}`} className="save-button">♡</button></div><div className="property-body"><div className="property-location"><MapPin size={14} /> {property.location}</div><h3>{property.title}</h3><div className="property-meta"><strong>{property.price}</strong><span><BedDouble size={15} /> {property.beds} bed{property.beds > 1 ? 's' : ''}</span></div><a href={whatsapp} className="text-link">Enquire on WhatsApp <ArrowRight size={15} /></a></div></article>)}</div><div className="center-action"><Button secondary>View all homes</Button></div></div></section>

      <section className="section section-dark"><div className="shell why-grid"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Why Visionar Care</div><h2>Care is not<br /><em>an extra.</em><br />It is the work.</h2><p className="dark-lead">Property is personal. We bring a clear process, local knowledge and genuine care to every home and every conversation.</p><Button>Talk to our team</Button></div><div className="difference-grid">{[{ icon: MapPin, title: 'Local knowledge', text: 'We know Naro Moru and the communities around it.' }, { icon: Users, title: 'Human service', text: 'You will always speak to a real person who listens.' }, { icon: BarChart3, title: 'Clear updates', text: 'Straightforward communication, without the guesswork.' }, { icon: BadgeCheck, title: 'Trusted standards', text: 'Practical care that protects your property over time.' }].map(({ icon: Icon, title, text }) => <div className="difference" key={title}><Icon size={22} /><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>

      <section className="section section-light" id="process"><div className="shell"><div className="section-heading-centered"><div className="eyebrow"><span className="eyebrow-line" /> Simple from the start</div><h2>A clear path to<br /><em>your next chapter.</em></h2></div><div className="process-grid">{[{ icon: MessageCircle, number: '01', title: 'Enquire', text: 'Tell us what you need on WhatsApp or by phone.' }, { icon: CalendarCheck, number: '02', title: 'Viewing', text: 'We arrange a convenient time to see the property.' }, { icon: FileCheck2, number: '03', title: 'Agreement', text: 'We make the next steps and paperwork clear.' }, { icon: Sparkles, number: '04', title: 'Move in', text: 'Settle in with support that does not stop at the keys.' }].map(({ icon: Icon, number, title, text }, index) => <div className="process-step" key={title}><div className="step-top"><span>{number}</span><Icon size={21} /></div><h3>{title}</h3><p>{text}</p>{index < 3 && <div className="step-line" />}</div>)}</div></div></section>

      <section className="section section-cream testimonials-section"><div className="shell"><div className="section-heading-centered"><div className="eyebrow"><span className="eyebrow-line" /> A good word</div><h2>People make<br /><em>the place.</em></h2></div><div className="testimonial-grid">{testimonials.map((item) => <blockquote key={item.quote}><div className="quote-mark">“</div><div className="stars">★★★★★</div><p>{item.quote}</p><footer><span className="person-dot">{item.name.charAt(0)}</span><span><b>{item.name}</b><small>{item.location}</small></span></footer></blockquote>)}</div><div className="faq-wrap"><div><div className="eyebrow"><span className="eyebrow-line" /> Questions, answered</div><h2>Good to<br /><em>know.</em></h2><p>Still curious? We are happy to talk through anything on WhatsApp.</p><a className="text-link" href={whatsapp}>Ask us anything <ArrowRight size={15} /></a></div><div className="faq-list">{faqs.map((faq, index) => <div className={activeFaq === index ? 'faq-item active' : 'faq-item'} key={faq.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{faq.question}</span><ChevronDown size={18} /></button>{activeFaq === index && <p>{faq.answer}</p>}</div>)}</div></div></div></section>

      <section className="contact-section" id="contact"><div className="shell contact-grid"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Come say hello</div><h2>Let us find<br /><em>your next move.</em></h2><p className="dark-lead">Whether you are looking for a home or looking after one, we are ready when you are.</p><div className="contact-details"><a href={`tel:${phone}`}><span><Phone size={18} /></span><div><small>Call or WhatsApp</small><b>+254 711 843 542</b></div></a><div><span><MapPin size={18} /></span><div><small>Find us</small><b>Opposite Chieni Supermarket,<br />Naro Moru, Nyeri County</b></div></div><div><span><Clock3 size={18} /></span><div><small>We are available</small><b>Monday – Saturday, 8am – 6pm</b></div></div></div></div><div className="contact-map"><div className="map-grid" /><div className="map-pin"><MapPin size={24} fill="currentColor" /></div><div className="map-label"><b>Naro Moru</b><span>Visionar Care</span></div><a href="https://maps.google.com/?q=Naro+Moru,+Kenya" target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={15} /></a></div></div></section>

      <footer className="footer"><div className="shell footer-top"><a className="wordmark wordmark-light" href="#top"><img className="brand-logo-footer" src="/brand/visionar-care-logo-footer.png" alt="Visionar Care" /></a><p>Property management, with a little more care.</p><nav><a href="#services">Services</a><a href="#properties">Properties</a><a href="#process">Process</a><a href="#contact">Contact</a></nav></div><div className="shell footer-bottom"><span>© 2025 Visionar Care. All rights reserved.</span><span>Naro Moru · Nyeri County · Kenya</span><span>Made for good homes.</span></div></footer>
      <a className="floating-whatsapp" href={whatsapp} aria-label="Chat with Visionar Care on WhatsApp"><MessageCircle size={22} /><span>Chat with us</span></a>
    </main>
  );
}
