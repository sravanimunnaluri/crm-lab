const CUSTOMERS = [
  "Anna Reed", "Anil Kumar", "Aisha Khan", "Ben Carter",
  "Priya Nair", "Omar Haddad", "Sara Ali", "Ravi Teja",
];

export function fakeSearch(query, {signal}={}) {
  const delay = Math.max(200, 1800 - query.length * 500);
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => {
      resolve(CUSTOMERS.filter((c) => c.toLowerCase().includes(query.toLowerCase())));
    }, delay);
    signal?.addEventListener("abort", () => {
      clearTimeout(id);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}