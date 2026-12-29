/**
 * DFS — Shared Dialog Accessibility Helper (Focus Trap, Escape & Focus Restore)
 */
(function (global) {
  'use strict';

  var stack = [];

  function getFocusable(container) {
    if (!container) return [];
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null && !el.closest('[hidden]');
    });
  }

  function onGlobalKeydown(e) {
    if (!stack.length) return;
    var top = stack[stack.length - 1];
    if (!top || !top.el) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (typeof top.onClose === 'function') {
        top.onClose();
      } else {
        closeDialog(top.el);
      }
      return;
    }
    if (e.key === 'Tab') {
      var list = getFocusable(top.el);
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !top.el.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !top.el.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  document.addEventListener('keydown', onGlobalKeydown);

  function openDialog(el, onClose) {
    if (!el) return;
    var prev = document.activeElement && typeof document.activeElement.focus === 'function'
      ? document.activeElement
      : null;
    for (var i = stack.length - 1; i >= 0; i--) {
      if (stack[i].el === el) stack.splice(i, 1);
    }
    stack.push({ el: el, opener: prev, onClose: onClose || null });
    window.requestAnimationFrame(function () {
      var list = getFocusable(el);
      if (list.length) {
        try { list[0].focus(); } catch (err) {}
      }
    });
  }

  function closeDialog(el) {
    if (!el) return;
    var opener = null;
    for (var i = stack.length - 1; i >= 0; i--) {
      if (stack[i].el === el) {
        opener = stack[i].opener;
        stack.splice(i, 1);
        break;
      }
    }
    if (opener && opener.isConnected && typeof opener.focus === 'function') {
      window.requestAnimationFrame(function () {
        try { opener.focus(); } catch (err) {}
      });
    }
  }

  global.DFS_A11Y = {
    openDialog: openDialog,
    closeDialog: closeDialog
  };
})(window);
