document.addEventListener('DOMContentLoaded', function () {
  var nodes = document.querySelectorAll('[data-include]');
  Array.prototype.forEach.call(nodes, function (el) {
    var file = el.getAttribute('data-include');
    fetch(file)
      .then(function (res) { return res.ok ? res.text() : ''; })
      .then(function (html) { if (html) el.outerHTML = html; })
      .catch(function () {});
  });
});