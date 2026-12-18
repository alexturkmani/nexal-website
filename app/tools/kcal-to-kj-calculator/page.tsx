import Link from 'next/link';
import { BrandMark, PlayButton, SiteFooter } from '../../components/MarketingUi';
import { seoPageMetadata, siteUrl } from '../../site-config';
import { breadcrumbNode, faqEntities, graph, ids, organizationNode, webPageNode, websiteNode } from '../../schema';
import JsonLd from '../../components/JsonLd';
import KjCalculator from './KjCalculator';
import { commonKcal, commonKj, KJ_PER_KCAL, kcalToKj, kjToKcal } from './energy';
import '../../guides/guides.css';
import '../tools.css';

const page = {
  path: '/tools/kcal-to-kj-calculator',
  title: 'Kcal to kJ Calculator: Convert kJ to Calories',
  description: 'Free kcal to kJ calculator. Convert kilojoules to calories and back, scale a label’s per 100 g energy to your portion, plus a quick conversion table.',
};
export const metadata = seoPageMetadata(page.path, page.title, page.description);

const n = (value: number) => Math.round(value).toLocaleString('en-AU');

const faqs = [
  { question: 'How many kJ are in a calorie?', answer: `One food calorie (kcal) is ${KJ_PER_KCAL} kilojoules. Food labels and quick maths often round this to 4.2.` },
  { question: 'How do I convert kJ to calories?', answer: `Divide the kilojoules by ${KJ_PER_KCAL}. For example, 1,000 kJ ÷ ${KJ_PER_KCAL} = about ${n(kjToKcal(1000))} kcal. Dividing by 4.2 gives a close estimate in your head.` },
  { question: 'Is a food Calorie the same as a kcal?', answer: 'Yes. The Calorie on a food label is a kilocalorie (kcal), which is 1,000 small calories. Apps and labels that say calories almost always mean kcal.' },
  { question: 'What is 8,700 kJ in calories?', answer: `About ${n(kjToKcal(8700))} kcal. Australian and New Zealand labels base percentage daily intake on an average adult diet of 8,700 kJ; your own needs may be higher or lower.` },
  { question: 'Does Nexal track kilojoules?', answer: 'Nexal records energy in calories (kcal), so convert a kJ label value before you log it. Manual calorie, protein, carb and fat logging is free in the app.' },
];

const schema = graph(
  organizationNode(),
  websiteNode(),
  webPageNode(page.path, page.title, page.description, { '@type': 'FAQPage', mainEntity: faqEntities(faqs), about: { '@id': `${siteUrl}${page.path}#calculator` } }),
  { '@type': 'WebApplication', '@id': `${siteUrl}${page.path}#calculator`, name: 'Kcal to kJ calculator', url: `${siteUrl}${page.path}`, applicationCategory: 'HealthApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD' }, publisher: { '@id': ids.organization } },
  breadcrumbNode(page.path, [{ name: 'Home', path: '/' }, { name: 'Kcal to kJ calculator', path: page.path }]),
);

export default function KjCalculatorPage() {
  return <main className="guides-page tool-page">
    <JsonLd data={schema} />
    <nav className="nav shell" aria-label="Main navigation"><Link href="/" className="brand" aria-label="Nexal home"><BrandMark /></Link><div className="nav-links"><Link href="/guides">Guides</Link><Link href="/free-calorie-and-macro-tracker">Calorie Tracker</Link><Link href="/pricing">Pricing</Link></div><PlayButton compact path={page.path} placement="nav" /></nav>
    <header className="guide-hero shell"><nav className="guide-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>kcal to kJ calculator</span></nav><span className="section-kicker">FREE CALCULATOR</span><h1>Kcal to kJ calculator</h1><p>Convert kilojoules to calories and back, then work out the energy in the portion you actually ate. Works for Australian, New Zealand, UK and EU labels.</p></header>
    <div className="shell tool-main">
      <KjCalculator />
      <article className="guide-article tool-article">
        <section className="guide-answer" id="answer" aria-labelledby="answer-title"><span className="section-kicker">QUICK ANSWER</span><h2 id="answer-title">How do you convert kJ to kcal?</h2><p>{`1 kcal = ${KJ_PER_KCAL} kJ, and 1 kJ = ${(1 / KJ_PER_KCAL).toFixed(3)} kcal. To turn kilojoules into calories, divide by ${KJ_PER_KCAL} (or about 4.2 in your head). To turn calories into kilojoules, multiply by ${KJ_PER_KCAL}. Only the energy value changes: protein, carbohydrate and fat stay in grams.`}</p></section>
        <section id="tables"><h2>Kilojoule and calorie conversion tables</h2>
          <div className="tool-tables">
            <figure className="guide-example"><figcaption>Kilojoules to calories</figcaption><div className="guide-table-scroll" tabIndex={0} role="region" aria-label="Kilojoules to calories"><table><thead><tr><th scope="col">kJ</th><th scope="col">kcal</th></tr></thead><tbody>{commonKj.map(kj => <tr key={kj}><th scope="row">{n(kj)}</th><td>{n(kjToKcal(kj))}</td></tr>)}</tbody></table></div></figure>
            <figure className="guide-example"><figcaption>Calories to kilojoules</figcaption><div className="guide-table-scroll" tabIndex={0} role="region" aria-label="Calories to kilojoules"><table><thead><tr><th scope="col">kcal</th><th scope="col">kJ</th></tr></thead><tbody>{commonKcal.map(kcal => <tr key={kcal}><th scope="row">{n(kcal)}</th><td>{n(kcalToKj(kcal))}</td></tr>)}</tbody></table></div></figure>
          </div>
          <p>Values are rounded to the nearest whole number using {KJ_PER_KCAL} kJ per kcal.</p>
        </section>
        <section id="label-example"><h2>Worked example: a muesli bar label</h2>
          <p>{`Say the nutrition panel lists 1,500 kJ per 100 g and you ate one 40 g bar. First scale the portion: 1,500 × 40 ÷ 100 = 600 kJ. Then convert the unit: 600 ÷ ${KJ_PER_KCAL} = about ${n(kjToKcal(600))} kcal. That is the number to log.`}</p>
          <p>If the panel also has a per serving column, check that the serving size matches what you ate. Use either the per serving value or the per 100 g value, never both, or you will scale the portion twice.</p>
        </section>
        <section id="mistakes"><h2>Common conversion mistakes</h2><ul>
          <li>Multiplying instead of dividing. Kilojoule numbers are always bigger than the calorie figure for the same food.</li>
          <li>Converting grams of protein, carbs or fat. Those are weights, not energy, so they stay the same.</li>
          <li>Mixing columns: taking energy from per 100 g but the portion from per serving.</li>
          <li>Rounding early. Convert from the label figure, then round the final number once.</li>
        </ul><p>For more on reading labels from different countries, read <Link href="/guides/kcal-versus-kj-food-diary">kcal vs kJ: how many kilojoules are in a calorie</Link>.</p></section>
        <section className="tool-cta" id="log-it"><span className="section-kicker">LOG IT FREE</span><h2>Keep the converted number in a food diary</h2><p>Nexal is a free Android calorie and macro tracker. Log calories, protein, carbs and fat by hand with no ads and no time limit. <Link href="/free-calorie-and-macro-tracker">See the free tracker</Link> or <Link href="/pricing">compare Free and Premium</Link>.</p><PlayButton path={page.path} placement="tool_cta" /></section>
        <section className="guide-faq"><h2>Frequently asked questions</h2>{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
      </article>
    </div>
    <SiteFooter path={page.path} />
  </main>;
}
