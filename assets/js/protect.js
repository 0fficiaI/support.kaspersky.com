/**
 * Advanced Anti-Copy, Anti-Clone & Anti-Download Protection (Google Ads Safe)
 * - Disables Right-Click Context Menu
 * - Disables Keyboard Shortcuts (F12, Ctrl+U, Ctrl+S, Ctrl+P, Ctrl+Shift+I/J/C)
 * - Disables Text Selection & Image Dragging
 * - Prevents unauthorized third-party iframe cloning while allowing Google Ads previews
 */

(function () {
  'use strict';

  // 1. Inject Anti-Select & Anti-Drag CSS
  try {
    var style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = [
      '* {',
      '  -webkit-touch-callout: none !important;',
      '  -webkit-user-select: none !important;',
      '  -khtml-user-select: none !important;',
      '  -moz-user-select: none !important;',
      '  -ms-user-select: none !important;',
      '  user-select: none !important;',
      '}',
      'input, textarea, select {',
      '  -webkit-touch-callout: default !important;',
      '  -webkit-user-select: text !important;',
      '  -khtml-user-select: text !important;',
      '  -moz-user-select: text !important;',
      '  -ms-user-select: text !important;',
      '  user-select: text !important;',
      '}',
      'img {',
      '  -webkit-user-drag: none !important;',
      '  -khtml-user-drag: none !important;',
      '  -moz-user-drag: none !important;',
      '  -o-user-drag: none !important;',
      '  user-drag: none !important;',
      '  pointer-events: none !important;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  } catch (e) {}

  // 2. Anti-Framing / Anti-Cloning (Allowing Google Ads Previews)
  try {
    if (window.top !== window.self) {
      var ref = document.referrer || '';
      var isGoogle = /google\.(com|[a-z]{2})/i.test(ref) || /googleadservices/i.test(ref);
      if (!isGoogle) {
        window.top.location = window.self.location;
      }
    }
  } catch (e) {
    // Cross-origin restriction - safe fallback
  }

  // 3. Disable Right-Click Context Menu
  document.addEventListener('contextmenu', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag !== 'input' && tag !== 'textarea') {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

  // 4. Disable Dragging of Images / Elements
  document.addEventListener('dragstart', function (e) {
    e.preventDefault();
    return false;
  }, { capture: true });

  // 5. Disable Keyboard Shortcuts (Inspect, View Source, Save As, Print, Select All)
  document.addEventListener('keydown', function (e) {
    var key = e.key ? e.key.toLowerCase() : '';
    var code = e.keyCode || e.which;
    var isCtrlOrMeta = e.ctrlKey || e.metaKey;

    // F12 (DevTools)
    if (code === 123 || key === 'f12') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+Shift+I / Cmd+Opt+I (DevTools Inspector)
    // Ctrl+Shift+J / Cmd+Opt+J (Console)
    // Ctrl+Shift+C / Cmd+Opt+C (Inspect Element)
    if (isCtrlOrMeta && (e.shiftKey || e.altKey) && (key === 'i' || key === 'j' || key === 'c')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+U / Cmd+U (View Page Source)
    if (isCtrlOrMeta && key === 'u') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+S / Cmd+S (Save Page / Download HTML)
    if (isCtrlOrMeta && key === 's') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+P / Cmd+P (Print to PDF / Save as PDF)
    if (isCtrlOrMeta && key === 'p') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+C, Ctrl+A, Ctrl+X outside input/textarea
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (isCtrlOrMeta && (key === 'c' || key === 'a' || key === 'x')) {
      if (tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }
  }, { capture: true });

  // 6. Disable Copy & Cut outside input fields
  document.addEventListener('copy', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag !== 'input' && tag !== 'textarea') {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

  document.addEventListener('cut', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag !== 'input' && tag !== 'textarea') {
      e.preventDefault();
      return false;
    }
  }, { capture: true });

})();
