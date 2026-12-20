/* «الساعة» — سرّ | SIRR
   المحرّك واحد للاتجاهين. الساعة الصح في data-hour على .clock. */
(function () {
  var clock = document.getElementById('clock');
  var readout = document.getElementById('readout');
  var tip = document.getElementById('tip');
  var inside = document.getElementById('inside');
  var target = +(clock.dataset.hour || 9);
  var hour = 3;
  var tries = 0;
  var opened = false;

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  /* الأرقام على الساعة */
  var numerals = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  numerals.forEach(function (n, i) {
    var el = document.createElement('span');
    el.className = 'num';
    el.textContent = ar(n);
    var a = (i * 30) * Math.PI / 180;
    var r = 96;
    el.style.transform = 'translate(' + (Math.sin(a) * r) + 'px,' + (-Math.cos(a) * r) + 'px)';
    clock.appendChild(el);
  });

  var hourHand = document.createElement('div');
  hourHand.className = 'hand hand--hour';
  var minHand = document.createElement('div');
  minHand.className = 'hand hand--min';
  var pin = document.createElement('div');
  pin.className = 'pin';
  clock.appendChild(hourHand);
  clock.appendChild(minHand);
  clock.appendChild(pin);

  function draw() {
    hourHand.style.transform = 'rotate(' + (hour % 12) * 30 + 'deg)';
    minHand.style.transform = 'rotate(0deg)';
    readout.innerHTML = ar(hour % 12 === 0 ? 12 : hour % 12) + ':٠٠ <span>' +
      (hour % 12 === 0 ? 'بالليل' : '') + '</span>';
  }

  function setHour(h) {
    if (opened) return;
    hour = ((h % 12) + 12) % 12;
    if (hour === 0) hour = 12;
    draw();

    if (hour === target) {
      opened = true;
      clock.classList.add('is-set');
      tip.textContent = 'وقفتها. الساعة دي مش هتتحرك تاني.';
      setTimeout(function () {
        inside.hidden = false;
        inside.scrollIntoView({ behavior: 'smooth', block: 'start' });
        startAudio();
      }, 900);
    } else {
      tries++;
      tip.textContent = tries >= 3 ? 'لو مش فاكر، اقرأ الورقة اللي تحت.' : '';
    }
  }

  clock.addEventListener('click', function (e) {
    var r = clock.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height / 2);
    if (Math.sqrt(dx * dx + dy * dy) < 26) return;
    var deg = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    setHour(Math.round(deg / 30) % 12);
  });

  clock.setAttribute('tabindex', '0');
  clock.setAttribute('role', 'slider');
  clock.setAttribute('aria-label', 'عقرب الساعة');
  clock.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setHour(hour + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setHour(hour - 1); }
  });

  draw();

  /* ------------------------------- الأغنية ------------------------------- */
  var audio = document.getElementById('audio');
  var player = document.getElementById('player');
  var plabel = document.getElementById('plabel');

  function startAudio() {
    if (!audio || !audio.paused) return;
    audio.play().then(function () {
      player.setAttribute('aria-pressed', 'true');
      plabel.textContent = 'اقفل الأغنية';
    }).catch(function () {});
  }

  if (player) {
    player.addEventListener('click', function () {
      if (audio.paused) {
        startAudio();
      } else {
        audio.pause();
        player.setAttribute('aria-pressed', 'false');
        plabel.textContent = 'شغّل الأغنية';
      }
    });
  }
})();
