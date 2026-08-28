// storage.js — a tiny, safe localStorage wrapper.
// Falls back to in-memory storage when localStorage is unavailable or full,
// so the site never breaks.
(function (global) {
  'use strict';

  var memory = {};
  var available = false;
  try {
    global.localStorage.setItem('__rt_test__', '1');
    global.localStorage.removeItem('__rt_test__');
    available = true;
  } catch (e) {
    available = false;
  }

  function get(key, fallback) {
    if (!available) {
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback;
    }
    try {
      var raw = global.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    if (!available) {
      memory[key] = value;
      return;
    }
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      memory[key] = value;
    }
  }

  global.RTStorage = { get: get, set: set };
})(window);
