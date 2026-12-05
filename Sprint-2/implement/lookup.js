function createLookup(pairs) {
  // implementation here
  const result = {};
  for (const pair of pairs) {
    result[pair[0]] = pair[1];
  }
  return result;
}

module.exports = createLookup;
