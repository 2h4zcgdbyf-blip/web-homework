// ==================== 一、区块滚动淡入 ====================
(function () {
  var items = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < items.length; i++) {
      items[i].classList.add('show');
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -6% 0px'
  });

  items.forEach(function (item) {
    observer.observe(item);
  });
})();

// ==================== 二、数字滚动 ====================
(function () {
  var nums = document.querySelectorAll('.data-num');
  if (!nums.length) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function run(el) {
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;

    if (reduced) {
      el.textContent = target;
      return;
    }

    var duration = 1300;
    var start = null;

    function step(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    nums.forEach(run);
    return;
  }

  var numObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        run(entry.target);
        numObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.5
  });

  nums.forEach(function (el) {
    numObserver.observe(el);
  });
})();

// ==================== 三、复制邮箱 ====================
(function () {
  var btn = document.getElementById('copyMail');
  var tip = document.getElementById('copyTip');
  if (!btn || !tip) return;

  var hideTimer = null;

  function showTip() {
    tip.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      tip.classList.remove('show');
    }, 1800);
  }

  btn.addEventListener('click', function () {
    var mail = btn.getAttribute('data-mail') || '';

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(mail).then(showTip).catch(fallback);
    } else {
      fallback();
    }

    function fallback() {
      var box = document.createElement('textarea');
      box.value = mail;
      box.style.position = 'fixed';
      box.style.opacity = '0';
      document.body.appendChild(box);
      box.select();
      try {
        document.execCommand('copy');
        showTip();
      } catch (e) {
        tip.textContent = '请手动复制：' + mail;
        showTip();
      }
      document.body.removeChild(box);
    }
  });
})();

// ==================== 四、导航高亮当前区块 ====================
(function () {
  var links = document.querySelectorAll('.nav a');
  if (!links.length || !('IntersectionObserver' in window)) return;

  var map = {};
  links.forEach(function (link) {
    var id = link.getAttribute('href').replace('#', '');
    var section = document.getElementById(id);
    if (section) map[id] = link;
  });

  var sections = Object.keys(map).map(function (id) {
    return document.getElementById(id);
  });

  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      links.forEach(function (link) {
        link.style.color = '';
        link.style.background = '';
      });
      var active = map[entry.target.id];
      if (active) {
        active.style.color = '#F2F7FC';
        active.style.background = 'rgba(215,227,240,.08)';
      }
    });
  }, {
    threshold: 0,
    rootMargin: '-45% 0px -45% 0px'
  });

  sections.forEach(function (section) {
    navObserver.observe(section);
  });
})();
