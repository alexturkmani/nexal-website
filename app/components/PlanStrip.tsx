import Link from 'next/link';
import { premiumPlans } from '../schema';
import { PlayButton } from './MarketingUi';
import './plan-strip.css';

const [monthly, yearly] = premiumPlans;
const yearlyPerMonth = (Number(yearly.price) / 12).toFixed(2);

const freeFeatures = ['Workout logging: sets, reps, weight and rest timer', 'Custom workouts and workout history', 'Manual calorie, protein, carb and fat logging', 'Water, weight, streaks and a fasting timer', 'No ads, no time limit'];
const premiumFeatures = ['AI workout plans of 6 or 8 weeks, gym or home', 'AI daily meal plans from your calorie and macro targets', 'Meal plans that avoid allergies you list', 'AI macro estimates and a barcode scanner', 'Everything in Free'];

/** Free vs Premium plan summary with prices from `premiumPlans`, shown on the home page and planner landing pages. */
export default function PlanStrip({ path, heading = true }: { path: string; heading?: boolean }) {
  return <section className="plan-strip shell" id="pricing" {...(heading ? { 'aria-labelledby': 'pricing-heading' } : { 'aria-label': 'Nexal plans and prices' })}>
    {heading && <div className="plan-strip-head"><span className="section-kicker">PLANS AND PRICING</span><h2 id="pricing-heading">Start free. Add AI planning when you want it.</h2><p>Nexal is free to download and free to use for logging. Premium adds the AI planning tools.</p></div>}
    <div className="plan-strip-grid">
      <article className="plan-card">
        <h3>Free</h3>
        <p className="plan-price"><strong>US$0</strong><span>forever</span></p>
        <ul>{freeFeatures.map(item => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className="plan-card plan-card-premium">
        <h3>Premium</h3>
        <p className="plan-price"><strong>{`US$${monthly.price}`}</strong><span>a month</span></p>
        <p className="plan-alt">{`or US$${yearly.price} a year (about US$${yearlyPerMonth} a month)`}</p>
        <p className="plan-trial">14-day free trial for eligible new subscribers</p>
        <ul>{premiumFeatures.map(item => <li key={item}>{item}</li>)}</ul>
      </article>
    </div>
    <div className="plan-strip-cta"><PlayButton path={path} placement="pricing" /><p>Google Play shows your local price before you subscribe. Cancel any time in Google Play.{path !== '/pricing' && <> <Link href="/pricing">See full pricing and trial details</Link>.</>}</p></div>
  </section>;
}
