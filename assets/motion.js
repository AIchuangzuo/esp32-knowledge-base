/* ============================================================================
   MOTION LAYER — 动效与交互反馈（行为层）
   ----------------------------------------------------------------------------
   配套 motion.css。八条动效的执行端。

   设计约束（故意的）：
   1. 不修改任何页面 HTML —— 元素由本脚本创建，所以 docs 页每天由
      build_docs.py 重建也不会丢掉动效。
   2. 只用静态 HTML 里已存在的选择器去 querySelector，自建元素一律用变量
      引用回查，避免「选择器与 DOM 不一致」这类静默失效。
   3. 没有 IntersectionObserver / 脚本报错时，内容必须保持可见：
      .mo-reveal 类由本脚本添加，不是写在 HTML 里的。
   ========================================================================== */

(function () {
  "use strict";

  if (window.__moMotion) { return; }
  window.__moMotion = 1;

  var reduce = false;
  try {
    reduce = window.matchMedia &&
             window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { reduce = false; }

  function each(list, fn) {
    Array.prototype.slice.call(list || []).forEach(fn);
  }

  /* ==========================================================================
     8. 玻璃停靠栏 —— 先建，后面追光要挂到它上面
     ======================================================================= */
  function initDock() {
    var nav = document.querySelector(".topbar__nav");
    if (!nav) { return; }
    var links = nav.querySelectorAll("a");
    if (!links.length) { return; }

    var dock = document.createElement("nav");
    dock.className = "mo-dock";
    dock.setAttribute("aria-label", "快速导航");
    var items = [];

    each(links, function (a) {
      var b = document.createElement("a");
      b.className = "mo-dock__item";
      b.setAttribute("href", a.getAttribute("href") || "#");
      var label = (a.textContent || "").replace(/\s+/g, "");
      b.setAttribute("title", label);
      if (a.getAttribute("aria-current")) {
        b.setAttribute("aria-current", a.getAttribute("aria-current"));
      }

      var glyph = document.createElement("span");
      glyph.className = "mo-dock__glyph";
      glyph.textContent = label.slice(0, 1);

      var tip = document.createElement("span");
      tip.className = "mo-dock__tip";
      tip.textContent = label;

      b.appendChild(glyph);
      b.appendChild(tip);
      dock.appendChild(b);
      items.push(b);
    });

    document.body.appendChild(dock);
    document.body.classList.add("mo-has-dock");

    /* 琴键式抬起：以指针为中心，邻近键按距离递减抬起，读起来像手指压过键盘 */
    dock.addEventListener("pointermove", function (e) {
      var n = items.length;
      for (var i = 0; i < n; i++) {
        var it = items[i];
        var r = it.getBoundingClientRect();
        var d = Math.abs(e.clientX - (r.left + r.width / 2));
        var near = Math.max(0, 1 - d / 86);
        it.style.setProperty("--lift", (-15 * near).toFixed(1) + "px");
        it.style.setProperty("--sc", (1 + 0.24 * near).toFixed(3));
      }
    });

    dock.addEventListener("pointerleave", function () {
      each(items, function (it) {
        it.style.setProperty("--lift", "0px");
        it.style.setProperty("--sc", "1");
      });
    });

    /* 下滑阅读时收起，上滑或指针移到窗口底部时回来。
       常驻会一直压住正文标题。
       不做 rAF 节流：这里只有一个类切换加几次减法，比多一个可能被
       浏览器饿死的状态位更可靠。 */
    var lastY = window.pageYOffset || 0;
    var hidden = false;

    function setHidden(v) {
      if (v === hidden) { return; }
      hidden = v;
      dock.classList.toggle("is-hidden", v);
    }

    window.addEventListener("scroll", function () {
      var y = window.pageYOffset || 0;
      var dy = y - lastY;
      lastY = y;
      if (y < 120) { setHidden(false); return; }
      if (dy > 6) { setHidden(true); }
      else if (dy < -6) { setHidden(false); }
    }, { passive: true });

    /* 指针靠近底部就把栏叫回来，不用先滚一下 */
    document.addEventListener("pointermove", function (e) {
      if (e.clientY > window.innerHeight - 120) { setHidden(false); }
    }, { passive: true });
  }

  /* ==========================================================================
     7. 透视轮 —— 唱片式 3D 旋转，底色同步当前卡片
     内容取自首页四格型号条，不新增文案。
     ======================================================================= */
  function initWheel() {
    var strip = document.querySelector(".spec-strip");
    var hero = document.querySelector(".hero");
    if (!strip || !hero) { return; }

    var srcs = strip.querySelectorAll(".spec-strip__item");
    if (srcs.length < 3) { return; }

    var tones = ["#C2410C", "#0F766E", "#6D28D9", "#0369A1"];

    var wheel = document.createElement("div");
    wheel.className = "mo-wheel";

    var stage = document.createElement("div");
    stage.className = "mo-wheel__stage";

    var ring = document.createElement("div");
    ring.className = "mo-wheel__ring";

    stage.appendChild(ring);
    wheel.appendChild(stage);

    var hint = document.createElement("div");
    hint.className = "mo-wheel__hint";
    hint.textContent = "型号透视轮 · 点卡片或圆点切换";
    wheel.appendChild(hint);

    var cards = [];

    each(srcs, function (it, i) {
      var dt = it.querySelector("dt");
      var dd = it.querySelector("dd");
      var sm = dd ? dd.querySelector("small") : null;

      var val = "";
      if (dd) {
        var first = dd.firstChild;
        val = (first && first.nodeType === 3 ? first.textContent : dd.textContent) || "";
        val = val.replace(/\s+/g, " ").trim();
      }

      var card = document.createElement("div");
      card.className = "mo-wheel__card";
      card.style.setProperty("--i", i);
      card.style.setProperty("--tone", tones[i % tones.length]);

      var k = document.createElement("div");
      k.className = "mo-wheel__k";
      k.textContent = dt ? dt.textContent.trim() : "";

      var v = document.createElement("div");
      v.className = "mo-wheel__v";
      v.textContent = val;

      var s = document.createElement("div");
      s.className = "mo-wheel__s";
      s.textContent = sm ? sm.textContent.trim() : "";

      card.appendChild(k);
      card.appendChild(v);
      card.appendChild(s);
      ring.appendChild(card);
      cards.push(card);
    });

    hero.appendChild(wheel);

    var cur = 0;
    var timer = null;
    var dots = [];

    function go(n) {
      cur = (n + cards.length) % cards.length;
      ring.style.setProperty("--rot", (-90 * cur) + "deg");
      stage.style.setProperty("--stage-c", tones[cur % tones.length]);
      stage.style.setProperty("--stage-c2", tones[cur % tones.length]);
      wheel.style.setProperty("--stage-c2", tones[cur % tones.length]);
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle("is-on", d === cur);
      }
    }

    function start() {
      if (reduce) { return; }
      stop();
      timer = setInterval(function () { go(cur + 1); }, 3600);
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }

    /* 指示点 */
    var dotbar = document.createElement("div");
    dotbar.className = "mo-wheel__dots";
    each(cards, function (c, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "mo-wheel__dot";
      dot.setAttribute("aria-label", "第 " + (i + 1) + " 项");
      dot.addEventListener("click", function (e) {
        e.stopPropagation();
        go(i);
        start();
      });
      dotbar.appendChild(dot);
      dots.push(dot);
    });
    wheel.appendChild(dotbar);

    each(cards, function (c, i) {
      c.addEventListener("click", function () { go(i); start(); });
    });

    wheel.addEventListener("pointerenter", stop);
    wheel.addEventListener("pointerleave", start);

    go(0);
    start();
  }

  /* ==========================================================================
     1. 流体高亮 —— 顶栏
     ======================================================================= */
  function initNavFluid() {
    var nav = document.querySelector(".topbar__nav");
    if (!nav) { return; }
    var links = nav.querySelectorAll("a");
    if (!links.length) { return; }

    var drop = document.createElement("span");
    drop.className = "navdrop";
    var line = document.createElement("span");
    line.className = "navfluid";
    nav.appendChild(drop);
    nav.appendChild(line);

    var settle = null;

    function moveTo(a) {
      var nr = nav.getBoundingClientRect();
      var r = a.getBoundingClientRect();
      var x = Math.round(r.left - nr.left);
      var w = Math.round(r.width);

      [drop, line].forEach(function (el) {
        el.style.setProperty("--dx", x + "px");
        el.style.width = w + "px";
        el.classList.add("is-travel");
      });

      if (settle) { clearTimeout(settle); }
      settle = setTimeout(function () {
        drop.classList.remove("is-travel");
        line.classList.remove("is-travel");
      }, 210);
    }

    each(links, function (a) {
      a.addEventListener("pointerenter", function () {
        drop.classList.add("is-on");
        line.classList.add("is-on");
        moveTo(a);
      });
    });

    nav.addEventListener("pointerleave", function () {
      drop.classList.remove("is-on");
      line.classList.remove("is-on");
    });
  }

  /* ==========================================================================
     4. 原位展开 —— 卡片原地舒展开再缩回
     ======================================================================= */
  function initExpand() {
    var routes = document.querySelectorAll(".route");
    if (!routes.length) { return; }

    each(routes, function (r) {
      var box = r.querySelector("div");
      if (!box) { return; }

      var pathEl = r.querySelector(".path");
      var label = pathEl ? pathEl.textContent.trim() : "";

      var more = document.createElement("div");
      more.className = "route__more";
      var inner = document.createElement("div");
      var peek = document.createElement("span");
      peek.className = "route__peek";
      peek.textContent = (label ? label + "　" : "") + "点这里打开整页 →";
      inner.appendChild(peek);
      more.appendChild(inner);

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "route__exp";
      btn.textContent = "展开";
      btn.setAttribute("aria-expanded", "false");

      box.appendChild(btn);
      box.appendChild(more);

      btn.addEventListener("click", function (e) {
        /* 卡片本身是 <a>，必须拦住冒泡，否则点展开就跳走了 */
        e.preventDefault();
        e.stopPropagation();
        var open = r.classList.toggle("is-open");
        btn.textContent = open ? "收起" : "展开";
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  /* ==========================================================================
     6. 一键总览 —— 四格摊成两列，点选铺满屏幕
     ======================================================================= */
  function initOverview() {
    var strip = document.querySelector(".spec-strip");
    if (!strip) { return; }
    var head = strip.querySelector(".spec-strip__head");
    var grid = strip.querySelector(".spec-strip__grid");
    if (!head || !grid) { return; }

    var items = grid.querySelectorAll(".spec-strip__item");
    if (!items.length) { return; }

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mo-ovbtn";
    btn.textContent = "总览";
    btn.setAttribute("aria-expanded", "false");
    head.appendChild(btn);

    var scrim = document.createElement("div");
    scrim.className = "mo-scrim";
    document.body.appendChild(scrim);

    var open = false;

    function closeAll() {
      open = false;
      strip.classList.remove("is-overview");
      btn.textContent = "总览";
      btn.setAttribute("aria-expanded", "false");
      scrim.classList.remove("is-on");
      each(items, function (it) { it.classList.remove("is-pick"); });
    }

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      open = !open;
      strip.classList.toggle("is-overview", open);
      btn.textContent = open ? "收起" : "总览";
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open) {
        scrim.classList.remove("is-on");
        each(items, function (it) { it.classList.remove("is-pick"); });
      }
      each(items, function (it, i) { it.style.setProperty("--i", i); });
    });

    each(items, function (it) {
      it.addEventListener("click", function (e) {
        if (!open) { return; }
        e.preventDefault();
        e.stopPropagation();
        var was = it.classList.contains("is-pick");
        each(items, function (o) { o.classList.remove("is-pick"); });
        if (was) {
          scrim.classList.remove("is-on");
        } else {
          it.classList.add("is-pick");
          scrim.classList.add("is-on");
        }
      });
    });

    scrim.addEventListener("click", closeAll);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) { closeAll(); }
    });
  }

  /* ==========================================================================
     5. 磁吸按钮 —— 靠近吸附、按下微缩、松手回弹
     指针在半径 46px 内就开始跟着走，不只是进入元素本身。
     ======================================================================= */
  function initMagnetic() {
    var els = document.querySelectorAll(".iconbtn, .codeblock__copy, .more, .route__exp, .mo-ovbtn");
    if (!els.length) { return; }

    var list = [];
    each(els, function (el) {
      el.classList.add("mo-mag");
      list.push(el);
      el.addEventListener("pointerdown", function () {
        el.classList.add("is-press");
      });
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) {
      document.addEventListener(t, function () {
        each(list, function (el) { el.classList.remove("is-press"); });
      }, true);
    });

    if (reduce) { return; }

    var R = 46;          /* 吸附半径 */
    var MAX = 7;         /* 最大位移，再大就飘了 */

    function reset(el) {
      el.style.setProperty("--tx", "0px");
      el.style.setProperty("--ty", "0px");
    }

    /* 不再套一层 requestAnimationFrame：pointermove 本身已由浏览器按帧合并，
       再节流一次只是多一个延迟和一处不可测的分支。 */
    document.addEventListener("pointermove", function (e) {
      for (var i = 0; i < list.length; i++) {
        var el = list[i];
        var r = el.getBoundingClientRect();
        if (r.width === 0) { continue; }
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var dx = e.clientX - cx;
        var dy = e.clientY - cy;
        var reach = Math.max(r.width, r.height) / 2 + R;
        if (Math.abs(dx) > reach || Math.abs(dy) > reach) { reset(el); continue; }
        var tx = Math.max(-MAX, Math.min(MAX, dx * 0.30));
        var ty = Math.max(-MAX, Math.min(MAX, dy * 0.30));
        el.style.setProperty("--tx", tx.toFixed(1) + "px");
        el.style.setProperty("--ty", ty.toFixed(1) + "px");
      }
    }, { passive: true });
  }

  /* ==========================================================================
     2. 卡片追光 —— 仅指针附近一小截边缘发光
     ======================================================================= */
  function initSpotlight() {
    var els = document.querySelectorAll(
      ".route, .spec-strip__item, .mo-dock__item, .mo-wheel__card"
    );
    if (!els.length) { return; }

    each(els, function (el) {
      if (el.classList.contains("spot")) { return; }
      el.classList.add("spot");

      var glow = document.createElement("span");
      glow.className = "spot__glow";
      el.appendChild(glow);

      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
        el.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
      });
    });
  }

  /* ==========================================================================
     3. 错落浮现 —— 标题先出，条目依次跟上，间隔 80ms
     ======================================================================= */
  function initReveal() {
    /* prefers-reduced-motion 时不再提前退出：CSS 里已经把 .mo-reveal 设成
       opacity:1 / transform:none / transition:none，加了类也是无动画显示。
       提前 return 反而会让“内容可见”依赖另一处代码，多一个失效点。 */
    if (!("IntersectionObserver" in window)) { return; }

    var targets = [];

    function arm(el, i) {
      el.classList.add("mo-reveal");
      el.style.setProperty("--i", i);
      targets.push(el);
    }

    /* 首屏：标题、导语、四格、可信度条依次出现 */
    var hero = document.querySelector(".hero");
    if (hero) {
      each(hero.children, function (el, i) {
        if (el.classList.contains("mo-wheel")) { return; }
        arm(el, i);
      });
    }

    /* 正文：每个 section 的标题先出，下面的内容依次跟上 */
    each(document.querySelectorAll(".sect"), function (sec) {
      var head = sec.querySelector(".sect__head");
      var i = 0;
      if (head) { arm(head, i); i++; }
      each(sec.children, function (el) {
        if (el === head) { return; }
        arm(el, i);
        i++;
      });
    });

    if (!targets.length) { return; }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    targets.forEach(function (t) { io.observe(t); });

    /* 兜底：如果 3 秒后仍有元素没被观察到（例如页面被 display:none 过），
       直接全部显示，避免内容永久不可见。 */
    setTimeout(function () {
      targets.forEach(function (t) { t.classList.add("is-in"); });
    }, 3000);
  }

  /* ========================================================================== */
  function boot() {
    initDock();       /* 8 —— 先建，追光要挂上去 */
    initWheel();      /* 7 */
    initNavFluid();   /* 1 */
    initExpand();     /* 4 */
    initOverview();   /* 6 */
    initMagnetic();   /* 5 */
    initSpotlight();  /* 2 —— 依赖前面建好的元素 */
    initReveal();     /* 3 —— 最后，避免给刚动的元素加初始隐藏 */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
