function tally(list) {
  if (!Array.isArray(list)) {
    throw new Error("Input must be an array");
  }
  const result = {};
  for (const el of list) {
    result[el] = result[el] ? result[el] + 1 : 1;
  }
  return result;
}

module.exports = tally;
