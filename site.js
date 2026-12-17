// Highlight the current page in the navigation bar.
(function () {
  var page = window.location.pathname.split('/').pop() || 'index.html';
  if (page === '') page = 'index.html';
  var links = document.querySelectorAll('#navlist a');
  for (var i = 0; i < links.length; i++) {
    var target = links[i].getAttribute('href').split('/').pop().split(/[?#]/)[0];
    if (target === page) links[i].className += ' current';
    if (target === 'specification.html') {
      links[i].innerHTML = '<span class="n-full">Specification</span><span class="n-short">Specs</span>';
    }
  }
})();

// Keep the copyright year current.
(function () {
  var y = document.getElementById('copyright-year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Open links to other sites in a new tab.
(function () {
  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.protocol !== 'http:' && a.protocol !== 'https:') continue;
    if (a.hostname === window.location.hostname) continue;
    if (/(^|\.)924gt\.com$/.test(a.hostname)) continue;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
})();

// kg / lbs toggle for tables marked with data-weight-toggle="<column index>".
(function () {
  var LBS_PER_KG = 2.20462;
  var tables = document.querySelectorAll('table[data-weight-toggle]');

  function fmt(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  for (var t = 0; t < tables.length; t++) {
    (function (table) {
      var col = parseInt(table.getAttribute('data-weight-toggle'), 10);
      var cells = [];
      var labels = table.querySelectorAll('[data-weight-label]');
      var rows = table.rows;

      for (var r = 0; r < rows.length; r++) {
        var cell = rows[r].cells[col];
        if (!cell || cell.classList.contains('helpHed')) continue;
        var m = cell.textContent.match(/\d[\d,]*/);
        if (!m) continue;
        var withUnit = /kg/i.test(cell.textContent);
        var nodes = cell.querySelector('strong') || cell;
        cells.push({ el: nodes, kg: parseFloat(m[0].replace(/,/g, '')), unit: withUnit });
      }

      var bar = document.createElement('div');
      bar.className = 'unit-toggle';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Weight units');
      var buttons = {};
      ['kg', 'lbs'].forEach(function (u) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = u;
        b.addEventListener('click', function () { setUnit(u); });
        buttons[u] = b;
        bar.appendChild(b);
      });
      var holder = document.createElement('div');
      holder.className = 'unit-holder';
      table.parentNode.insertBefore(holder, table);
      holder.appendChild(bar);
      holder.appendChild(table);

      function setUnit(u) {
        for (var i = 0; i < cells.length; i++) {
          var v = u === 'kg' ? cells[i].kg : cells[i].kg * LBS_PER_KG;
          cells[i].el.textContent = fmt(v) + (cells[i].unit ? (u === 'kg' ? 'kg' : 'lbs') : '');
        }
        for (var j = 0; j < labels.length; j++) {
          labels[j].textContent = labels[j].getAttribute(u === 'kg' ? 'data-kg-label' : 'data-lbs-label');
        }
        buttons.kg.className = u === 'kg' ? 'active' : '';
        buttons.lbs.className = u === 'lbs' ? 'active' : '';
        buttons.kg.setAttribute('aria-pressed', u === 'kg');
        buttons.lbs.setAttribute('aria-pressed', u === 'lbs');
      }
      setUnit('kg');
    })(tables[t]);
  }
})();
