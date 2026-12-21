/* Greetingz group cards (集體留言卡) — front end.
   Loaded after js/app.js on every occasion page. Modes, chosen by the link:
     (none)        organiser box under step 4: start a group card
     ?g=<id>       people signing; after the card is sent, a status page
     ?m=<id>#k=…   organiser's manage page (token stays in the # part)
     ?r=<recvId>   the recipient opens the card and reads every message
   Short links /g/<id>, /m/<id>, /r/<recvId> are forwarded here by
   functions/g|m|r. Everything user-written is shown with textContent. */
(function(){
"use strict";

var EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
var S = EN ? {
  boxTitle: "Sign it together: group card",
  boxText: "Pick the design and title above, then get one link for everyone to write in. Free, no sign-up.",
  boxBtn: "Start a group card",
  boxNote: "Group cards hold written messages and signatures. Photos are not included.",
  createTitle: "Start a group card",
  createDesc: "Uses the design and title you picked. People write in with one link; you send the finished card.",
  to: "Who is it for?", toPh: "e.g. Mary",
  organiser: "Your name (everyone will see it)", organiserPh: "e.g. Alex from IT",
  deadline: "Messages close at",
  deadlineNote: "After this, the card is ready to send. You can also finish early.",
  createBtn: "Create the card", cancel: "Cancel", close: "Close",
  includeMine: "Put the message and signature I wrote in step 3 on the card as the first message",
  mineAdded: "Your message from step 3 is on the card.",
  mineFailed: "Couldn't add your step 3 message. You can still add it from the invite link.",
  keepTitle: "Keep the manage link",
  keepNote: "This device remembers your card: find it again under My group cards at the top of the page or in step 4. To open it on another phone or computer, send the link to yourself.",
  emailSelf: "Email it to myself", waSelf: "WhatsApp it to myself",
  selfSubject: function(c){ return "Greetingz: manage link for " + c.to + "'s card"; },
  selfBody: function(c, man, inv){ return "Manage link (only for you):\n" + man + "\n\nInvite link (for everyone to sign):\n" + inv; },
  mineTitle: "My group cards", mineOrg: "Started by me", mineSigned: "Cards I signed",
  mineItem: function(to){ return to + "'s card"; }, mineManage: "Manage", mineOpen: "Open", mineCollecting: "Collecting messages",
  navMine: function(n){ return "My group cards (" + n + ")"; },
  writeMine: "Write or edit my own message", creating: "Creating…",
  createdTitle: "Your group card is ready",
  invite: "Invite link: for everyone to write in",
  inviteNote: "Paste it into a WhatsApp group, Teams or email. No sign-up needed.",
  manage: "Manage link: only for you",
  manageNote: "Use it to see progress, remove messages and finish the card. Don't share it. Without it you can't get back in, so keep it safe.",
  whatsapp: "Share on WhatsApp", copy: "Copy link", copied: "Copied", copyManage: "Copy manage link",
  openManage: "Open manage page",
  inviteText: function(c){ return "Let's sign a card for " + c.to + "! Write a few words here before " + c.when + ": "; },
  signHead: function(to){ return "Write a few words for " + to; },
  invitedBy: function(n){ return n + " invited you to sign this card"; },
  signedCount: function(n){ return n === 1 ? "1 message so far" : n + " messages so far"; },
  closes: function(w){ return "Closes " + w; },
  yourName: "Your name", namePh: "e.g. Ka Yan",
  yourMsg: "Your message", msgPh: "A few words for them…",
  post: "Add my message", posting: "Adding…", save: "Save changes",
  signNoteGroup: "No sign-up. Until the card closes you can edit your message on this device. They won't see anything before then.",
  posted: "Your message is on the card",
  postedNote: "You can still edit or remove it on this device until the card closes.",
  edit: "Edit my message", remove: "Remove my message", removeAsk: "Remove your message from the card?",
  sentTitle: function(to, w){ return "This card was sent to " + to + " on " + w; },
  sentBy: function(n, c){ return c + (c === 1 ? " person" : " people") + " signed, started by " + n; },
  theirReply: function(to){ return to + "'s reply"; },
  yourMsgInside: "Your message is inside",
  othersPrivate: "Only the recipient sees everyone's messages. This device remembers yours, so you can see it here.",
  noReplyYet: function(to){ return to + " hasn't replied yet. Check back later."; },
  makeOwn: "Make a card with Greetingz",
  manageTitle: function(to){ return to + "'s card"; },
  statusOpen: function(w){ return "Collecting messages · closes " + w; },
  statusDone: "Finished",
  countMsgs: "messages", countSigned: "with a handwritten signature",
  latest: "Messages", none: "No messages yet. Share the invite link to get started.",
  delMsg: function(n){ return "Remove " + n + "'s message"; }, delAsk: function(n){ return "Remove " + n + "'s message?"; },
  finish: "Finish, get the card link", finishAsk: "Finish now? Nobody will be able to add messages after this.",
  finishNote: "After finishing, no new messages are taken. You'll get a link to send to them yourself.",
  shareAgain: "Share the invite link again",
  recvLink: function(to){ return "Send the card to " + to; },
  recvText: function(c){ return "A card for you, " + c.to + "! Open it here: "; },
  waTo: function(to){ return "WhatsApp to " + to; },
  preview: "Preview what they'll see",
  tellAll: "Let everyone who signed know",
  tellAllNote: "Post it back in the same group. They tap the same invite link to see the card was sent and any reply.",
  tellAllText: function(c){ return "The card for " + c.to + " has been sent! Thanks, all " + c.count + " of you. Any reply will show here: "; },
  tellAllBtn: "WhatsApp everyone",
  replied: function(to){ return to + " replied to everyone"; },
  shareReply: "Share the reply",
  replyText: function(c){ return c.to + " replied to everyone! See it here: "; },
  deleteCard: "Delete the whole card", deleteAsk: "Delete this card and every message for good? This can't be undone.",
  deleted: "The card has been deleted.",
  recvHead: function(n){ return n === 1 ? "1 person wrote to you" : n + " people wrote to you"; },
  recvBy: function(n){ return "Started by " + n; },
  innerMsg: function(n){ return (n === 1 ? "1 person" : n + " people") + " wrote you a message. Scroll down to read them all."; },
  innerFrom: function(n){ return "From everyone, with " + n; },
  replyAll: "Reply to everyone", replyPh: "Thank everyone in a few words…",
  replyNote: "Everyone who signed can see your reply.",
  replySend: "Send reply", replyUpdate: "Update reply", replySaved: "Reply sent. Everyone who signed can see it.",
  signerInnerMsg: function(c){ return "Messages will appear here when the card is sent to " + c.to + "."; },
  notFound: "We can't find this card. It may have been deleted, or it's past the 12 months we keep cards.",
  notReady: "This card isn't ready yet. Messages are still being collected.",
  loading: "Loading the card…",
  err: {
    bad_to: "Please add who the card is for (up to 40 characters).",
    bad_title: "The card title is empty or too long. Change it in step 3 (up to 60 characters).",
    bad_organiser: "Please add your name (up to 40 characters).",
    bad_deadline: "Pick a closing time between 10 minutes and 60 days from now.",
    bad_name: "Please add your name (up to 40 characters).",
    bad_text: "Please write a message (up to 300 characters).",
    bad_sign: "That signature couldn't be saved. Clear it and sign again.",
    closed: "This card has closed, so messages can't be added or changed.",
    full: "This card is full (200 messages).",
    not_found: "We can't find this card.",
    bot_check: "Please try again.",
    not_configured: "Group cards aren't switched on yet.",
    network: "Couldn't connect. Check your connection and try again.",
    other: "Something went wrong. Please try again."
  }
} : {
  boxTitle: "一齊寫：集體留言卡",
  boxText: "揀好上面嘅卡款同標題，就可以開一條連結畀大家一齊留言。免費，唔使註冊。",
  boxBtn: "開集體留言卡",
  boxNote: "集體留言卡只收文字留言同親筆簽名，唔包括相片。",
  createTitle: "開集體留言卡",
  createDesc: "會用你揀好嘅卡款同標題。大家用同一條連結留言，寫完由你送出。",
  to: "收卡人（上款）", toPh: "例如：Mary",
  organiser: "發起人名（大家會見到）", organiserPh: "例如：阿明 @ IT 部",
  deadline: "截止留言時間",
  deadlineNote: "截止之後張卡就可以送出，你亦可以提早完成。",
  createBtn: "開卡", cancel: "取消", close: "關閉",
  includeMine: "將我喺第 3 步寫嘅祝福同簽名，放入張卡做第一段留言",
  mineAdded: "你喺第 3 步寫嘅祝福已經放咗入張卡。",
  mineFailed: "未能放入你喺第 3 步寫嘅祝福，可以之後用邀請連結再寫。",
  keepTitle: "記低管理連結",
  keepNote: "呢部機已經記住你張卡，下次喺頁頂或者第 4 步嘅「我嘅集體卡」就搵返。想喺第二部手機或者電腦打開，就將連結傳畀自己。",
  emailSelf: "Email 畀自己", waSelf: "WhatsApp 畀自己",
  selfSubject: function(c){ return "Greetingz：" + c.to + " 嘅集體卡管理連結"; },
  selfBody: function(c, man, inv){ return "管理連結（只畀你自己）：\n" + man + "\n\n邀請連結（畀大家留言）：\n" + inv; },
  mineTitle: "我嘅集體卡", mineOrg: "我開嘅卡", mineSigned: "我寫過留言嘅卡",
  mineItem: function(to){ return to + " 嘅卡"; }, mineManage: "管理", mineOpen: "打開", mineCollecting: "收集緊留言",
  navMine: function(n){ return "我嘅集體卡（" + n + "）"; },
  writeMine: "寫／改我自己嘅留言", creating: "開緊…",
  createdTitle: "集體留言卡開好喇",
  invite: "邀請連結：畀大家留言",
  inviteNote: "貼去 WhatsApp 群組、Teams 或者 email。收到嘅人唔使註冊就可以寫。",
  manage: "管理連結：只畀你自己",
  manageNote: "用嚟睇進度、刪留言同完成張卡。唔好分享出去。冇咗佢就入唔到管理頁，記得收好。",
  whatsapp: "WhatsApp 分享", copy: "複製連結", copied: "已複製", copyManage: "複製管理連結",
  openManage: "去管理頁",
  inviteText: function(c){ return "一齊寫張卡畀 " + c.to + "！" + c.when + " 前喺呢度留幾句："; },
  signHead: function(to){ return "為 " + to + " 寫幾句"; },
  invitedBy: function(n){ return n + " 邀請你一齊寫卡"; },
  signedCount: function(n){ return "已有 " + n + " 人留言"; },
  closes: function(w){ return w + " 截止"; },
  yourName: "你嘅名", namePh: "例如：Ka Yan",
  yourMsg: "留言", msgPh: "寫幾句祝福說話…",
  post: "貼上我嘅留言", posting: "貼緊…", save: "儲存修改",
  signNoteGroup: "唔使註冊。截止前喺同一部機可以改返自己嘅留言。截止之前收卡人睇唔到。",
  posted: "你嘅留言已經貼上張卡",
  postedNote: "截止之前，喺呢部機仲可以改或者刪除。",
  edit: "改我嘅留言", remove: "刪除我嘅留言", removeAsk: "確定要刪除你嘅留言？",
  sentTitle: function(to, w){ return "張卡已經喺 " + w + " 送咗畀 " + to; },
  sentBy: function(n, c){ return c + " 人一齊寫，由 " + n + " 發起"; },
  theirReply: function(to){ return to + " 嘅回覆"; },
  yourMsgInside: "你嘅留言都喺入面",
  othersPrivate: "其他人嘅留言只有收卡人睇到。呢部機記得你寫過，所以先見到自己嗰段。",
  noReplyYet: function(to){ return to + " 未回覆，遲啲再撳返呢條連結睇吓。"; },
  makeOwn: "用 Greetingz 為人整一張卡",
  manageTitle: function(to){ return to + " 嘅卡"; },
  statusOpen: function(w){ return "收集緊留言 · " + w + " 截止"; },
  statusDone: "已完成",
  countMsgs: "個留言", countSigned: "個有親筆簽名",
  latest: "留言", none: "未有留言。分享邀請連結，等大家開始寫。",
  delMsg: function(n){ return "刪除 " + n + " 嘅留言"; }, delAsk: function(n){ return "確定要刪除 " + n + " 嘅留言？"; },
  finish: "完成，攞收卡連結", finishAsk: "確定而家完成？完成之後就唔可以再加留言。",
  finishNote: "完成之後就唔再收新留言。你會攞到一條收卡連結，自己 WhatsApp 畀收卡人。",
  shareAgain: "再分享邀請連結",
  recvLink: function(to){ return "將收卡連結畀 " + to; },
  recvText: function(c){ return c.to + "，有張卡畀你！撳呢度打開："; },
  waTo: function(to){ return "WhatsApp 畀 " + to; },
  preview: "預覽收卡人會見到嘅卡",
  tellAll: "通知寫過留言嘅人",
  tellAllNote: "貼返落原本個群組。佢哋撳同一條邀請連結，就會見到張卡已經送出，同埋收卡人嘅回覆。",
  tellAllText: function(c){ return "張卡送咗畀 " + c.to + " 喇！多謝 " + c.count + " 位一齊寫。有回覆都會喺呢度見到："; },
  tellAllBtn: "WhatsApp 通知大家",
  replied: function(to){ return to + " 回覆咗大家"; },
  shareReply: "分享回覆畀大家",
  replyText: function(c){ return c.to + " 覆咗大家！喺呢度睇："; },
  deleteCard: "刪除成張卡", deleteAsk: "確定要永久刪除呢張卡同所有留言？刪除之後無法還原。",
  deleted: "張卡已經刪除。",
  recvHead: function(n){ return n + " 個人寫咗嘢畀你"; },
  recvBy: function(n){ return "由 " + n + " 發起"; },
  innerMsg: function(n){ return n + " 個人寫咗留言畀你，向下捲就睇到晒。"; },
  innerFrom: function(n){ return "大家敬上（由 " + n + " 發起）"; },
  replyAll: "回覆大家", replyPh: "寫幾句多謝大家…",
  replyNote: "所有寫過留言嘅人都會睇到你嘅回覆。",
  replySend: "送出回覆", replyUpdate: "更新回覆", replySaved: "回覆已經送出，所有寫過留言嘅人都睇到。",
  signerInnerMsg: function(c){ return "張卡送咗畀 " + c.to + " 之後，大家嘅留言會喺呢度出現。"; },
  notFound: "搵唔到呢張卡。可能已經刪除，或者已經過咗 12 個月嘅保存期。",
  notReady: "呢張卡仲未完成，大家仲寫緊留言。",
  loading: "載入緊張卡…",
  err: {
    bad_to: "請填收卡人（最多 40 個字）。",
    bad_title: "卡嘅標題空白或者太長，請喺第 3 步改（最多 60 個字）。",
    bad_organiser: "請填發起人名（最多 40 個字）。",
    bad_deadline: "截止時間要喺 10 分鐘之後、60 日之內。",
    bad_name: "請填你嘅名（最多 40 個字）。",
    bad_text: "請寫留言（最多 300 個字）。",
    bad_sign: "簽名儲存唔到，請清除再簽一次。",
    closed: "呢張卡已經截止，唔可以再加或者改留言。",
    full: "呢張卡已經滿咗（200 個留言）。",
    not_found: "搵唔到呢張卡。",
    bot_check: "請再試一次。",
    not_configured: "集體留言卡未開放。",
    network: "連唔到網絡，請檢查網絡再試。",
    other: "出咗啲問題，請再試一次。"
  }
};

/* ---------- small helpers ---------- */
function el(tag, attrs, kids){
  var n = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function(k){
    var v = attrs[k];
    if (v === null || v === undefined || v === false) return;
    if (k === "text") n.textContent = v;
    else if (k === "class") n.className = v;
    else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : v);
  });
  (kids || []).forEach(function(c){ if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
  return n;
}
function fmtWhen(iso){
  try {
    return new Intl.DateTimeFormat(EN ? "en-GB" : "zh-HK", { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(iso));
  } catch (e) { return new Date(iso).toLocaleString(); }
}
function errText(code){ return S.err[code] || S.err.other; }
function api(method, path, body, headers){
  var opt = { method: method, headers: Object.assign({}, headers || {}) };
  if (body !== undefined){ opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(body); }
  return fetch("/api/g" + path, opt).then(function(r){
    return r.json().catch(function(){ return {}; }).then(function(j){
      if (!r.ok) { var e = new Error(j.error || "other"); e.code = j.error || "other"; e.status = r.status; throw e; }
      return j;
    });
  }, function(){ var e = new Error("network"); e.code = "network"; throw e; });
}
function copyText(text, btn){
  function done(){ if (!btn) return; var old = btn.textContent; btn.textContent = S.copied; setTimeout(function(){ btn.textContent = old; }, 1600); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function(){ window.prompt("", text); });
  else window.prompt("", text);
}
function waUrl(text){ return "https://wa.me/?text=" + encodeURIComponent(text); }
var store = {
  read: function(){ try { return JSON.parse(localStorage.getItem("gz_group") || "{}"); } catch (e) { return {}; } },
  write: function(o){ try { localStorage.setItem("gz_group", JSON.stringify(o)); } catch (e) {} },
  get: function(kind, id){ var o = store.read(); return (o[kind] || {})[id] || null; },
  set: function(kind, id, v){ var o = store.read(); o[kind] = o[kind] || {}; if (v === null) delete o[kind][id]; else o[kind][id] = v; store.write(o); }
};
function link(kind, id){ return location.origin + "/" + kind + "/" + id; }

/* draw a saved signature into a small canvas */
function sigCanvas(strokes, colorKey, w, h){
  if (!strokes || !strokes.length) return null;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var c = el("canvas", { class: "gz-sig", "aria-hidden": "true" });
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
  c.style.maxWidth = w + "px";
  var ctx = c.getContext("2d");
  ctx.scale(dpr, dpr);
  window.GZ_API.drawSignature(ctx, w / 2, 3, w * 0.92, h - 6, null, w / 600, strokes, colorKey || "ink");
  return c;
}
function status(msg, kind){
  return el("p", { class: "gz-status" + (kind ? " " + kind : ""), role: kind === "error" ? "alert" : "status", text: msg || "" });
}
function setStatus(node, msg, kind){ node.textContent = msg || ""; node.className = "gz-status" + (kind ? " " + kind : ""); }

/* ---------- page modes ---------- */
var A, params = new URLSearchParams(location.search);
var panelEl, groupPanel;

function enterMode(name){
  document.body.classList.add("gz-mode", "gz-" + name);
  panelEl = document.querySelector("#editor .panel");
  groupPanel = el("div", { class: "gz-panel", id: "gzPanel" });
  panelEl.insertBefore(groupPanel, panelEl.firstChild);
  var hero = document.querySelector(".hero");
  if (hero) hero.classList.add("gz-hero-min");
  setTimeout(function(){ document.getElementById("editor").scrollIntoView({ block: "start" }); }, 50);
  return groupPanel;
}
function section(title, kids, cls){
  return el("section", { class: "step gz-step" + (cls ? " " + cls : "") }, [title ? el("h3", { text: title }) : null].concat(kids || []));
}
function showCard(card, inner){
  A.applyTemplate(card.tpl);
  A.state.sign = [];
  A.setTexts({ headline: card.title, to: card.to, message: inner.message, sender: inner.sender });
  A.setPage("cover", false);
}
function failView(panel, msg){
  panel.textContent = "";
  panel.appendChild(section(null, [el("p", { class: "gz-lead", text: msg }),
    el("a", { class: "btn wine", href: EN ? "/en/" : "/", text: S.makeOwn })]));
}

/* move the editor's signature pad (and its colour chips) into a form */
function borrowSignPad(target){
  var start = document.getElementById("signLabel"), end = document.getElementById("signColorChips");
  if (!start || !end) return;
  var nodes = [], n = start;
  while (n){ nodes.push(n); if (n === end) break; n = n.nextElementSibling; }
  nodes.forEach(function(x){
    if (x.tagName === "P" && x.classList.contains("music-note")) return;   /* editor-only note */
    target.appendChild(x);
  });
}

/* ---- organiser: start a group card (normal editor page) ---- */
function organiserBox(){
  var share = document.getElementById("shareStep");
  if (!share) return;
  var btn = el("button", { class: "btn wine", type: "button", text: S.boxBtn, onclick: openCreate });
  share.appendChild(el("div", { class: "gz-box" }, [
    el("h4", { text: S.boxTitle }), el("p", { text: S.boxText }), btn, el("p", { class: "gz-small", text: S.boxNote })
  ]));
  renderMine();
}
/* cards this device started or signed, so people can find them again.
   Each one is checked with the server first: cards that were deleted or
   have expired are dropped from this device's list, the rest get their
   recipient's name and current state. */
var mineRun = 0;
function renderMine(){
  var run = ++mineRun;
  var o = store.read(), admin = o.admin || {}, msgs = o.msg || {};
  var ids = Object.keys(admin).filter(function(id){ return admin[id] && admin[id].token; });
  Object.keys(msgs).forEach(function(id){ if (msgs[id] && ids.indexOf(id) < 0) ids.push(id); });
  ids = ids.slice(0, 30);
  if (!ids.length){ drawMine([], []); return; }
  Promise.all(ids.map(function(id){
    return api("GET", "/" + id).then(function(r){ return { id: id, card: r.card }; },
      function(err){ return { id: id, gone: err.status === 404 }; });
  })).then(function(res){
    if (run !== mineRun) return;
    var started = [], signed = [];
    res.forEach(function(x){
      if (x.gone){ store.set("admin", x.id, null); store.set("msg", x.id, null); return; }
      var a = store.get("admin", x.id), m = store.get("msg", x.id);
      if (x.card){
        if (a && a.to !== x.card.to){ a.to = x.card.to; store.set("admin", x.id, a); }
        if (m && m.to !== x.card.to){ m.to = x.card.to; store.set("msg", x.id, m); }
      }
      var info = { id: x.id, to: (x.card && x.card.to) || (a && a.to) || (m && m.to) || "…", card: x.card };
      if (a && a.token){ info.token = a.token; started.push(info); }
      else if (m) signed.push(info);
    });
    drawMine(started, signed);
  });
}
function drawMine(started, signed){
  var old = document.getElementById("gzMine"); if (old) old.remove();
  var oldNav = document.getElementById("gzMineNav"); if (oldNav) oldNav.remove();
  var total = started.length + signed.length;
  if (!total) return;
  function item(info, href, btnText){
    var state = info.card ? (info.card.status === "done" ? S.statusDone : S.mineCollecting) : "";
    return el("li", {}, [
      el("span", { class: "gz-mine-name" }, [S.mineItem(info.to), state ? el("small", { text: state }) : null]),
      el("a", { class: "btn", href: href, text: btnText })
    ]);
  }
  var box = el("div", { class: "gz-mine", id: "gzMine" }, [el("h4", { text: S.mineTitle })]);
  if (started.length){
    box.appendChild(el("p", { class: "gz-small", text: S.mineOrg }));
    box.appendChild(el("ul", {}, started.map(function(x){ return item(x, link("m", x.id) + "#k=" + x.token, S.mineManage); })));
  }
  if (signed.length){
    box.appendChild(el("p", { class: "gz-small", text: S.mineSigned }));
    box.appendChild(el("ul", {}, signed.map(function(x){ return item(x, link("g", x.id), S.mineOpen); })));
  }
  var share = document.getElementById("shareStep");
  if (share) share.appendChild(box);
  var nav = document.querySelector(".occ-nav"), lang = nav && nav.querySelector(".occ-lang");
  if (nav){
    var a = el("a", { id: "gzMineNav", class: "gz-mine-nav", href: "#gzMine", text: S.navMine(total) });
    a.addEventListener("click", function(e){ e.preventDefault(); box.scrollIntoView({ behavior: "smooth", block: "center" }); });
    nav.insertBefore(a, lang || null);
  }
}
function defaultDeadline(){
  var d = new Date(Date.now() + 3 * 86400000); d.setHours(17, 0, 0, 0);
  var p = function(x){ return String(x).padStart(2, "0"); };
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
}
function modal(titleText){
  var box = el("div", { class: "modal gz-modal" }), title = el("h3", { id: "gzModalTitle", text: titleText });
  var back = el("div", { class: "modal-backdrop open", role: "dialog", "aria-modal": "true", "aria-labelledby": "gzModalTitle" }, [box]);
  box.appendChild(title);
  function close(){ back.remove(); document.removeEventListener("keydown", onKey); }
  function onKey(e){ if (e.key === "Escape") close(); }
  back.addEventListener("click", function(e){ if (e.target === back) close(); });
  document.addEventListener("keydown", onKey);
  document.body.appendChild(back);
  return { box: box, close: close, title: title };
}
function field(labelText, input, note){
  var id = "gz" + Math.random().toString(36).slice(2, 8);
  input.id = id;
  return el("div", { class: "gz-field" }, [el("label", { class: "field", for: id, text: labelText }), input, note ? el("p", { class: "gz-small", text: note }) : null]);
}
function openCreate(){
  var m = modal(S.createTitle);
  var to = el("input", { type: "text", maxlength: "40", placeholder: S.toPh, autocomplete: "off" }); to.value = A.state.to || "";
  var org = el("input", { type: "text", maxlength: "40", placeholder: S.organiserPh, autocomplete: "name" });
  try { org.value = localStorage.getItem("gz_organiser") || ""; } catch (e) {}
  var dl = el("input", { type: "datetime-local" }); dl.value = defaultDeadline();
  var hasMine = !!(A.state.message || "").trim();
  var mineBox = el("input", { type: "checkbox", id: "gzIncludeMine" }); mineBox.checked = hasMine;
  var mineRow = hasMine ? el("label", { class: "gz-check", for: "gzIncludeMine" }, [mineBox, el("span", { text: S.includeMine })]) : null;
  var st = status("");
  var go = el("button", { class: "btn wine", type: "submit", text: S.createBtn });
  var form = el("form", { class: "gz-form", novalidate: true }, [
    el("p", { text: S.createDesc }),
    field(S.to, to), field(S.organiser, org), field(S.deadline, dl, S.deadlineNote), mineRow, st,
    el("div", { class: "modal-btns" }, [go, el("button", { class: "btn", type: "button", text: S.cancel, onclick: m.close })])
  ]);
  form.addEventListener("submit", function(e){
    e.preventDefault();
    go.disabled = true; go.textContent = S.creating; setStatus(st, "");
    var when = dl.value ? new Date(dl.value) : null;
    api("POST", "", {
      occasion: A.occasion, tpl: A.state.tpl, lang: EN ? "en" : "zh",
      to: to.value, title: A.state.headline, organiser: org.value,
      deadline: when && !isNaN(when) ? when.toISOString() : ""
    }).then(function(r){
      try { localStorage.setItem("gz_organiser", org.value.trim()); } catch (e) {}
      var c = { id: r.id, token: r.adminToken, to: to.value.trim(), when: fmtWhen(when.toISOString()) };
      store.set("admin", r.id, { token: r.adminToken, to: c.to, created: new Date().toISOString() });
      if (!(hasMine && mineBox.checked)){ showCreated(m, c, null); renderMine(); return; }
      api("POST", "/" + r.id + "/m", {
        name: org.value, text: [...A.state.message.trim()].slice(0, 300).join(""),
        sign: A.signHasInk() ? A.state.sign : null, signColor: A.state.signColor
      }).then(function(x){
        store.set("msg", r.id, { msgId: x.msgId, token: x.editToken, to: c.to });
        showCreated(m, c, S.mineAdded); renderMine();
      }, function(){ showCreated(m, c, S.mineFailed); renderMine(); });
    }, function(err){
      go.disabled = false; go.textContent = S.createBtn; setStatus(st, errText(err.code), "error");
    });
  });
  m.box.appendChild(form);
  (to.value ? org : to).focus();
}
function linkBox(text, url, buttons, cls){
  var code = el("div", { class: "gz-link", text: url.replace(/^https?:\/\//, "") });
  return el("div", { class: "gz-linkbox" + (cls ? " " + cls : "") }, [el("p", { text: text }), code, el("div", { class: "gz-btnrow" }, buttons)]);
}
function showCreated(m, c, mineNote){
  m.title.textContent = S.createdTitle;
  var inv = link("g", c.id), man = link("m", c.id) + "#k=" + c.token;
  while (m.box.childNodes.length > 1) m.box.removeChild(m.box.lastChild);
  var copy1 = el("button", { class: "btn", type: "button", text: S.copy }), copy2 = el("button", { class: "btn", type: "button", text: S.copyManage });
  copy1.addEventListener("click", function(){ copyText(inv, copy1); });
  copy2.addEventListener("click", function(){ copyText(man, copy2); });
  m.box.appendChild(el("h4", { class: "gz-h4", text: S.invite }));
  m.box.appendChild(linkBox(S.inviteNote, inv, [
    el("a", { class: "btn wine", href: waUrl(S.inviteText(c) + inv), target: "_blank", rel: "noopener", text: S.whatsapp }), copy1]));
  m.box.appendChild(el("h4", { class: "gz-h4", text: S.manage }));
  m.box.appendChild(linkBox(S.manageNote, man, [copy2, el("a", { class: "btn gold", href: man, text: S.openManage })], "gz-warn"));
  m.box.appendChild(el("h4", { class: "gz-h4", text: S.keepTitle }));
  m.box.appendChild(el("div", { class: "gz-linkbox" }, [el("p", { text: S.keepNote }), el("div", { class: "gz-btnrow" }, [
    el("a", { class: "btn", href: "mailto:?subject=" + encodeURIComponent(S.selfSubject(c)) + "&body=" + encodeURIComponent(S.selfBody(c, man, inv)), text: S.emailSelf }),
    el("a", { class: "btn", href: waUrl(S.selfBody(c, man, inv)), target: "_blank", rel: "noopener", text: S.waSelf })
  ])]));
  if (mineNote) m.box.insertBefore(el("p", { class: "gz-status ok", text: mineNote }), m.box.children[1]);
  m.box.appendChild(el("div", { class: "modal-btns" }, [el("button", { class: "btn", type: "button", text: S.close, onclick: m.close })]));
}

/* ---- people signing: ?g=<id> ---- */
function signMode(id){
  var panel = enterMode("sign");
  panel.appendChild(status(S.loading));
  api("GET", "/" + id).then(function(r){
    panel.textContent = "";
    var card = r.card;
    if (card.status === "done") return sentView(panel, card, r);
    showCard(card, { message: S.signerInnerMsg(card), sender: S.recvBy(card.organiser) });
    signForm(panel, card, r.count);
  }, function(err){
    if (err.status === 404) store.set("msg", id, null);
    failView(panel, err.status === 404 ? S.notFound : errText(err.code));
  });
}
function signForm(panel, card, count){
  var mine = store.get("msg", card.id), countPill;
  var head = section(S.signHead(card.to), [
    el("p", { class: "gz-lead", text: S.invitedBy(card.organiser) }),
    el("div", { class: "gz-pills" }, [countPill = el("span", { class: "gz-pill", text: S.signedCount(count) }), el("span", { class: "gz-pill", text: S.closes(fmtWhen(card.deadline)) })])
  ]);
  panel.appendChild(head);
  var name = el("input", { type: "text", maxlength: "40", placeholder: S.namePh, autocomplete: "name" });
  try { name.value = localStorage.getItem("gz_signer") || ""; } catch (e) {}
  var text = el("textarea", { maxlength: "300", rows: "4", placeholder: S.msgPh });
  var counter = el("span", { class: "gz-count", "aria-live": "polite", text: "0 / 300" });
  text.addEventListener("input", function(){ counter.textContent = [...text.value].length + " / 300"; });
  var padSlot = el("div", { class: "gz-padslot" });
  var st = status("");
  var go = el("button", { class: "btn wine gz-go", type: "submit", text: S.post });
  var form = el("form", { class: "gz-form", novalidate: true }, [
    field(S.yourName, name), field(S.yourMsg, text), counter, padSlot, st, go, el("p", { class: "gz-small", text: S.signNoteGroup })
  ]);
  var formSec = section(null, [form]);
  var doneSec = section(null, []);
  panel.appendChild(formSec); panel.appendChild(doneSec);
  borrowSignPad(padSlot);

  function showDone(){
    formSec.hidden = true; doneSec.hidden = false; doneSec.textContent = "";
    var st2 = status("");
    doneSec.appendChild(el("h3", { class: "gz-ok", text: S.posted }));
    doneSec.appendChild(el("p", { class: "gz-small", text: S.postedNote }));
    doneSec.appendChild(el("div", { class: "gz-btnrow" }, [
      el("button", { class: "btn", type: "button", text: S.edit, onclick: function(){ formSec.hidden = false; doneSec.hidden = true; go.textContent = S.save; name.focus(); } }),
      el("button", { class: "btn gz-danger", type: "button", text: S.remove, onclick: function(){
        if (!window.confirm(S.removeAsk)) return;
        api("DELETE", "/" + card.id + "/m/" + mine.msgId, undefined, { "X-Edit-Token": mine.token }).then(function(){
          store.set("msg", card.id, null); mine = null; countPill.textContent = S.signedCount(count = Math.max(0, count - 1));
          text.value = ""; A.state.sign = []; A.setPage("cover", false);
          formSec.hidden = false; doneSec.hidden = true; go.textContent = S.post;
        }, function(err){ setStatus(st2, errText(err.code), "error"); });
      } })
    ]));
    doneSec.appendChild(st2);
  }
  form.addEventListener("submit", function(e){
    e.preventDefault();
    go.disabled = true; var label = go.textContent; go.textContent = S.posting; setStatus(st, "");
    var body = { name: name.value, text: text.value, sign: A.signHasInk() ? A.state.sign : null, signColor: A.state.signColor };
    var req = mine ? api("PUT", "/" + card.id + "/m/" + mine.msgId, body, { "X-Edit-Token": mine.token })
                   : api("POST", "/" + card.id + "/m", body);
    req.then(function(r){
      if (!mine){ mine = { msgId: r.msgId, token: r.editToken, to: card.to }; store.set("msg", card.id, mine); countPill.textContent = S.signedCount(++count); }
      try { localStorage.setItem("gz_signer", name.value.trim()); } catch (e) {}
      go.disabled = false; go.textContent = S.save; showDone();
    }, function(err){ go.disabled = false; go.textContent = label; setStatus(st, errText(err.code), "error"); });
  });

  if (mine){
    api("GET", "/" + card.id + "/m/" + mine.msgId, undefined, { "X-Edit-Token": mine.token }).then(function(r){
      name.value = r.message.name; text.value = r.message.text; counter.textContent = [...text.value].length + " / 300";
      A.state.sign = r.message.sign || []; A.state.signColor = r.message.signColor || "ink";
      var chip = document.querySelector('[data-sign-color="' + A.state.signColor + '"]'); if (chip) chip.click();
      A.setPage("cover", false);
      go.textContent = S.save; showDone();
    }, function(){ store.set("msg", card.id, null); mine = null; doneSec.hidden = true; });
  } else doneSec.hidden = true;
}
function replyBlock(card, reply){
  if (!reply) return null;
  return el("div", { class: "gz-reply" }, [
    el("h4", { text: S.theirReply(card.to) }),
    el("p", { class: "gz-msgtext", text: reply.text || "" }),
    sigCanvas(reply.sign, reply.signColor, 180, 60),
    el("p", { class: "gz-small", text: fmtWhen(reply.at) })
  ]);
}
function msgCard(m, extra){
  return el("div", { class: "gz-note" }, [
    el("p", { class: "gz-msgtext", text: m.text }),
    sigCanvas(m.sign, m.signColor, 150, 50),
    el("p", { class: "gz-from", text: "— " + m.name }),
    extra || null
  ]);
}
function sentView(panel, card, r){
  showCard(card, { message: S.innerMsg(r.count), sender: S.innerFrom(card.organiser) });
  A.setPage("cover", false);
  var sec = section(S.sentTitle(card.to, fmtWhen(card.sentAt || card.deadline)), [el("p", { class: "gz-lead", text: S.sentBy(card.organiser, r.count) })]);
  sec.appendChild(r.reply ? replyBlock(card, r.reply) : el("p", { class: "gz-small", text: S.noReplyYet(card.to) }));
  panel.appendChild(sec);
  var mine = store.get("msg", card.id);
  if (mine){
    var own = section(S.yourMsgInside, []);
    panel.appendChild(own);
    api("GET", "/" + card.id + "/m/" + mine.msgId, undefined, { "X-Edit-Token": mine.token }).then(function(x){
      own.appendChild(msgCard(x.message)); own.appendChild(el("p", { class: "gz-small", text: S.othersPrivate }));
    }, function(){ own.remove(); });
  }
  panel.appendChild(section(null, [el("a", { class: "btn", href: EN ? "/en/" : "/", text: S.makeOwn })]));
}

/* ---- organiser manage page: ?m=<id>#k=<token> ---- */
function manageMode(id){
  var panel = enterMode("manage");
  var k = (location.hash.match(/k=([A-Za-z0-9]+)/) || [])[1];
  var saved = store.get("admin", id);
  if (k) store.set("admin", id, Object.assign({}, saved || {}, { token: k }));
  var token = k || (saved && saved.token);
  if (!token) return failView(panel, S.notFound);
  var H = { Authorization: "Bearer " + token };
  panel.appendChild(status(S.loading));
  function load(){
    api("GET", "/" + id + "/admin", undefined, H).then(function(r){ render(r); }, function(err){
      if (err.status === 404) store.set("admin", id, null);
      failView(panel, err.status === 404 ? S.notFound : errText(err.code));
    });
  }
  function render(r){
    var card = r.card, done = card.status === "done";
    panel.textContent = "";
    var keep = store.get("admin", id); if (keep && !keep.to){ keep.to = card.to; store.set("admin", id, keep); }
    showCard(card, done ? { message: S.innerMsg(r.count), sender: S.innerFrom(card.organiser) } : { message: S.signerInnerMsg(card), sender: S.recvBy(card.organiser) });
    var st = status("");
    var inv = link("g", card.id);
    var c = { to: card.to, when: fmtWhen(card.deadline), count: r.count };
    panel.appendChild(section(S.manageTitle(card.to), [
      el("span", { class: "gz-pill " + (done ? "gz-done" : "gz-open"), text: done ? S.statusDone : S.statusOpen(fmtWhen(card.deadline)) }),
      el("div", { class: "gz-stats" }, [
        el("div", {}, [el("strong", { text: String(r.count) }), el("span", { text: S.countMsgs })]),
        el("div", {}, [el("strong", { text: String(r.signedCount) }), el("span", { text: S.countSigned })])
      ])
    ]));
    if (done){
      var recv = link("r", card.recvId);
      var cp = el("button", { class: "btn", type: "button", text: S.copy });
      cp.addEventListener("click", function(){ copyText(recv, cp); });
      panel.appendChild(section(S.recvLink(card.to), [linkBox("", recv, [
        el("a", { class: "btn wine", href: waUrl(S.recvText(c) + recv), target: "_blank", rel: "noopener", text: S.waTo(card.to) }), cp,
        el("a", { class: "btn", href: recv, target: "_blank", rel: "noopener", text: S.preview })])]));
      panel.appendChild(section(S.tellAll, [el("p", { class: "gz-small", text: S.tellAllNote }),
        el("a", { class: "btn gz-dark", href: waUrl(S.tellAllText(c) + inv), target: "_blank", rel: "noopener", text: S.tellAllBtn })]));
      if (r.reply){
        panel.appendChild(section(S.replied(card.to), [replyBlock(card, r.reply),
          el("a", { class: "btn gold", href: waUrl(S.replyText(c) + inv), target: "_blank", rel: "noopener", text: S.shareReply })], "gz-replysec"));
      }
    } else {
      var cp2 = el("button", { class: "btn", type: "button", text: S.copy });
      cp2.addEventListener("click", function(){ copyText(inv, cp2); });
      var fin = el("button", { class: "btn wine gz-go", type: "button", text: S.finish, onclick: function(){
        if (!window.confirm(S.finishAsk)) return;
        fin.disabled = true;
        api("POST", "/" + id + "/admin/finish", undefined, H).then(load, function(err){ fin.disabled = false; setStatus(st, errText(err.code), "error"); });
      } });
      panel.appendChild(section(null, [fin, el("p", { class: "gz-small", text: S.finishNote }),
        el("a", { class: "btn gz-wide", href: inv, text: S.writeMine }),
        linkBox(S.shareAgain, inv, [el("a", { class: "btn gz-dark", href: waUrl(S.inviteText(c) + inv), target: "_blank", rel: "noopener", text: S.whatsapp }), cp2])]));
    }
    var list = section(S.latest, []);
    if (!r.messages.length) list.appendChild(el("p", { class: "gz-small", text: S.none }));
    r.messages.forEach(function(m){
      var del = el("button", { class: "gz-icon", type: "button", "aria-label": S.delMsg(m.name), title: S.delMsg(m.name) });
      del.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';
      del.addEventListener("click", function(){
        if (!window.confirm(S.delAsk(m.name))) return;
        api("DELETE", "/" + id + "/admin/m/" + m.id, undefined, H).then(load, function(err){ setStatus(st, errText(err.code), "error"); });
      });
      list.appendChild(msgCard(m, del));
    });
    panel.appendChild(list);
    panel.appendChild(st);
    panel.appendChild(section(null, [el("button", { class: "btn gz-danger", type: "button", text: S.deleteCard, onclick: function(){
      if (!window.confirm(S.deleteAsk)) return;
      api("DELETE", "/" + id + "/admin", undefined, H).then(function(){ store.set("admin", id, null); failView(panel, S.deleted); },
        function(err){ setStatus(st, errText(err.code), "error"); });
    } })]));
  }
  load();
}

/* ---- recipient: ?r=<recvId> ---- */
function recipientMode(rid){
  var panel = enterMode("recv");
  panel.appendChild(status(S.loading));
  api("GET", "/r/" + rid).then(function(r){
    panel.textContent = "";
    var card = r.card;
    showCard(card, { message: S.innerMsg(r.messages.length), sender: S.innerFrom(card.organiser) });
    var wall = el("div", { class: "gz-wall" });
    r.messages.forEach(function(m){ wall.appendChild(msgCard(m)); });
    panel.appendChild(section(S.recvHead(r.messages.length), [el("p", { class: "gz-lead", text: S.recvBy(card.organiser) }), wall]));

    var txt = el("textarea", { maxlength: "500", rows: "3", placeholder: S.replyPh });
    if (r.reply) txt.value = r.reply.text || "";
    var st = status("");
    var send = el("button", { class: "btn gold gz-go", type: "submit", text: r.reply ? S.replyUpdate : S.replySend });
    var form = el("form", { class: "gz-form", novalidate: true }, [field(S.replyAll, txt, S.replyNote), st, send]);
    form.addEventListener("submit", function(e){
      e.preventDefault(); send.disabled = true; setStatus(st, "");
      api("POST", "/r/" + rid + "/reply", { text: txt.value }).then(function(){
        send.disabled = false; send.textContent = S.replyUpdate; setStatus(st, S.replySaved, "ok");
      }, function(err){ send.disabled = false; setStatus(st, errText(err.code), "error"); });
    });
    panel.appendChild(section(null, [form], "gz-replysec"));
    panel.appendChild(section(null, [el("a", { class: "btn", href: EN ? "/en/" : "/", text: S.makeOwn })]));
  }, function(err){ failView(panel, err.status === 404 ? S.notReady + " " + S.notFound : errText(err.code)); });
}

function init(){
  A = window.GZ_API;
  if (!A) return;
  var g = params.get("g"), m = params.get("m"), r = params.get("r");
  if (g && /^[A-Za-z0-9]{10}$/.test(g)) signMode(g);
  else if (m && /^[A-Za-z0-9]{10}$/.test(m)) manageMode(m);
  else if (r && /^[A-Za-z0-9]{12}$/.test(r)) recipientMode(r);
  else organiserBox();
}
if (window.GZ_API) init(); else document.addEventListener("gz:ready", init);
})();
