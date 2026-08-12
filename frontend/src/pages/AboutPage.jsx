import { Link } from 'react-router-dom';
import MarketingLayout from '../components/layout/MarketingLayout';
import Droplet from '../components/ui/Droplet';

const PROBLEMS = [
  'Confusing ingredient lists and marketing claims',
  'Not knowing what order to apply products, or whether they conflict',
  'Professional dermatology advice that’s expensive or hard to access',
  'Products that trigger allergies or irritation with no warning',
  'Conflicting advice from social media and forums',
  'No single routine that actually fits your skin',
];

const FEATURES = [
  {
    title: 'Personalized recommendations',
    description:
      'Tell Derma AI your skin type, concerns, allergies, and current routine. Every recommendation is built around that profile, not a generic routine.',
  },
  {
    title: 'Product layering guidance',
    description:
      'Enter the products you already use and get the correct order to apply them, plus a heads-up on any that conflict with each other.',
  },
  {
    title: 'Ingredient safety awareness',
    description:
      'We flag ingredients that commonly cause irritation or allergic reactions, and check how the products in your routine interact.',
  },
  {
    title: 'Educational support',
    description:
      'Beyond recommendations, get explanations — how to build a routine, what to watch for, and how to prevent problems before they start.',
  },
];

const ROADMAP = [
  'Product image recognition',
  'OCR ingredient scanning',
  'AI-powered skin analysis',
  'Local product availability',
  'Dermatologist referral network',
  'Community skincare insights',
];

export default function AboutPage() {
  return (
    <MarketingLayout>
      <div className="mt-16 text-center">
        <h1 className="font-display text-4xl leading-tight text-sage-900 sm:text-5xl">
          Skincare, finally personal.
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-sage-600">
          Most skincare advice is written for everyone, which means it's really written for no
          one. Derma AI is an assistant that gets to know your skin and stays in your corner —
          answering questions, tracking what changes, and adjusting as your skin does.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">Skincare shouldn't be trial and error.</h2>
        <p className="mt-2 text-sage-600">
          The skincare industry keeps growing, but most people are still left guessing —
          leaning on trial and error, influencers, and advice that was never meant for their skin:
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {PROBLEMS.map((problem) => (
            <li key={problem} className="flex gap-2 text-sage-700">
              <Droplet variant="solid" className="mt-1 h-3 w-2.5 shrink-0 text-rose-400" />
              <span>{problem}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">What Derma AI does</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-6"
            >
              <Droplet variant="solid" className="h-5 w-4 text-rose-400" />
              <h3 className="mt-3 font-display text-xl text-sage-900">{feature.title}</h3>
              <p className="mt-2 text-sage-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">What's coming next</h2>
        <p className="mt-2 text-sage-600">
          Derma AI is still early. These are on the roadmap, not available yet:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ROADMAP.map((item) => (
            <span
              key={item}
              className="rounded-full border border-sage-200 bg-sage-50 px-3.5 py-1.5 text-sm text-sage-700"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-8 text-center">
        <h2 className="font-display text-2xl text-sage-900">Our vision</h2>
        <p className="mx-auto mt-3 max-w-xl text-sage-600">
          We want personalized skincare guidance to be accessible, affordable, and intelligent
          for everyone — a companion that helps you make safer, more informed choices, alongside
          the professional dermatological care you may still need, not instead of it.
        </p>
      </section>

      <div className="mt-16 text-center">
        <p className="text-sage-600">
          We're building this with our first users, not just for them.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-sage-600 px-5 py-2.5 text-sm font-medium text-bone-100 hover:bg-sage-700"
        >
          Join the waitlist
        </Link>
        <p className="mt-6 text-sm text-sage-500">
          Building something with us?{' '}
          <Link to="/partners" className="font-medium text-rose-500 hover:text-rose-600">
            See partnership &amp; investment opportunities
          </Link>
        </p>
      </div>
    </MarketingLayout>
  );
}
