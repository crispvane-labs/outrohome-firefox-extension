/**
 * OutroHome for YouTube™ (Firefox MV3) — Cross-Browser Storage Compatibility Tests
 * Maintainer: OutroHome Contributors
 * License: MIT
 */

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DEFAULTS_CODE = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'defaults.js'),
  'utf8'
);
const GUARD_CODE = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'guard-logic.js'),
  'utf8'
);
const POPUP_CODE = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'popup.js'),
  'utf8'
);
const CONTENT_CODE = fs.readFileSync(
  path.join(__dirname, '..', 'src', 'content.js'),
  'utf8'
);

function createPopupDomMock() {
  const elements = new Map();
  const makeEl = (id) => {
    const listeners = new Map();
    return {
      id,
      checked: false,
      disabled: false,
      value: '3',
      classList: {
        classes: new Set(),
        toggle(name, force) {
          if (force) {
            this.classes.add(name);
          } else {
            this.classes.delete(name);
          }
        }
      },
      addEventListener(type, fn) {
        if (!listeners.has(type)) {
          listeners.set(type, []);
        }
        listeners.get(type).push(fn);
      },
      dispatch(type) {
        for (const fn of listeners.get(type) || []) {
          fn();
        }
      }
    };
  };

  for (const id of [
    'outrohome-controls',
    'delaySeconds',
    'enabled',
    'pauseInPlaylist',
    'pauseWhenAutoplayOn',
    'pauseWhileTyping',
    'pauseWhenScrolledDown'
  ]) {
    elements.set(id, makeEl(id));
  }

  const docListeners = new Map();
  const document = {
    getElementById(id) {
      return elements.get(id) || null;
    },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) {
        docListeners.set(type, []);
      }
      docListeners.get(type).push(fn);
    },
    dispatch(type) {
      for (const fn of docListeners.get(type) || []) {
        fn();
      }
    }
  };

  return { document, elements };
}

test('popup.js uses Promise-based browser.storage.local when available (Firefox)', async () => {
  const { document, elements } = createPopupDomMock();
  let getCalls = 0;
  let setCalls = [];
  let changeListener = null;

  const sandbox = {
    document,
    browser: {
      storage: {
        local: {
          async get(key) {
            getCalls += 1;
            return {
              [key]: {
                enabled: true,
                delaySeconds: 5,
                pauseInPlaylist: false,
                pauseWhenAutoplayOn: true,
                pauseWhileTyping: true,
                pauseWhenScrolledDown: false
              }
            };
          },
          async set(payload) {
            setCalls.push(payload);
          }
        },
        onChanged: {
          addListener(fn) {
            changeListener = fn;
          }
        }
      }
    }
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  vm.runInNewContext(DEFAULTS_CODE, sandbox);
  vm.runInNewContext(POPUP_CODE, sandbox);

  document.dispatch('DOMContentLoaded');
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(getCalls, 1);
  assert.equal(elements.get('delaySeconds').value, '5');
  assert.equal(elements.get('pauseInPlaylist').checked, false);
  assert.equal(elements.get('pauseWhenAutoplayOn').checked, true);

  elements.get('delaySeconds').value = '10';
  elements.get('delaySeconds').dispatch('change');
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(setCalls.length, 1);
  assert.equal(setCalls[0].outrohomeSettings.delaySeconds, 10);

  changeListener(
    {
      outrohomeSettings: {
        newValue: {
          enabled: false,
          delaySeconds: 2,
          pauseInPlaylist: true,
          pauseWhenAutoplayOn: true,
          pauseWhileTyping: true,
          pauseWhenScrolledDown: true
        }
      }
    },
    'local'
  );
  assert.equal(elements.get('enabled').checked, false);
  assert.equal(elements.get('delaySeconds').disabled, true);
});

test('popup.js falls back cleanly to callback-based chrome.storage.local', () => {
  const { document, elements } = createPopupDomMock();
  let getCalls = 0;
  let setCalls = [];

  const sandbox = {
    document,
    chrome: {
      runtime: {},
      storage: {
        local: {
          get(key, cb) {
            getCalls += 1;
            cb({
              [key]: {
                enabled: true,
                delaySeconds: 2,
                pauseInPlaylist: true,
                pauseWhenAutoplayOn: false,
                pauseWhileTyping: true,
                pauseWhenScrolledDown: true
              }
            });
          },
          set(payload, cb) {
            setCalls.push(payload);
            if (cb) {
              cb();
            }
          }
        },
        onChanged: {
          addListener() {}
        }
      }
    }
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  vm.runInNewContext(DEFAULTS_CODE, sandbox);
  vm.runInNewContext(POPUP_CODE, sandbox);

  document.dispatch('DOMContentLoaded');
  assert.equal(getCalls, 1);
  assert.equal(elements.get('delaySeconds').value, '2');
  assert.equal(elements.get('pauseWhenAutoplayOn').checked, false);

  elements.get('enabled').checked = false;
  elements.get('enabled').dispatch('change');
  assert.equal(setCalls.length, 1);
  assert.equal(setCalls[0].outrohomeSettings.enabled, false);
});

test('content.js loads settings via Promise-based browser.storage.local without throwing', async () => {
  let getCalls = 0;
  let onChangedRegistered = false;

  const sandbox = {
    window: {
      location: {
        href: 'https://www.youtube.com/',
        pathname: '/',
        search: '',
        assign() {}
      },
      matchMedia() {
        return { matches: false };
      },
      scrollY: 0,
      innerHeight: 800,
      addEventListener() {}
    },
    document: {
      documentElement: {},
      body: null,
      readyState: 'complete',
      fullscreenElement: null,
      pictureInPictureElement: null,
      activeElement: null,
      querySelector() {
        return null;
      },
      querySelectorAll() {
        return [];
      },
      addEventListener() {}
    },
    MutationObserver: class {
      observe() {}
      disconnect() {}
    },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    browser: {
      storage: {
        local: {
          async get(key) {
            getCalls += 1;
            return { [key]: { enabled: true, delaySeconds: 3 } };
          }
        },
        onChanged: {
          addListener() {
            onChangedRegistered = true;
          }
        }
      }
    }
  };
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;

  vm.runInNewContext(DEFAULTS_CODE, sandbox);
  vm.runInNewContext(GUARD_CODE, sandbox);
  vm.runInNewContext(CONTENT_CODE, sandbox);
  await new Promise((resolve) => setImmediate(resolve));

  assert.equal(getCalls, 1);
  assert.equal(onChangedRegistered, true);
});
