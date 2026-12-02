const isPathRelative = (p) => {
  return p === '.' || p.startsWith('./') || p.startsWith('../');
};

const normalizePathSeparators = (filename) => filename.replace(/\\/g, '/');

const getCurrentFileSegments = (filePath) => {
  const normalizedPath = filePath.replace(/[\\]+/g, "/")
  const projectPath = normalizedPath?.split('src')[1]
  const segments = projectPath?.split('/')

  return segments || [];
}

module.exports = {
    isPathRelative,
    normalizePathSeparators,
    getCurrentFileSegments,
};