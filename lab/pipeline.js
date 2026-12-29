// The rules behind the node demo. No AI model and no network: word rules stand in for the model.
import { readRequest } from '../demo-logic.js';

export const SAMPLES = {
  complete: 'Hello,\nwe need 40 office chairs. Please deliver to Lyon by 12 March.\n\nBest regards,\nClaire Fontaine\nclaire@nordwind.example',
  partial: 'Hi, can you send us 12 standing desks? We are in a hurry.\n\nThanks,\nTom',
  unclear: 'Hello, my last order never arrived and nobody answers the phone.',
};

const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]*\w/g, PHONE = /\+?\d[\d ().-]{7,}\d/g;
export const clean = (text, mask) => {
  const tidy = text.replace(/[ \t]+/g, ' ').trim();
  return mask ? tidy.replace(EMAIL, '[email hidden]').replace(PHONE, '[phone hidden]') : tidy;
};

// `need` is the share of fields, in percent, that must be found before a record is saved without a person.
export function runPipeline(text, { mask = false, need = 80 } = {}) {
  const cleaned = clean(text, mask);
  const { fields, missing } = readRequest(cleaned);
  const total = Object.keys(fields).length, found = total - missing.length;
  const coverage = Math.round((found / total) * 100);
  return { cleaned, fields, missing, found, total, coverage, auto: coverage >= need };
}
