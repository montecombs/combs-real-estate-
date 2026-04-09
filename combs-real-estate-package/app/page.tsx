'use client';

import { FormEvent, useState } from 'react';

export default function HomePage() {
  const featuredProperties = [
    {
      title: 'Country Property Near Perkins',
      type: 'Short-Term Rental / Investment',
      location: 'Perkins, Oklahoma',
      details: '3 bed • 2 bath • Sunroom • Sleeps 8 • 10 acres',
      description:
        'Rustic-modern property designed for guests, game weekends, and event traffic with proximity to OSU, Lazy E, and Oklahoma City.',
    },
    {
      title: 'Long-Term Rental Portfolio',
      type: 'Residential Leasing',
      location: 'Oklahoma',
      details: 'Carefully selected income-producing properties',
      description:
        'Professionally managed rental homes with a focus on dependable operations, tenant communication, and long-term value.',
    },
    {
      title: 'Acquisition Pipeline',
      type: 'Future Opportunities',
      location: 'Regional Markets',
      details: 'Research-driven property evaluation',
      description:
        'We evaluate properties for cash flow, market fit, and long-term growth potential before adding them to the portfolio.',
    },
  ];

  const services = [
    {
      title: 'Property Acquisition',
      text: 'We identify properties with strong income potential, local demand, and long-term upside using disciplined market research.',
      icon: '🏡',
    },
    {
      title: 'Rental Management',
      text: 'From guest-ready short-term rentals to stable long-term leases, we focus on clean systems, communication, and reliable oversight.',
      icon: '🔑',
    },
    {
      title: 'Market Research',
      text: 'We track local trends, property-level data, and opportunities that support practical, sustainable growth.',
      icon: '📈',
    },
    {
      title: 'Investor Mindset',
      text: 'Every decision is centered on usability, return potential, and building a strong portfolio over time.',
      icon: '💼',
    },
  ];

  const values = [
    'Integrity in every transaction',
    'Thoughtful property selection',
    'Guest and tenant experience',
    'Operational excellence',
    'Long-term portfolio growth',
    'Clear communication',
  ];

  const formspreeEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;
  const fallbackEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL || 'your@email.com';
  const [status, setStatus] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formspreeEndpoint && formspreeEndpoint.includes('formspree.io')) {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });

      if (response.ok) {
        setStatus('Thanks. Your inquiry has been sent.');
        form.reset();
        return;
      }

      setStatus('There was a problem sending your inquiry. Please try again.');
      return;
    }

    const name = encodeURIComponent(String(formData.get('name') || ''));
    const email = encodeURIComponent(String(formData.get('email') || ''));
    const interest = encodeURIComponent(String(formData.get('interest') || ''));
    const message = encodeURIComponent(String(formData.get('message') || ''));

    window.location.href = `mailto:${fallbackEmail}?subject=Website Inquiry - ${interest}&body=Name: ${name}%0AEmail: ${email}%0AInterest: ${interest}%0A%0AMessage:%0A${message}`;
    setStatus('Opening your email app to send the inquiry.');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-bold tracking-tight">Combs Real Estate &amp; Holding</div>
            <div className="text-sm text-slate-500">Rental Properties • Investments • Portfolio Growth</div>
          </div>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#about" className="transition hover:text-slate-600">About</a>
            <a href="#services" className="transition hover:text-slate-600">Services</a>
            <a href="#properties" className="transition hover:text-slate-600">Properties</a>
            <a href="#contact" className="transition hover:text-slate-600">Contact</a>
          </nav>
          <a href="#contact" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90">Inquire Now</a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_top_right,white,transparent_35%),radial-gradient(circle_at_bottom_left,white,transparent_25%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm text-white/90">Oklahoma Real Estate • Rental-Focused • Growth-Oriented</div>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white md:text-6xl">Building a stronger future through smart real estate investments.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">We acquire, manage, and grow real estate opportunities with a practical approach centered on quality properties, strong operations, and long-term value.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#properties" className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-0.5">View Properties</a>
              <a href="#about" className="rounded-2xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Learn More</a>
            </div>
          </div>

          <div className="grid gap-4 md:pt-8">
            <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-300">What We Focus On</div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  ['Rental Properties', 'Short-term and long-term income strategies'],
                  ['Property Research', 'Market-aware evaluation and selection'],
                  ['Guest Experience', 'Functional, attractive, well-managed spaces'],
                  ['Portfolio Growth', 'Disciplined expansion over time'],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-2xl bg-white/10 p-4">
                    <div className="font-semibold text-white">{title}</div>
                    <div className="mt-1 text-sm leading-6 text-slate-200">{text}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                ['3+', 'Properties'],
                ['2', 'Business Owners'],
                ['100%', 'Growth Mindset'],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white p-5 text-center shadow-lg">
                  <div className="text-2xl font-bold text-slate-900">{value}</div>
                  <div className="mt-1 text-sm text-slate-500">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">About Us</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">A family-run real estate business built on practical growth.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">Combs Real Estate &amp; Holding is focused on building a durable portfolio through well-chosen properties, hands-on management, and thoughtful long-term strategy. We believe real estate should combine sound investment principles with spaces people genuinely want to live in or stay in.</p>
            <p className="mt-4 text-lg leading-8 text-slate-600">Our approach emphasizes clear communication, disciplined decision-making, and continual improvement across acquisitions, leasing, guest readiness, and property presentation.</p>
          </div>
          <div className="rounded-[2rem] bg-white p-8 shadow-xl ring-1 ring-slate-200">
            <div className="text-xl font-semibold">What sets us apart</div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="rounded-2xl bg-slate-50 p-4 text-sm font-medium text-slate-700 ring-1 ring-slate-200">{value}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Services</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">What we do</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Our business is structured to support smart acquisitions, efficient property operations, and steady expansion.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div key={service.title} className="rounded-[2rem] bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-3xl">{service.icon}</div>
                <div className="mt-4 text-xl font-semibold">{service.title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Featured</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Properties and opportunities</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 ring-1 ring-slate-200">Portfolio highlights and active focus areas</div>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <div key={property.title} className="overflow-hidden rounded-[2rem] bg-white shadow-lg ring-1 ring-slate-200">
              <div className="h-52 bg-gradient-to-br from-slate-300 via-slate-200 to-slate-100" />
              <div className="p-6">
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">{property.type}</div>
                <div className="mt-2 text-2xl font-bold tracking-tight">{property.title}</div>
                <div className="mt-2 text-sm font-medium text-slate-600">{property.location}</div>
                <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700 ring-1 ring-slate-200">{property.details}</div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{property.description}</p>
                <button className="mt-6 rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">Request Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Why Choose Us</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">Built for dependable operations and long-term value.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">We are not chasing random deals. We are building a portfolio deliberately — one property, one process, and one improvement at a time.</p>
          </div>
          <div className="grid gap-4">
            {[
              'Research-based property decisions',
              'Strong attention to presentation and usability',
              'Focused on both cash flow and long-term appreciation',
              'Family-operated with direct oversight',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Let&apos;s talk about your next property need.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Whether you are interested in a rental, want to discuss a property opportunity, or need more information about our portfolio, reach out and we will connect with you.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Business</div>
                <div className="mt-2 text-lg font-semibold">Combs Real Estate &amp; Holding</div>
                <div className="mt-2 text-slate-600">Family-owned real estate investment and rental business</div>
              </div>
              <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Focus Area</div>
                <div className="mt-2 text-lg font-semibold">Oklahoma Properties</div>
                <div className="mt-2 text-slate-600">Short-term rentals, long-term rentals, and acquisition opportunities</div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-slate-200">
            <div className="text-xl font-semibold">Send an inquiry</div>
            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                <input name="name" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900" placeholder="Your name" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <input type="email" name="email" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900" placeholder="you@example.com" required />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Interest</label>
                <select name="interest" className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900">
                  <option>Rental Property</option>
                  <option>Investment Opportunity</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Message</label>
                <textarea name="message" rows={5} className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-slate-900" placeholder="Tell us what you're looking for" required />
              </div>
              <button type="submit" className="w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">Submit Inquiry</button>
              {status ? <p className="text-sm text-slate-600">{status}</p> : null}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-semibold">Combs Real Estate &amp; Holding</div>
            <div className="text-sm text-slate-500">Smart property decisions. Dependable management. Long-term growth.</div>
          </div>
          <div className="text-sm text-slate-500">© 2026 Combs Real Estate &amp; Holding. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
