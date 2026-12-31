/** Converts "$1,234.56" or "-$5.00" to cents, so sums have no decimal rounding errors. */
function toCents(text) {
  const value = Number(text.replace(/[$,\s]/g, ''));
  if (text.trim() === '' || Number.isNaN(value)) {
    throw new Error(`Not a money value: "${text}"`);
  }
  return Math.round(value * 100);
}

/** Converts cents to the format ParaBank shows, such as "$12.34". */
function toDollars(cents) {
  return `${cents < 0 ? '-' : ''}$${(Math.abs(cents) / 100).toFixed(2)}`;
}

module.exports = { toCents, toDollars };
