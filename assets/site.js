/* ==========================================================================
   ESP32 资料站 — 交互
   状态直接放 DOM：主题在 html[data-theme]，排序在 th[aria-sort]，
   过滤在 checkbox 的 checked 上。不另建状态对象。
   file:// 下也能跑，不用 ES module。
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- 主题 ---------------- */
  var KEY = "esp32site.theme";

  function readTheme() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveTheme(v) {
    try { localStorage.setItem(KEY, v); } catch (e) { /* file:// 下可能被拒 */ }
  }
  function applyTheme(v) {
    document.documentElement.setAttribute("data-theme", v);
    var b = document.querySelector("[data-theme-toggle]");
    if (b) {
      b.textContent = v === "dark" ? "浅色" : "深色";
      b.setAttribute("aria-label", v === "dark" ? "切换到浅色主题" : "切换到深色主题");
    }
  }
  function initTheme() {
    var saved = readTheme();
    var v = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(v);
    var b = document.querySelector("[data-theme-toggle]");
    if (b) {
      b.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next); saveTheme(next);
      });
    }
  }

  /* ---------------- 移动端目录抽屉 ---------------- */
  function initDrawer() {
    var btn = document.querySelector("[data-drawer-toggle]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = document.body.getAttribute("data-drawer") === "open";
      document.body.setAttribute("data-drawer", open ? "closed" : "open");
      btn.setAttribute("aria-expanded", String(!open));
    });
    document.addEventListener("click", function (e) {
      if (document.body.getAttribute("data-drawer") !== "open") return;
      if (e.target.closest(".sidebar") || e.target.closest("[data-drawer-toggle]")) return;
      document.body.setAttribute("data-drawer", "closed");
      btn.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.getAttribute("data-drawer") === "open") {
        document.body.setAttribute("data-drawer", "closed");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- 代码块复制 ---------------- */
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallback(text)); });
    } else {
      done(fallback(text));
    }
  }
  function fallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function initCopy() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".codeblock__copy");
      if (!btn) return;
      var block = btn.closest(".codeblock");
      var pre = block && block.querySelector("pre");
      if (!pre) return;
      var label = btn.textContent;
      copyText(pre.innerText, function (ok) {
        btn.textContent = ok ? "已复制" : "复制失败";
        setTimeout(function () { btn.textContent = label; }, 1400);
      });
    });
  }

  /* ---------------- 表格排序 ---------------- */
  /* 用法：<table class="data sortable"> 表头 th 加 role="button"；
     每格用 data-v 给出排序键（数字列给纯数字字符串）。 */
  function sortTable(table, th) {
    var tbody = table.tBodies[0];
    if (!tbody) return;
    var head = th.parentNode;
    var idx = Array.prototype.indexOf.call(head.children, th);
    var numeric = th.getAttribute("data-type") === "num";
    var current = th.getAttribute("aria-sort");
    var dir = current === "ascending" ? "descending" : "ascending";

    Array.prototype.forEach.call(head.children, function (h) {
      if (h !== th) h.removeAttribute("aria-sort");
    });
    th.setAttribute("aria-sort", dir);

    var rows = Array.prototype.slice.call(tbody.rows);
    var sign = dir === "ascending" ? 1 : -1;

    rows.sort(function (a, b) {
      var ca = a.cells[idx], cb = b.cells[idx];
      var va = ca ? (ca.getAttribute("data-v") || ca.textContent) : "";
      var vb = cb ? (cb.getAttribute("data-v") || cb.textContent) : "";
      if (numeric) {
        var na = parseFloat(va), nb = parseFloat(vb);
        if (isNaN(na)) na = -Infinity;
        if (isNaN(nb)) nb = -Infinity;
        return (na - nb) * sign;
      }
      return String(va).localeCompare(String(vb), "zh-Hans-CN") * sign;
    });

    var frag = document.createDocumentFragment();
    rows.forEach(function (r) { frag.appendChild(r); });
    tbody.appendChild(frag);
    table.dataset.sort = idx + ":" + dir;
  }

  function initSort() {
    document.addEventListener("click", function (e) {
      var th = e.target.closest("table.sortable th[role='button']");
      if (!th) return;
      sortTable(th.closest("table"), th);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var th = e.target.closest && e.target.closest("table.sortable th[role='button']");
      if (!th) return;
      e.preventDefault();
      sortTable(th.closest("table"), th);
    });
  }

  /* ---------------- 资源过滤 ---------------- */
  function initFilter() {
    var box = document.querySelector("[data-filter]");
    if (!box) return;
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-cat]"));
    var empty = document.querySelector("[data-empty]");
    var counter = document.querySelector("[data-shown]");

    function apply() {
      var checked = Array.prototype.slice.call(box.querySelectorAll("input:checked"))
        .map(function (i) { return i.value; });
      var shown = 0;
      items.forEach(function (el) {
        var cats = (el.getAttribute("data-cat") || "").split(",");
        var hit = checked.length === 0 || cats.some(function (c) { return checked.indexOf(c) !== -1; });
        el.hidden = !hit;
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
      if (counter) counter.textContent = shown + " / " + items.length;
    }

    box.addEventListener("change", apply);
    apply();
  }

  /* ---------------- 侧栏当前锚点 ---------------- */
  function initSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".sidebar a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) map[id] = a;
    });
    var ids = Object.keys(map);
    if (!ids.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("is-current"); });
        var a = map[en.target.id];
        if (a) a.classList.add("is-current");
      });
    }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 });

    ids.forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------------- 微博客：标出当前页导航 ---------------- */
  function initNavCurrent() {
    var here = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".topbar__nav a, .sidebar a").forEach(function (a) {
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#") return;
      var file = href.split("/").pop();
      if (file === here) a.setAttribute("aria-current", "page");
    });
  }

  /* ---------------- 型号详情弹窗 ----------------
     数据来源分两类，页面上分开标注：
     ① 芯片参数取自官方数据手册正文（数据库/esp32.db 的 documents 表里存着原件）
     ② 板载器件取自官方文档的实拍图，图上丝印能对上
     没有来源的字段不写，宁可空着。 */
  var MODELS = {
    "ESP32": {
      img: "assets/img/esp32-devkitc.png",
      imgAlt: "ESP32-DevKitC 开发板实拍，标注了 WROOM-32E 模组、CP2102 串口芯片、EN 与 Boot 按键位置",
      board: "ESP32-DevKitC（v4）",
      module: "ESP32-WROOM-32E",
      cpu: "双核 Xtensa LX6，最高 240 MHz",
      mem: "520 KB SRAM，448 KB ROM，外挂 4 / 8 / 16 MB Flash",
      psram: "仅 WROVER 模组带 4 / 8 MB PSRAM；WROOM 没有",
      radio: "WiFi 4（802.11 b/g/n）+ 蓝牙 4.2 经典 + BLE",
      usb: "无原生 USB。板上 CP2102 把 UART 转成 USB",
      has: ["以太网 MAC（需外接 PHY）", "TWAI / CAN", "2 通道 8 位 DAC", "10 通道电容触摸", "SDIO"],
      no: ["原生 USB", "LCD 并口", "摄像头接口"],
      pin: "模组引出约 38 个可用脚，其中 6 个是 strapping 脚（GPIO0/2/5/12/15 + MTDI），上电电平决定启动模式",
      why: "唯一同时具备经典蓝牙、DAC、触摸和以太网 MAC 的型号。要接老式蓝牙音箱、要出模拟电压、要接网线，只有它能一次满足。",
      pinImg: "assets/img/esp32-pinout.png",
      pinCap: "官方引脚图（DevKitC v4）。图上标出了每个排针的 GPIO 编号与复用功能。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html"
    },
    "ESP32-S2": {
      img: "assets/img/esp32-s2-devkitc-1.png",
      imgAlt: "ESP32-S2-DevKitC-1 开发板实拍，可见 ESP32-S2-SOLO 模组与两个 USB-C 口",
      board: "ESP32-S2-DevKitC-1",
      module: "ESP32-S2-SOLO / SOLO-U",
      cpu: "单核 Xtensa LX7，最高 240 MHz",
      mem: "320 KB SRAM，外挂 Flash",
      psram: "部分模组型号带 2 MB PSRAM，要看具体料号",
      radio: "WiFi 4。没有蓝牙",
      usb: "原生 USB OTG 1.1 全速，另有 UART 口",
      has: ["原生 USB OTG", "TWAI / CAN", "2 通道 8 位 DAC", "14 通道触摸", "摄像头接口", "LCD 接口"],
      no: ["蓝牙", "以太网 MAC"],
      pin: "两个 USB-C：标 UART 的那个接串口芯片，标 USB 的那个直连芯片",
      why: "单核但带原生 USB 与摄像头接口，做 USB 设备（键盘、MIDI、网卡）比 S3 便宜。没有蓝牙是硬限制。",
      pinImg: "assets/img/esp32-s2-pinout.png",
      pinCap: "官方引脚图（DevKitC-1 v1.1）。注意两个 USB-C 口功能不同，不要在图上混用。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s2/esp32-s2-devkitc-1/user_guide.html"
    },
    "ESP32-S3": {
      img: "assets/img/esp32-s3-devkitc-1.png",
      imgAlt: "ESP32-S3-DevKitC-1 开发板实拍，可见 ESP32-S3-WROOM-1 模组与两个 USB-C 口",
      board: "ESP32-S3-DevKitC-1",
      module: "ESP32-S3-WROOM-1 / WROOM-2",
      cpu: "双核 Xtensa LX7，最高 240 MHz，带向量指令",
      mem: "512 KB SRAM，外挂 Flash；N16R8 意为 16 MB Flash + 8 MB PSRAM",
      psram: "有，常见 2 / 8 MB，8 MB 版本用八线 PSRAM",
      radio: "WiFi 4 + BLE 5.0。没有经典蓝牙",
      usb: "原生 USB OTG 2.0 全速 + USB Serial/JTAG，两个 USB-C 口各连一个",
      has: ["原生 USB OTG", "TWAI / CAN", "摄像头接口", "LCD 并口", "14 通道触摸", "向量指令加速 AI 推理"],
      no: ["DAC", "经典蓝牙", "以太网 MAC"],
      pin: "两个 USB-C：UART 口用于烧录与看日志，USB 口可做设备或 JTAG 调试",
      why: "带向量指令和 8 MB PSRAM 的版本能跑摄像头 + 屏 + 语音识别。要 AI 类项目基本选它，代价是发热和价格。",
      pinImg: "",
      pinCap: "官方没有单独发布这块板的引脚图，引脚定义在 esp-dev-kits 英文合订本 PDF 里。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/index.html"
    },
    "ESP32-C3": {
      img: "assets/img/esp32-c3-devkitm-1.png",
      imgAlt: "ESP32-C3-DevKitM-1 开发板实拍，可见 ESP32-C3-MINI-1 模组、单个 USB-C 口与板载 RGB 灯",
      board: "ESP32-C3-DevKitM-1",
      module: "ESP32-C3-MINI-1",
      cpu: "单核 RISC-V，最高 160 MHz",
      mem: "400 KB SRAM，模组内封 4 MB Flash",
      psram: "没有",
      radio: "WiFi 4 + BLE 5.0。没有经典蓝牙",
      usb: "原生 USB Serial/JTAG，一根线就能烧录和看日志，不需要串口芯片",
      has: ["TWAI / CAN", "USB Serial/JTAG", "板载 RGB 灯"],
      no: ["DAC", "触摸", "摄像头接口", "LCD 接口", "以太网 MAC", "PSRAM"],
      pin: "引脚少（可用 GPIO 十来个），做小东西够，接屏幕和摄像头不够",
      why: "最便宜的能跑 WiFi + BLE 的型号，一根 USB 线就能开发。要模拟输出、要触摸、要接屏，它都没有。",
      pinImg: "assets/img/esp32-c3-pinout.png",
      pinCap: "官方引脚图（DevKitM-1 v1）。可用 GPIO 不多，图上标的是全部。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c3/esp32-c3-devkitm-1/user_guide.html"
    },
    "ESP32-C6": {
      img: "assets/img/esp32-c6-devkitc-1.png",
      imgAlt: "ESP32-C6-DevKitC-1 开发板实拍，可见 ESP32-C6-WROOM-1 模组与两个 USB-C 口",
      board: "ESP32-C6-DevKitC-1",
      module: "ESP32-C6-WROOM-1",
      cpu: "单核 RISC-V 高性能核 + 一个低功耗核，最高 160 MHz",
      mem: "512 KB SRAM，外挂 Flash",
      psram: "没有",
      radio: "WiFi 6（802.11ax）+ BLE 5 + 802.15.4（Thread / Zigbee）",
      usb: "原生 USB Serial/JTAG",
      has: ["WiFi 6", "802.15.4 / Thread / Zigbee", "TWAI / CAN", "SDIO"],
      no: ["DAC", "触摸", "经典蓝牙", "以太网 MAC"],
      pin: "要接 Thread 或 Zigbee 设备时才需要它，纯 WiFi 项目买它没有额外收益",
      why: "唯一支持 WiFi 6 和 802.15.4 的量产型号。做 Matter / Thread 网关时它是对的选择。",
      pinImg: "assets/img/esp32-c6-pinout.png",
      pinCap: "官方引脚图（DevKitC-1）。标注了 802.15.4 与 WiFi 共用的天线部分。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c6/esp32-c6-devkitc-1/user_guide.html"
    },
    "ESP32-H2": {
      img: "assets/img/esp32-h2-devkitm-1.png",
      imgAlt: "ESP32-H2-DevKitM-1 开发板实拍，可见 ESP32-H2-MINI-1 模组与两个 USB-C 口",
      board: "ESP32-H2-DevKitM-1",
      module: "ESP32-H2-MINI-1",
      cpu: "单核 RISC-V，最高 96 MHz",
      mem: "320 KB SRAM，模组内封 Flash",
      psram: "没有",
      radio: "只有 BLE 5 与 802.15.4。没有 WiFi",
      usb: "原生 USB Serial/JTAG",
      has: ["802.15.4 / Thread / Zigbee", "BLE 5", "TWAI / CAN"],
      no: ["WiFi", "DAC", "触摸", "摄像头接口", "经典蓝牙"],
      pin: "没有 WiFi 是最容易搞错的一点：想联网必须靠 Thread 边界路由器",
      why: "做纯 Thread / Zigbee 终端节点用的，功耗和成本都比 C6 低。它不能自己连 WiFi。",
      pinImg: "assets/img/esp32-h2-pinout.png",
      pinCap: "官方引脚图（DevKitM-1 v1.2）。没有 WiFi，所以图上没有射频相关标注。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32h2/esp32-h2-devkitm-1/user_guide.html"
    },
    "ESP32-P4": {
      img: "assets/img/esp32-p4-function-ev.png",
      imgAlt: "ESP32-P4 Function EV Board 实拍，板上丝印 ESP32-P4X Function_EV_Board V1.6，可见 MIPI 屏与摄像头座、以太网口、多个 USB 口",
      board: "ESP32-P4-Function-EV-Board",
      module: "ESP32-P4 + ESP32-C6（板上两颗芯片）",
      cpu: "双核 RISC-V 高性能核，最高 400 MHz，另有一个低功耗核",
      mem: "768 KB SRAM，可外接大容量 PSRAM",
      psram: "开发板通常配 32 MB",
      radio: "P4 本身没有无线。板上的 C6 提供 WiFi 6 + BLE + 802.15.4",
      usb: "USB 2.0 高速 OTG + USB Serial/JTAG",
      has: ["MIPI-CSI 摄像头", "MIPI-DSI 显示", "以太网 MAC", "TWAI / CAN", "14 通道触摸", "H.264 视频编码"],
      no: ["DAC", "经典蓝牙", "片内无线"],
      pin: "这是开发板不是模组板：MIPI 排线座、网口、多路 USB 都在板上，接线前先看板子的版本号",
      why: "要驱动高分辨率屏或做视频处理时才用它。它自己没有 WiFi，联网靠板上那颗 C6。",
      pinImg: "assets/img/esp32-p4-overview.png",
      pinCap: "这是官方装配总览图，不是引脚图——P4 这块板官方没出引脚图。看排针位置用它，看信号定义要查原理图。",
      doc: "https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32p4/esp32-p4x-function-ev-board/user_guide.html"
    }
  };

  function initModelDialog() {
    var table = document.getElementById("tbl-models");
    if (!table) return;
    var dlg = document.getElementById("modeldlg");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "modeldlg";
      dlg.className = "modeldlg";
      document.body.appendChild(dlg);
    }
    if (typeof dlg.showModal !== "function") return;

    function list(items) {
      return items && items.length
        ? "<ul>" + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"
        : "<p class=\"modeldlg__none\">无</p>";
    }

    function open(name) {
      var m = MODELS[name];
      if (!m) return;
      dlg.innerHTML =
        "<div class=\"modeldlg__head\">" +
          "<h2 class=\"modeldlg__title\">" + name + "<span>" + m.board + "</span></h2>" +
          "<form method=\"dialog\" class=\"modeldlg__close\"><button type=\"submit\" aria-label=\"关闭\">关闭</button></form>" +
        "</div>" +
        "<div class=\"modeldlg__scroll\">" +
        "<figure class=\"modeldlg__fig\">" +
          "<img src=\"" + m.img + "\" alt=\"" + m.imgAlt + "\" loading=\"lazy\" width=\"800\" height=\"695\">" +
          "<figcaption>官方文档实拍图。板上器件与丝印可直接对照。</figcaption>" +
        "</figure>" +
        (m.pinImg
          ? "<figure class=\"modeldlg__fig\">" +
              "<img src=\"" + m.pinImg + "\" alt=\"" + name + " 官方引脚图\" loading=\"lazy\">" +
              "<figcaption>" + m.pinCap + "</figcaption>" +
            "</figure>"
          : "<p class=\"modeldlg__none\">" + (m.pinCap || "") +
            " <a href=\"" + m.doc + "\" target=\"_blank\" rel=\"noopener noreferrer\">打开该文档</a></p>") +
        "<div class=\"modeldlg__grid\">" +
          "<div><h3>芯片与存储</h3><dl>" +
            "<dt>模组</dt><dd>" + m.module + "</dd>" +
            "<dt>内核</dt><dd>" + m.cpu + "</dd>" +
            "<dt>内存</dt><dd>" + m.mem + "</dd>" +
            "<dt>PSRAM</dt><dd>" + m.psram + "</dd>" +
          "</dl></div>" +
          "<div><h3>无线与接口</h3><dl>" +
            "<dt>无线</dt><dd>" + m.radio + "</dd>" +
            "<dt>USB</dt><dd>" + m.usb + "</dd>" +
          "</dl></div>" +
        "</div>" +
        "<div class=\"modeldlg__grid\">" +
          "<div><h3>板上有的外设</h3>" + list(m.has) + "</div>" +
          "<div><h3>没有的</h3>" + list(m.no) + "</div>" +
        "</div>" +
        "<h3>引脚要注意</h3><p>" + m.pin + "</p>" +
        "<h3>什么时候选它</h3><p>" + m.why + "</p>" +
        "<div class=\"modeldlg__bar\">" +
          "<span><span class=\"k\">板卡</span> " + m.board + "</span>" +
          "<span><span class=\"k\">模组</span> " + m.module + "</span>" +
        "</div>" +
        "<p class=\"modeldlg__src\">芯片参数取自官方数据手册原文；板载器件取自官方实拍图。" +
        "引脚编号以你手上板子的原理图为准，本页不给编号。" +
        "<a href=\"" + m.doc + "\" target=\"_blank\" rel=\"noopener noreferrer\">官方 user guide</a></p>" +
        "</div>";
      dlg.showModal();
    }

    // 弹窗左对齐到触发的那一行，而不是永远停在屏幕正中：
    // 14 列表横向滚动后，用户盯着的是右侧某一列，居中的弹窗会让他重新找位置。
    function placeNear(btn) {
      var r = btn.getBoundingClientRect();
      var dlgW = Math.min(880, window.innerWidth - 32);
      var dlgH = dlg.offsetHeight || Math.min(window.innerHeight - 48, 640);
      dlg.style.left = "";
      dlg.style.top = "";
      dlg.style.marginLeft = "";
      if (window.innerWidth < 1024) return; // 窄屏始终居中
      var gap = 12;
      var spaceRight = window.innerWidth - r.right;
      var x = spaceRight >= dlgW + gap
        ? r.right + gap
        : Math.max(gap, Math.min(window.innerWidth - dlgW - gap, r.left));
      var y = Math.max(gap, Math.min(window.innerHeight - dlgH - gap, r.top - 24));
      dlg.style.marginLeft = "0";
      dlg.style.marginTop = "0";
      dlg.style.left = x + "px";
      dlg.style.top = y + "px";
    }

    // 点标题格打开；键盘 Enter / 空格同样触发
    table.querySelectorAll("tbody tr").forEach(function (tr) {
      var cell = tr.cells[0];
      if (!cell) return;
      var name = (cell.querySelector("strong") || cell).textContent.trim();
      if (!MODELS[name]) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modelbtn";
      btn.innerHTML = cell.innerHTML;
      btn.setAttribute("aria-label", name + " 详细参数");
      cell.innerHTML = "";
      cell.appendChild(btn);
      btn.addEventListener("click", function () {
        open(name);
        placeNear(btn);
      });
    });

    // 点背景关闭（原生 dialog 的 ESC 已自带）
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) dlg.close();
    });
  }

