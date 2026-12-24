// Mobile menu, footer year, and the publication search box.
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var search = document.getElementById('pub-search');
  if (search) {
    var items = Array.prototype.slice.call(document.querySelectorAll('.pub'));
    var headings = Array.prototype.slice.call(document.querySelectorAll('.pub-year'));
    var count = document.getElementById('pub-count');
    var empty = document.getElementById('pub-empty');
    var update = function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !hit;
        if (hit) shown++;
      });
      headings.forEach(function (h) {
        var list = h.nextElementSibling;
        var any = list && list.querySelector('.pub:not([hidden])');
        h.parentNode.hidden = !any;
      });
      if (empty) empty.hidden = shown > 0;
      if (count) count.textContent = shown + ' of ' + items.length + ' papers';
    };
    search.addEventListener('input', update);
    update();
  }
})();

