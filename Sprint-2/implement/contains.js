function contains(object, name) {
  if (!object || typeof object !== "object" || Array.isArray(object))
    return false;
  if (Object.keys(object).includes(name)) return true;
  return false;
}

module.exports = contains;
