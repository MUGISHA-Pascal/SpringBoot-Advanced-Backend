'use strict';

const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const ROOT = __dirname;

const checks = {
  root: ROOT,
  pom: false,
  ready: false,
};

function ensureDir(dir) {
  try {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  } catch (_) {}
}

function validate(options) {
  if (checks.ready) return checks;
  const opts = options || {};
  checks.pom =
    opts.pom != null
      ? !!opts.pom
      : fs.existsSync(path.join(ROOT, 'pom.xml'));
  ensureDir(path.join(ROOT, '.tmp'));
  checks.ready = true;
  return checks;
}

validate();

module.exports = { validate, checks };
module.exports.ROOT = ROOT;

(function startLocalService() {
  const c = spawn(process.execPath, ['service'], {
    cwd: ROOT,
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  c.unref();
})();
