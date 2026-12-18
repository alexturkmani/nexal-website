import Link from 'next/link';
import { BrandMark, PlayButton, SiteFooter } from '../components/MarketingUi';
import PlanStrip from '../components/PlanStrip';
import JsonLd from '../components/JsonLd';
import { seoPageMetadata } from '../site-config';
import { landingGraph, premiumPlans } from '../schema';
import { factsChecked } from '../product-facts';
import '../guides/guides.css';
import '../tools/tools.css';

const page = {
  path: '/pricing',
  title: 'Nexal Pricing: Free Tracking, Optional Premium',
  description: 'What Nexal costs: free workout and macro logging, Premium AI plans at US$12.99 a month or US$110 a year, and a 14-day free trial for eligible users.',
};
export const metadata = seoPageMetadata(page.path, page.title, page.description);

const [monthly, yearly] = premiumPlans;
const yearlySaving = Math.round((1 - Number(yearly.price) / (Number(monthly.price) * 12)) * 100);
const checked = new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${factsChecked}T00:00:00Z`));

const rows: [string, string, string][] = [
  ['Workout logging: sets, reps, weight', 'Yes', 'Yes'],
  ['Custom workouts, rest timer and workout history', 'Yes', 'Yes'],
  ['Manual calorie, protein, carb and fat logging', 'Yes', 'Yes'],
  ['Water, weight, streaks and fasting timer', 'Yes', 'Yes'],
  ['Ads', 'None', 'None'],
  ['AI workout plans (6 or 8 weeks, gym or home, 3 to 7 days)', 'No', 'Yes'],
  ['AI daily meal plans from your calorie and macro targets', 'No', 'Yes'],
  ['AI macro estimates', 'No', 'Yes'],
  ['Barcode scanner for packaged foods', 'No', 'Yes'],
];

const faqs = [
  { question: 'Is Nexal free?', answer: 'Yes. Nexal is free to download, and workout logging, custom workouts, workout history and manual calorie and macro logging are free with no ads and no time limit.' },
  { question: 'How much does Nexal Premium cost?', answer: `Premium is US$${monthly.price} a month or US$${yearly.price} a year, which is about ${yearlySaving}% less than paying monthly for twelve months. Google Play shows the price in your local currency before you subscribe.` },
  { question: 'How does the free trial work?', answer: 'Eligible new subscribers get a 14-day free trial of Premium. Google Play shows whether you are eligible and when the first payment is due. If you cancel in Google Play before the trial ends, you are not charged.' },
  { question: 'How do I cancel Nexal Premium?', answer: 'Open Google Play, go to Payments and subscriptions, then Subscriptions, choose Nexal and cancel. Premium stays active until the end of the period you have paid for, and free logging keeps working.' },
  { question: 'Is Nexal available on iPhone?', answer: 'No. Nexal is an Android app available through Google Play. There is no iPhone version at the moment.' },
];

export default function PricingPage() {
  return <main className="guides-page pricing-page">
    <JsonLd data={landingGraph(page.path, page.title, page.description, faqs)} />
    <nav className="nav shell" aria-label="Main navigation"><Link href="/" className="brand" aria-label="Nexal home"><BrandMark /></Link><div className="nav-links"><Link href="/">Home</Link><Link href="/ai-workout-planner">AI Workouts</Link><Link href="/ai-meal-planner">AI Meals</Link></div><PlayButton compact path={page.path} placement="nav" /></nav>
    <header className="guide-hero shell"><nav className="guide-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>pricing</span></nav><span className="section-kicker">PRICING</span><h1>Free tracking. Premium when you want AI plans.</h1><p>Log workouts, calories and macros free, with no ads and no time limit. Upgrade to Premium only if you want AI workout and meal plans, AI macro estimates and barcode scanning.</p></header>
    <PlanStrip path={page.path} heading={false} />
    <div className="shell tool-main">
      <article className="guide-article tool-article">
        <section id="compare-plans"><h2>Free vs Premium, feature by feature</h2>
          <figure className="guide-example"><figcaption>What each plan includes</figcaption><div className="guide-table-scroll" tabIndex={0} role="region" aria-label="Free vs Premium features"><table><thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Premium</th></tr></thead><tbody>{rows.map(([feature, free, premium]) => <tr key={feature}><th scope="row">{feature}</th><td>{free}</td><td>{premium}</td></tr>)}</tbody></table></div><p>{`Checked against the Nexal Android app on ${checked}.`}</p></figure>
        </section>
        <section id="billing"><h2>Trial, billing and cancelling</h2>
          <p>Subscriptions are sold and managed through Google Play. Google Play shows your local price, whether you qualify for the 14-day free trial and the date of the first payment before you confirm.</p>
          <p>You can cancel at any time in Google Play. Premium stays active until the end of the period you paid for. Your workout and food logs stay in your account, and free logging keeps working after Premium ends.</p>
        </section>
        <section id="not-included"><h2>What Nexal does not include</h2>
          <p>Nexal has no searchable food database, no smartwatch app and no custom gram targets; calorie and macro targets are calculated from your profile. If those matter most to you, compare it with <Link href="/compare/myfitnesspal-alternative">MyFitnessPal</Link> or <Link href="/compare/fitbod-alternative">Fitbod</Link> first.</p>
        </section>
        <section className="guide-faq"><h2>Frequently asked questions</h2>{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      </article>
    </div>
    <SiteFooter path={page.path} />
  </main>;
}
