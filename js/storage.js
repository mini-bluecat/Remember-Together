// storage.js — safe localStorage helpers for Remember Together.
// Everything goes through these two functions so the rest of the app
// never has to worry about localStorage being unavailable or full.
(function (global) {
  'use strict';

  function isAvailable() {
    try {
      var key = '__rt_test__';
      global.localStorage.setItem(key, '1');
      global.localStorage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  var ok = isAvailable();

  // Read a stored value. Returns `fallback` if nothing is stored,
  // localStorage is unavailable, or the data is corrupt.
  function get(key, fallback) {
    if (!ok) return fallback;
    try {
      var raw = global.localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  // Write a value. Returns true on success, false if it could not be saved.
  function set(key, value) {
    if (!ok) return false;
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  global.RTStorage = { available: ok, get: get, set: set };
})(window);
