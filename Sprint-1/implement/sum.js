function sum(elements) {
  let count = 0;
  for (const el of elements) {
    if (typeof el === "number") {
      count += el;
    }
  }
  return count;
}

module.exports = sum;
