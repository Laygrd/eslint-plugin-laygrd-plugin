const isPathRelative = (p) => {
  return p === '.' || p.startsWith('./') || p.startsWith('../');
};

const normalizePathSeparators = (filename) => filename.replace(/\\/g, '/');

module.exports = {
    isPathRelative,
    normalizePathSeparators,
};