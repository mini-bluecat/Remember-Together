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

  // Compress an image File to a small JPEG data URL so it can be saved in
  // localStorage without hitting the ~5MB limit. Calls callback(dataUrl) on
  // success, or callback(null) if the file is not an image or reading fails.
  function compressImage(file, maxDim, callback) {
    if (!file || !file.type || file.type.indexOf('image/') !== 0) {
      callback(null);
      return;
    }
    var reader = new global.FileReader();
    reader.onload = function (e) {
      var img = new global.Image();
      img.onload = function () {
        try {
          var scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = global.document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          callback(canvas.toDataURL('image/jpeg', 0.7));
        } catch (err) {
          callback(null);
        }
      };
      img.onerror = function () { callback(null); };
      img.src = e.target.result;
    };
    reader.onerror = function () { callback(null); };
    reader.readAsDataURL(file);
  }

  global.RTStorage = { available: ok, get: get, set: set, compressImage: compressImage };
})(window);
