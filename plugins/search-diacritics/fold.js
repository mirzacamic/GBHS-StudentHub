// Zamjena je uvijek 1 znak za 1 znak, da pozicije u tekstu ostanu tačne
// (po njima se u rezultatima označava pronađena riječ).
const MAP = {
  č: 'c', ć: 'c', š: 's', ž: 'z', đ: 'd',
  ä: 'a', ö: 'o', ü: 'u',
};

export function fold(text) {
  return text.toLowerCase().replace(/[čćšžđäöü]/g, (char) => MAP[char]);
}
