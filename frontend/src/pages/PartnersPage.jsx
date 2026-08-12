import MarketingLayout from '../components/layout/MarketingLayout';
import Droplet from '../components/ui/Droplet';

const PRIMARY_AUDIENCE = [
  'Women and men aged 18–45',
  'Skincare enthusiasts',
  'People managing acne, hyperpigmentation, dry skin, oily skin, or sensitive skin',
];

const SECONDARY_AUDIENCE = ['Beauty retailers', 'Skincare brands', 'Dermatology clinics', 'Pharmacies'];

const GEO_PHASES = [
  { phase: 'Phase 1', place: 'Zambia' },
  { phase: 'Phase 2', place: 'Southern Africa' },
  { phase: 'Phase 3', place: 'Global English-speaking markets' },
];

const ADVANTAGES = [
  'Skin-type-based recommendations, not generic chatbot answers',
  'Allergy-aware guidance built into every recommendation',
  'Product layering intelligence — order and conflicts, not just a product list',
  'Region-specific product recommendations',
  'Educational-first approach, not just outputs',
  'Future AI image analysis capabilities',
];

const REVENUE_STREAMS = [
  {
    title: 'Freemium subscription',
    description:
      'Free tier: limited AI consultations and basic skincare guidance. Premium tier: unlimited consultations, advanced routine planning, personalized tracking, ingredient analysis, and product scanning.',
  },
  {
    title: 'Brand partnerships',
    description:
      'Partnerships with skincare brands, pharmacies, and beauty retailers — sponsored product recommendations, affiliate commissions, and marketplace integrations.',
  },
  {
    title: 'Professional referrals',
    description:
      'Future referral partnerships with dermatologists, skin clinics, and telehealth providers.',
  },
];

/*const COMPLETED = [
  'AI-powered skincare assistant',
  'User authentication system',
  'Personalized user profiles',
  'Chat history functionality',
  'Secure backend infrastructure',
  'Cloud database integration',
];*/

const IN_PROGRESS = [
  /*'OCR ingredient scanning',
  'Product image analysis',
  'Recommendation engine',
  'User analytics dashboard',*/
  'AI-powered skincare assistant',
  'User authentication system',
  'Personalized user profiles',
  'Chat history functionality',
  'Secure backend infrastructure',
  'Cloud database integration',
];

const OPPORTUNITIES = [
  {
    title: 'Strategic investors',
    description: 'Support product development, infrastructure scaling, marketing, and customer acquisition.',
  },
  {
    title: 'Technical collaborators',
    description: 'AI/ML, computer vision, dermatology and skincare science, and mobile development expertise.',
  },
  {
    title: 'Industry partners',
    description: 'Skincare brands, pharmacies, beauty retailers, and dermatology clinics.',
  },
];

function Checklist({ items }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-sage-700">
          <Droplet variant="solid" className="mt-1 h-3 w-2.5 shrink-0 text-rose-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PartnersPage() {
  return (
    <MarketingLayout backTo="/about">
      <div className="mt-16 text-center">
        <h1 className="font-display text-4xl leading-tight text-sage-900 sm:text-5xl">
          Partner with Derma AI
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-sage-600">
          We're building the AI skincare companion for emerging markets, and looking for the
          partners and investors who want to help build it.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">Market opportunity</h2>
        <p className="mt-2 text-sage-600">
          The global skincare market is valued in the hundreds of billions of dollars and
          continues to grow alongside rising demand for personalized solutions. At the same
          time, AI-powered consumer health apps are seeing rapid adoption. Derma AI sits at the
          intersection of artificial intelligence, digital health, beauty technology, and
          consumer wellness — a combination with real room to grow.
        </p>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl text-sage-900">Target market</h2>
          <p className="mt-2 text-sm font-medium text-sage-500">Primary audience</p>
          <Checklist items={PRIMARY_AUDIENCE} />
          <p className="mt-4 text-sm font-medium text-sage-500">Secondary audience</p>
          <Checklist items={SECONDARY_AUDIENCE} />
        </div>
        <div>
          <h2 className="font-display text-2xl text-sage-900">Geographic rollout</h2>
          <ol className="mt-3 space-y-3">
            {GEO_PHASES.map(({ phase, place }) => (
              <li
                key={phase}
                className="rounded-tl-2xl rounded-tr-lg rounded-bl-lg rounded-br-2xl border border-sage-100 bg-bone-100 px-4 py-3"
              >
                <span className="text-sm font-medium text-rose-500">{phase}</span>
                <p className="text-sage-800">{place}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">Competitive advantage</h2>
        <p className="mt-2 text-sage-600">
          Unlike generic AI chatbots, Derma AI focuses specifically on skincare guidance and
          personalization:
        </p>
        <Checklist items={ADVANTAGES} />
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">Revenue model</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {REVENUE_STREAMS.map((stream) => (
            <div
              key={stream.title}
              className="rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-6"
            >
              <h3 className="font-display text-lg text-sage-900">{stream.title}</h3>
              <p className="mt-2 text-sm text-sage-600">{stream.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-2">
        {/* <div>
          <h2 className="font-display text-2xl text-sage-900">Completed</h2>
          <Checklist items={COMPLETED} />
        </div> */}
        <div>
          <h2 className="font-display text-2xl text-sage-900">In development</h2>
          <Checklist items={IN_PROGRESS} />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl text-sage-900">Funding &amp; partnership opportunity</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {OPPORTUNITIES.map((opportunity) => (
            <div
              key={opportunity.title}
              className="rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-6"
            >
              <h3 className="font-display text-lg text-sage-900">{opportunity.title}</h3>
              <p className="mt-2 text-sm text-sage-600">{opportunity.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-tl-[2.5rem] rounded-tr-2xl rounded-bl-2xl rounded-br-[2.5rem] border border-sage-100 bg-bone-100 p-8 text-center">
        <h2 className="font-display text-2xl text-sage-900">Let's talk</h2>
        <p className="mx-auto mt-3 max-w-xl text-sage-600">
          Interested in investing in, collaborating with, or partnering with Derma AI?
        </p>
        <a
          //href="mailto:partners@derma-ai.app"
          href="mailto:hellenzulu004@gmail.com"
          className="mt-4 inline-flex items-center justify-center rounded-xl bg-sage-600 px-5 py-2.5 text-sm font-medium text-bone-100 hover:bg-sage-700"
        >
          Get in touch
        </a>
      </section>
    </MarketingLayout>
  );
}
