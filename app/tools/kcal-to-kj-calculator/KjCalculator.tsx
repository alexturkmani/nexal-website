'use client';

import { useState } from 'react';
import { KJ_PER_KCAL } from './energy';

const parse = (value: string) => {
  const number = Number(value.replace(/,/g, '').trim());
  return value.trim() !== '' && Number.isFinite(number) && number >= 0 ? number : null;
};
const format = (value: number, digits = 0) => value.toLocaleString('en-AU', { maximumFractionDigits: digits, minimumFractionDigits: 0 });

/** Two-way kJ and kcal converter plus a per-100 g portion scaler. Defaults match the server-rendered example. */
export default function KjCalculator() {
  const [kj, setKj] = useState('1000');
  const [kcal, setKcal] = useState(String(Math.round((1000 / KJ_PER_KCAL) * 10) / 10));
  const [per100, setPer100] = useState('1500');
  const [unit, setUnit] = useState<'kJ' | 'kcal'>('kJ');
  const [grams, setGrams] = useState('40');

  const onKj = (value: string) => { setKj(value); const n = parse(value); setKcal(n === null ? '' : String(Math.round((n / KJ_PER_KCAL) * 10) / 10)); };
  const onKcal = (value: string) => { setKcal(value); const n = parse(value); setKj(n === null ? '' : String(Math.round(n * KJ_PER_KCAL * 10) / 10)); };

  const density = parse(per100);
  const portion = parse(grams);
  const portionKj = density !== null && portion !== null ? (unit === 'kJ' ? density : density * KJ_PER_KCAL) * portion / 100 : null;

  return <div className="kj-calc">
    <section className="kj-card" aria-labelledby="kj-convert-title">
      <h2 id="kj-convert-title">Convert kJ and kcal</h2>
      <p className="kj-hint">Type in either box. 1 kcal = {KJ_PER_KCAL} kJ.</p>
      <div className="kj-pair">
        <label>Kilojoules (kJ)<input inputMode="decimal" value={kj} onChange={event => onKj(event.target.value)} aria-describedby="kj-convert-title" /></label>
        <span className="kj-equals" aria-hidden="true">=</span>
        <label>Calories (kcal)<input inputMode="decimal" value={kcal} onChange={event => onKcal(event.target.value)} aria-describedby="kj-convert-title" /></label>
      </div>
    </section>
    <section className="kj-card" aria-labelledby="kj-portion-title">
      <h2 id="kj-portion-title">Energy in your portion</h2>
      <p className="kj-hint">Use the label&apos;s per 100 g column and the amount you actually ate.</p>
      <div className="kj-portion">
        <label>Energy per 100 g<span className="kj-with-unit"><input inputMode="decimal" value={per100} onChange={event => setPer100(event.target.value)} /><select value={unit} onChange={event => setUnit(event.target.value as 'kJ' | 'kcal')} aria-label="Label energy unit"><option value="kJ">kJ</option><option value="kcal">kcal</option></select></span></label>
        <label>Portion eaten (g)<input inputMode="decimal" value={grams} onChange={event => setGrams(event.target.value)} /></label>
      </div>
      <p className="kj-result" aria-live="polite">{portionKj === null ? 'Enter both numbers to see your portion.' : <>Your portion: <strong>{format(portionKj / KJ_PER_KCAL)} kcal</strong> ({format(portionKj)} kJ)</>}</p>
    </section>
  </div>;
}
