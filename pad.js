// Pure logic, shared by index.html and test.js.

// Firebase keys cannot contain . # $ [ ] / so keep letters, digits, _ and - only.
function padName(hash) {
  let name = hash.replace(/^#/, '');
  try { name = decodeURIComponent(name); } catch {}
  return name.toLowerCase().replace(/[^\p{L}\p{M}\p{N}_-]/gu, '-').slice(0, 64) || 'main';
}

// base is the server text this device last saw. If both sides changed since, keep both.
function merge(base, local, server) {
  if (local === server || local === base) return server;
  if (server === base) return local;
  return server + '\n\n--- also edited on this device ---\n' + local;
}

if (typeof module !== 'undefined') module.exports = { padName, merge };
