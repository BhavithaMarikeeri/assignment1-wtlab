$(function () {
  /* theme (saved in the browser) */
  try { var t = localStorage.getItem('theme'); if (t) $('html').attr('data-theme', t); } catch (e) {}
  $('#theme').on('click', function () {
    var next = $('html').attr('data-theme') === 'dark' ? 'light' : 'dark';
    $('html').attr('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* mobile menu */
  $('#burger').on('click', function () {
    var open = $('#menu').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  /* highlight current page */
  var page = location.pathname.split('/').pop() || 'index.html';
  $('#menu a').each(function () { if ($(this).attr('href') === page) $(this).addClass('on').attr('aria-current', 'page'); });

  /* photo fallback: if assets/photo.jpg is missing, show a neat placeholder instead of a broken image */
  $('img.avatar, img.photo').each(function () {
    var img = this, $i = $(img);
    function swap() {
      $i.replaceWith($i.hasClass('avatar') ? '<div class="badge" aria-hidden="true"><span>MB</span></div>'
                                           : '<div class="photo">Photo</div>');
    }
    if (img.complete && img.naturalWidth === 0) swap(); else $i.on('error', swap);
  });

  /* print buttons */
  $('#print').on('click', function () { window.print(); });

  /* typing effect (home) */
  var $typed = $('#typed');
  if ($typed.length) {
    var roles = ['backend services', 'full stack apps', 'AI-powered tools', 'REST APIs'], r = 0, c = 0, del = false;
    (function tick() {
      var word = roles[r];
      $typed.text(word.substring(0, c));
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 40 : 90);
    })();
  }

  /* count-up stats when scrolled into view */
  var $stats = $('#stats');
  if ($stats.length) {
    var done = false;
    function run() {
      if (done || $(window).scrollTop() + $(window).height() < $stats.offset().top + 60) return;
      done = true;
      $stats.find('[data-count]').each(function () {
        var $n = $(this), end = parseFloat($n.data('count')), dec = $n.data('dec') || 0, plus = $n.data('plus');
        $({ v: 0 }).animate({ v: end }, { duration: 1200, step: function (v) { $n.text(v.toFixed(dec)); },
          complete: function () { $n.text(end.toFixed(dec) + (plus ? '+' : '')); } });
      });
    }
    $(window).on('scroll', run); run();
  }

  /* project filter */
  $('.filters').on('click', '.chip', function () {
    var f = $(this).data('f');
    $('.chip').removeClass('on').attr('aria-pressed', false); $(this).addClass('on').attr('aria-pressed', true);
    var shown = 0;
    $('.proj').each(function () {
      var show = f === 'all' || (' ' + $(this).data('tags') + ' ').indexOf(' ' + f + ' ') > -1;
      $(this).toggle(show); if (show) shown++;
    });
    $('#none').prop('hidden', shown > 0);
  });

  /* contact form: validate, then open the visitor's email app */
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var ok = true;
    function chk($el, good, msg) {
      $el.toggleClass('invalid', !good).next('.err').text(good ? '' : msg); if (!good) ok = false;
    }
    var name = $.trim($('#n').val()), mail = $.trim($('#e').val()), msg = $.trim($('#m').val());
    chk($('#n'), name.length >= 2, 'Please enter your name.');
    chk($('#e'), /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail), 'Please enter a valid email.');
    chk($('#m'), msg.length >= 10, 'Message must be at least 10 characters.');
    if (!ok) return;
    $('#ok').prop('hidden', false);
    window.location.href = 'mailto:bmarikeeri@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + name) +
      '&body=' + encodeURIComponent(msg + '\n\nReply to: ' + mail);
    this.reset();
  });
});
