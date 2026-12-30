// Fixed rate: the API gives prices in US dollars
const USD_TO_INR = 93.5;

export default function formatPrice(usd) {
  return (usd * USD_TO_INR).toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
  });
}
