// Shared helper used by Ly's tests.
// Converts a price string (e.g. "$1,202.00") into a number (1202) for comparing and calculating.
// Returns NaN if the string contains no number.
export const toNumber = (text) => {
  const m = String(text).match(/[0-9][0-9,]*\.?[0-9]*/);
  return m ? parseFloat(m[0].replace(/,/g, "")) : NaN;
};