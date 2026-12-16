/* Lead capture for the static blog posts. Mirrors lib/lead.ts in the Next.js app:
   same first-touch attribution (localStorage "sow_attr"), same CRM intake and Netlify
   form ("enquiry", declared in /__forms.html), same unlock flag ("sow_unlocked").
   Adds an inline form before the footer, an 8.5 s popup once per session, and
   turns every "/#enquire" link into the popup. */
(function () {
  var TRACK = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id",
    "gclid", "gbraid", "wbraid", "gad_source", "gclsrc", "msclkid", "fbclid", "tblci"];
  // Same CRM intake as lib/lead.ts in the Next.js app.
  var CRM_URL = "https://api-production-f375.up.railway.app/intake/acfec0ab-3f54-4f86-adb1-9d652ad9ecee";
  var CRM_KEY = "3b3e75f5-6a84-4201-abd5-207b1216c28a";
  var KEY = "sow_attr", UNLOCK = "sow_unlocked", SEEN = "sow-popup-seen", DAYS90 = 7776e6;
  var qs = new URLSearchParams(location.search);

  function readAttr() {
    try { var a = JSON.parse(localStorage.getItem(KEY) || "null"); if (a && Date.now() - Number(a.t) < DAYS90) return a; } catch (e) {}
    return null;
  }
  var attr = readAttr();
  if (!attr || TRACK.some(function (k) { return qs.get(k); })) {
    attr = { t: String(Date.now()), landing_url: location.href, landing_referrer: document.referrer || "" };
    TRACK.forEach(function (k) { attr[k] = qs.get(k) || ""; });
    try { localStorage.setItem(KEY, JSON.stringify(attr)); } catch (e) {}
  }

  var css = document.createElement("style");
  css.textContent =
    ".sow-lead{background:#2b241e;color:#f3ede1;padding:56px 20px;margin-top:40px}" +
    ".sow-lead .in{max-width:1080px;margin:0 auto;display:grid;gap:32px;grid-template-columns:1fr}" +
    "@media(min-width:860px){.sow-lead .in{grid-template-columns:1.1fr .9fr;align-items:center}}" +
    ".sow-lead .k{font:600 11px/1 Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#d9bf8c}" +
    ".sow-lead .h{font-family:Georgia,serif;font-size:clamp(1.7rem,3vw,2.4rem);line-height:1.15;color:#fff;margin:12px 0}" +
    ".sow-lead p{opacity:.8;margin:0}" +
    ".sow-f{background:#faf7f2;color:#241d16;padding:26px;border-top:2px solid #c5a059;display:grid;gap:12px}" +
    ".sow-f input,.sow-f select{width:100%;box-sizing:border-box;border:1px solid #ddd5c8;background:#fff;padding:13px 14px;font:14px Inter,sans-serif;color:#241d16}" +
    ".sow-f label{display:flex;gap:8px;font:12px/1.5 Inter,sans-serif;color:#6b6157}" +
    ".sow-f button{background:#c5a059;color:#fff;border:0;padding:15px;font:600 12px Inter,sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer}" +
    ".sow-f button:disabled{opacity:.6}.sow-f .msg{font:13px Inter,sans-serif;color:#a33}.sow-f .ok{color:#2e6b3f}" +
    ".sow-f .hp{position:absolute;left:-9999px}" +
    ".sow-m{position:fixed;inset:0;z-index:9999;background:rgba(24,20,16,.8);display:none;align-items:center;justify-content:center;padding:16px}" +
    ".sow-m.on{display:flex}.sow-m .box{position:relative;width:100%;max-width:420px;max-height:92vh;overflow:auto}" +
    ".sow-m .t{background:#faf7f2;margin:0;padding:28px 26px 0;text-align:center;font-family:Georgia,serif;font-size:19px;color:#241d16;border-top:2px solid #c5a059}" +
    ".sow-m .x{position:absolute;right:10px;top:10px;background:none;border:0;font-size:24px;cursor:pointer;color:#6b6157}" +
    ".sow-bar{position:fixed;left:0;right:0;bottom:0;z-index:9000;display:grid;grid-template-columns:1.6fr 1fr 1fr;background:#2b241e}" +
    ".sow-bar a,.sow-bar button{color:#fff;text-decoration:none;border:0;background:none;padding:15px 6px;text-align:center;font:600 11px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer}" +
    ".sow-bar button{background:#c5a059}@media(min-width:768px){.sow-bar{display:none}}" +
    "@media(max-width:767px){body{padding-bottom:50px}}";
  document.head.appendChild(css);

  function formHTML(name) {
    return '<form class="sow-f" data-form="' + name + '" novalidate>' +
      '<input class="hp" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<input name="name" placeholder="Full Name" required>' +
      '<input name="phone" type="tel" inputmode="numeric" maxlength="10" placeholder="10-digit Mobile Number" required>' +
      '<input name="email" type="email" placeholder="Email Address (optional)">' +
      '<select name="configuration"><option value="">Interested in</option><option>1 BHK</option><option>2 BHK</option><option>3 BHK</option><option>4 BHK</option></select>' +
      '<label><input type="checkbox" name="consent" style="width:auto"> I agree to be contacted by phone, WhatsApp or email about Sobha One World Hoskote.</label>' +
      '<button type="submit">Get Price List</button><div class="msg" role="status"></div></form>';
  }

  // Inline block before the footer
  var footer = document.querySelector("footer");
  var block = document.createElement("section");
  block.className = "sow-lead";
  block.innerHTML = '<div class="in"><div><span class="k">Cost Sheet</span>' +
    '<div class="h">Get the Sobha One World Hoskote price list</div>' +
    "<p>Unit-wise prices, all seven floor plans, the payment plan and a site-visit slot, sent on WhatsApp.</p></div>" +
    formHTML("Blog: inline") + "</div>";
  if (footer) footer.parentNode.insertBefore(block, footer); else document.body.appendChild(block);

  // Modal
  var modal = document.createElement("div");
  modal.className = "sow-m";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.innerHTML = '<div class="box"><button class="x" aria-label="Close">×</button>' +
    '<p class="t">Get the Sobha One World Hoskote price list</p><div class="slot"></div></div>';
  document.body.appendChild(modal);
  function openModal(name, title) {
    modal.querySelector(".t").textContent = title || "Get the Sobha One World Hoskote price list";
    modal.querySelector(".slot").innerHTML = formHTML(name);
    modal.classList.add("on");
  }
  function closeModal() {
    modal.classList.remove("on");
    try { sessionStorage.setItem(SEEN, "1"); } catch (e) {}
  }
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.className === "x") closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  // "/#enquire" links open the modal instead of leaving the post
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="/#enquire"]');
    if (!a) return;
    e.preventDefault();
    openModal("Blog: link", "Enquire about Sobha One World Hoskote");
  });

  // Mobile bottom bar
  var bar = document.createElement("div");
  bar.className = "sow-bar";
  bar.innerHTML = '<button type="button">Enquire Now</button><a href="tel:08045888783">Call</a><a href="https://wa.me/919886890004">WhatsApp</a>';
  bar.querySelector("button").addEventListener("click", function () { openModal("Blog: sticky bar"); });
  document.body.appendChild(bar);

  // Timed popup, once per session, not for visitors who already enquired
  var skip = false;
  try { skip = sessionStorage.getItem(SEEN) === "1" || localStorage.getItem(UNLOCK) === "1"; } catch (e) {}
  if (!skip) setTimeout(function () { if (!modal.classList.contains("on")) openModal("Blog: popup"); }, 8500);

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return String(Date.now()) + Math.random().toString(16).slice(2);
  }

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form.classList || !form.classList.contains("sow-f")) return;
    e.preventDefault();
    var f = new FormData(form), msg = form.querySelector(".msg");
    if (f.get("company")) return;
    var name = String(f.get("name") || "").trim();
    var phone = String(f.get("phone") || "").replace(/\D/g, "").slice(-10);
    if (name.length < 2) { msg.textContent = "Please enter your name."; return; }
    if (!/^[6-9]\d{9}$/.test(phone)) { msg.textContent = "Enter a valid 10-digit Indian mobile number."; return; }
    if (!f.get("consent")) { msg.textContent = "Please accept the consent checkbox."; return; }
    var p = {
      "form-name": "enquiry", name: name, phone: phone, email: String(f.get("email") || "").trim(),
      configuration: String(f.get("configuration") || ""), consent: "yes",
      form_name: form.getAttribute("data-form"), page_url: location.href.split("#")[0], page_title: document.title,
      referrer: document.referrer || "", landing_url: attr.landing_url || "", landing_referrer: attr.landing_referrer || "",
      submission_id: uuid(), submitted_at: new Date().toISOString()
    };
    TRACK.forEach(function (k) { p[k] = attr[k] || ""; });
    var btn = form.querySelector("button"); btn.disabled = true; btn.textContent = "Sending…"; msg.textContent = "";
    // CRM intake (project "Sobha One World") and Netlify Forms; success if either accepts.
    var crmBody = {};
    Object.keys(p).forEach(function (k) { if (k !== "form-name") crmBody[k] = p[k]; });
    crmBody.crm_project = "Sobha One World"; crmBody.crm_builder = "Sobha"; crmBody.message = "";
    crmBody.source_host = location.hostname; crmBody.site_url = location.origin; crmBody.site_name = "Sobha One World Hoskote";
    crmBody.page_path = location.pathname; crmBody.page_slug = location.pathname.split("/").filter(Boolean).pop() || "home";
    crmBody.route_key = location.hostname + location.pathname;
    function ok(r) { if (!r.ok) throw new Error(r.status); return true; }
    var crm = fetch(CRM_URL, {
      method: "POST", headers: { "content-type": "application/json", "x-luna-key": CRM_KEY },
      body: JSON.stringify(crmBody), keepalive: true
    }).then(ok).catch(function () { return false; });
    var nf = fetch("/__forms.html", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(p).toString(), keepalive: true
    }).then(ok).catch(function () { return false; });
    Promise.all([crm, nf]).then(function (res) {
      if (!res[0] && !res[1]) throw new Error("both failed");
      try { localStorage.setItem(UNLOCK, "1"); } catch (err) {}
      form.innerHTML = '<p class="ok" style="font:15px Inter,sans-serif;margin:8px 0;text-align:center">Thank you. Our team will call you within 24 hours with the cost sheet and floor plans.</p>';
      if (modal.contains(form)) setTimeout(closeModal, 2600);
    }).catch(function () {
      btn.disabled = false; btn.textContent = "Get Price List";
      msg.textContent = "Could not send. Please call 080-4588 8783 or message us on WhatsApp.";
    });
  });
})();