/* ---------------- 窄屏表格转卡片 ----------------
     问题：型号速查表有 14 列，390px 手机上每列只能分到 27px，
     中文会被挤成"每行一个字"的竖条，完全无法阅读。
     真实浏览器会横向滚动，但要一直左右拖动，等于没解决。

     做法：窄屏时把每行变成一张卡片，型号做标题，其余列成"列名：值"。
     纯 CSS 做不到（无法把表头文字带到单元格上），所以这里给每个
     td 补 data-label，CSS 用 ::before 显示。
     不改动任何数据，只加显示属性。 */
  function initResponsiveTable() {
    /* 一、给所有表补 scope（纯无障碍，不改显示）
       读屏器靠 scope 判断"这一格属于哪一列"，缺了念出来只是一串孤立的值。
       静态 HTML 里 22 页 117 个表都没写——与其改 3 个生成器再加 22 个手写页，
       在这里补一次。

       thead 里的 th 一律 col。没有处理 tbody th 的分支：
       全站没有哪个表在 tbody 里用 th 做行头（全是 td），
       写了也永远匹配不到，是死代码。将来真出现行头表，再加也不迟。 */
    Array.prototype.forEach.call(document.querySelectorAll("table"), function (tbl) {
      Array.prototype.forEach.call(tbl.querySelectorAll("thead th"), function (th) {
        if (!th.getAttribute("scope")) th.setAttribute("scope", "col");
      });
    });

    /* 二、窄屏表格转卡片（只对 table.data，不改其他表的显示） */
    Array.prototype.forEach.call(document.querySelectorAll("table.data"), function (tbl) {
      var heads = Array.prototype.map.call(
        tbl.querySelectorAll("thead th"), function (th) {
          return th.textContent.trim();
        });
      if (!heads.length) return;
      tbl.classList.add("table--cards");
      Array.prototype.forEach.call(tbl.querySelectorAll("tbody tr"), function (tr) {
        Array.prototype.forEach.call(tr.cells, function (td, i) {
          if (heads[i]) td.setAttribute("data-label", heads[i]);
        });
      });
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    initTheme(); initDrawer(); initCopy(); initSort(); initFilter(); initSpy(); initNavCurrent();
    initModelDialog();
    initResponsiveTable();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
