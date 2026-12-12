function memoize(fn) {
  const cache = {};
  return function (n) {
    if (cache[n] !== undefined) {
      console.log("from cache");
      return cache[n];
    }
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

const slowSquare = (n) => {
  for (let i = 0; i < 1e8; i++) 
  return n * n;
};

const fastSquare = memoize(slowSquare);
console.time("first");  fastSquare(9);  console.timeEnd("first");
console.time("second"); fastSquare(9);  console.timeEnd("second");