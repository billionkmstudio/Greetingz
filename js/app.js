(function(){
"use strict";

/* ================= occasion + strings ================= */
/* Each page sets <html data-occasion="christmas|birthday|thankyou|..." lang="zh-Hant">.
   OCCASIONS (below the template lists) holds everything that differs per
   occasion; UI text lives in js/i18n.js and is read through t(). */
/* pages one folder down (e.g. /en/) set data-assets="../" */
var ASSET_BASE=document.documentElement.getAttribute("data-assets")||"";
var OCC_ID=document.documentElement.getAttribute("data-occasion")||"christmas";
var LANG=/^en/i.test(document.documentElement.getAttribute("lang")||"")?"en":"zh-HK";
var I18N=(window.GZ_I18N||{})[LANG]||{};
var tr; /* alias of t(): use inside callbacks whose parameter is also called t */
function t(key,vars){
  var occ=I18N[OCC_ID]||{}, common=I18N.common||{};
  var v=Object.prototype.hasOwnProperty.call(occ,key)?occ[key]:common[key];
  if (v===undefined) return key;
  if (typeof v!=="string") return v;
  return v.replace(/\{(\w+)\}/g,function(m,k){
    if (vars && Object.prototype.hasOwnProperty.call(vars,k)) return vars[k];
    if (Object.prototype.hasOwnProperty.call(occ,k)) return occ[k];
    return m;
  });
}
tr=t;

/* ================= templates ================= */
var TEMPLATES_XMAS = [
  /* ---- 節日插畫：小動物 / 水彩 / 故事書 ---- */
  { id:"wcTree",   name:t("tpl.wcTree"), group:"art", scene:"wcTree",   layout:"arch", font:"script", light:true,
    text:"#1e4a3a", sub:"#5c7a68", accent:"#b98a2f", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"pugStocking", name:t("tpl.pugStocking"), group:"art", scene:"pugStocking", layout:"arch", font:"script",
    text:"#f7e3b0", sub:"#ecd9b8", accent:"#e3b94e", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"highlandDawn", name:t("tpl.highlandDawn"), group:"art", scene:"highlandDawn", layout:"arch", font:"script", light:true,
    text:"#6b2f2a", sub:"#96755a", accent:"#b01e28", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"penguinsSlope", name:t("tpl.penguinsSlope"), group:"art", scene:"penguinsSlope", layout:"arch", font:"script",
    text:"#fff3da", sub:"#d9ecf7", accent:"#7fd4c1", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"polarBear", name:t("tpl.polarBear"), group:"art", scene:"polarBear", layout:"arch", font:"script",
    text:"#eaf6ff", sub:"#b8ecff", accent:"#7fd4c1", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"kittensGift", name:t("tpl.kittensGift"), group:"art", scene:"kittensGift", layout:"arch", font:"script",
    text:"#fdf3d8", sub:"#ffe3c2", accent:"#e3b94e", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"moonVillage", name:t("tpl.moonVillage"), group:"art", scene:"moonVillage", layout:"arch", font:"script",
    text:"#fff3d0", sub:"#ffe3c2", accent:"#e3b94e", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"gingerbread", name:t("tpl.gingerbread"),  group:"art", scene:"gingerbread", layout:"arch", font:"script",
    text:"#fdf3d8", sub:"#ffe3c2", accent:"#e3b94e", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"wcVillage", name:t("tpl.wcVillage"), group:"art", scene:"wcVillage", layout:"arch", font:"script", light:true,
    text:"#33506b", sub:"#6a8296", accent:"#b01e28", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  /* ---- 城市聖誕 ---- */
  { id:"londonCity", name:t("tpl.londonCity"), group:"city", scene:"londonCity", layout:"arch", font:"classic",
    text:"#fdf3d8", sub:"#ffe9b0", accent:"#e3b94e", deco:{snow:true,stars:true,baubles:false,ribbon:false} },
  { id:"londonThames", name:t("tpl.londonThames"), group:"city", scene:"londonThames", layout:"arch", font:"classic",
    text:"#fff6dd", sub:"#ffe3c2", accent:"#e3b94e", deco:{snow:true,stars:true,baubles:false,ribbon:false} },
  { id:"hongkong",   name:t("tpl.hongkong"),     group:"city", scene:"hongkong",   layout:"moon",     font:"classic",
    text:"#ffffff", sub:"#d9ecf7", accent:"#ffd166", deco:{snow:false,stars:true,baubles:false,ribbon:false} },
  { id:"hokkaido",   name:t("tpl.hokkaido"),   group:"city", scene:"hokkaido",   layout:"framed",   font:"classic",
    text:"#1d3a52", sub:"#4a6b84", accent:"#b01e28", deco:{snow:true,stars:false,baubles:false,ribbon:false} },
  { id:"tokyo",      name:t("tpl.tokyo"),     group:"city", scene:"tokyo",      layout:"arch",     font:"classic",
    text:"#fff3d0", sub:"#ffe3c2", accent:"#e9b949", deco:{snow:false,stars:true,baubles:false,ribbon:false} },
  { id:"shanghai",   name:t("tpl.shanghai"),     group:"city", scene:"shanghai",   layout:"moon",     font:"classic",
    text:"#ffffff", sub:"#ffe3d9", accent:"#ffd166", deco:{snow:false,stars:true,baubles:false,ribbon:false} },
  { id:"canada",     name:t("tpl.canada"),   group:"city", scene:"canada",     layout:"polaroid", font:"script",
    text:"#fdf6dd", sub:"#d9e9f2", accent:"#ffd166", deco:{snow:true,stars:true,baubles:false,ribbon:false} },
  { id:"australia",  name:t("tpl.australia"),     group:"city", scene:"australia",  layout:"framed",   font:"classic",
    text:"#ffffff", sub:"#e6f6fb", accent:"#ffd166", deco:{snow:false,stars:false,baubles:false,ribbon:false} },
  { id:"usa",        name:t("tpl.usa"),     group:"city", scene:"usa",        layout:"arch",     font:"classic",
    text:"#fdf3d8", sub:"#dbe7f5", accent:"#e3b94e", deco:{snow:true,stars:true,baubles:false,ribbon:false} }
];
/* ---- birthday covers ---- */
var BDAY_DECO={confetti:false,bunting:false,stars:false,ribbon:false};
var TEMPLATES_BDAY = [
  /* v1.7: painted illustrations (img/bd*.webp) with live overlays */
  { id:"bdPaperCake", name:t("tpl.bdPaperCake"), group:"anim", scene:"bdPaperCake", layout:"arch", font:"modern", animated:true,
    text:"#fff3d6", sub:"#ffd9a8", accent:"#f4c542", deco:BDAY_DECO, ageX:0.86, ageY:0.22 },
  { id:"bdFireworks", name:t("tpl.bdFireworks"), group:"anim", scene:"bdFireworksArt", layout:"arch", font:"classic", animated:true, stillT:2.2,
    text:"#fff4e0", sub:"#ffd9e4", accent:"#ffd166", deco:BDAY_DECO, ageX:0.5, ageY:0.88 },
  { id:"bdCupcake", name:t("tpl.bdCupcake"), group:"paint", scene:"bdCupcake", layout:"arch", font:"script", light:true, animated:true,
    text:"#b8893a", sub:"#c47a8a", accent:"#e8a0b0", deco:BDAY_DECO, ageX:0.85, ageY:0.20 },
  { id:"bdPuppy", name:t("tpl.bdPuppy"), group:"pets", scene:"bdPuppy", layout:"arch", font:"classic", light:true, animated:true,
    text:"#6b4f3a", sub:"#9a7b62", accent:"#c9a227", deco:BDAY_DECO, ageX:0.18, ageY:0.34 },
  { id:"bdSunCats", name:t("tpl.bdSunCats"), group:"pets", scene:"bdSunCats", layout:"arch", font:"script", light:true, animated:true,
    text:"#a9772a", sub:"#7d6046", accent:"#d9a441", deco:BDAY_DECO, ageX:0.85, ageY:0.31 },
  { id:"bdRoses", name:t("tpl.bdRoses"), group:"paint", scene:"bdRoses", layout:"arch", font:"classic", animated:true,
    text:"#f8ead0", sub:"#ecc9a0", accent:"#d9a86c", deco:BDAY_DECO, ageX:0.86, ageY:0.30 }
];

/* ---- thank-you covers (v1.8): paper-cut illustrations, img/ty*.webp ---- */
var TY_DECO={petals:false,hearts:false,stars:false,ribbon:false};
var TEMPLATES_TY = [
  { id:"tyBouquet", name:t("tpl.tyBouquet"), group:"floral", scene:"tyBouquet", layout:"arch", font:"script", animated:true,
    text:"#fdf0d2", sub:"#e6dcc0", accent:"#e3b45a", deco:TY_DECO },
  { id:"tyWreath", name:t("tpl.tyWreath"), group:"floral", scene:"tyWreath", layout:"arch", font:"script", light:true, animated:true, titleW:520,
    text:"#a85a68", sub:"#7d6a58", accent:"#c79a45", deco:TY_DECO },
  { id:"tyEnvelope", name:t("tpl.tyEnvelope"), group:"warm", scene:"tyEnvelope", layout:"arch", font:"classic", light:true, noHalo:true, animated:true,
    text:"#7a2431", sub:"#8d4340", accent:"#b0414e", deco:TY_DECO },
  { id:"tyTea", name:t("tpl.tyTea"), group:"warm", scene:"tyTea", layout:"arch", font:"script", light:true, noHalo:true, animated:true,
    text:"#a03a50", sub:"#8a5a3c", accent:"#c9506a", deco:TY_DECO },
  { id:"tyTeacher", name:t("tpl.tyTeacher"), group:"cute", scene:"tyTeacher", layout:"arch", font:"festive", light:true, noHalo:true, animated:true, titleW:700,
    text:"#fbfaf0", sub:"#dfeee2", accent:"#e0a93e", deco:TY_DECO },
  { id:"tyBear", name:t("tpl.tyBear"), group:"cute", scene:"tyBear", layout:"arch", font:"festive", light:true, animated:true,
    text:"#8a4a2c", sub:"#7a5a40", accent:"#d8894f", deco:TY_DECO },
  { id:"tyCitrus", name:t("tpl.tyCitrus"), group:"pop", scene:"tyCitrus", layout:"arch", font:"festive", light:true, noHalo:true, animated:true, titleW:400,
    text:"#1f3a63", sub:"#5a6a80", accent:"#f0a52a", deco:TY_DECO },
  { id:"tyTropical", name:t("tpl.tyTropical"), group:"pop", scene:"tyTropical", layout:"arch", font:"festive", light:true, noHalo:true, animated:true, titleW:390,
    text:"#c43d52", sub:"#2f7a52", accent:"#ff8a5c", deco:TY_DECO },
  { id:"tyDog", name:t("tpl.tyDog"), group:"cute", scene:"tyDog", layout:"arch", font:"festive", light:true, noHalo:true, animated:true, titleW:620,
    text:"#c4473f", sub:"#7a5a40", accent:"#4fb3d9", deco:TY_DECO }
];

/* ---- new year covers (v1.9): fireworks, lasers, countdown, img/ny*.webp ---- */
var NY_DECO={bursts:false,confetti:false,stars:false,streamers:false};
var TEMPLATES_NY = [
  { id:"nyHarbour", name:t("tpl.nyHarbour"), group:"fireworks", scene:"nyHarbour", layout:"arch", font:"classic", animated:true, stillT:2.0,
    text:"#fff4e0", sub:"#ffd9e4", accent:"#ffd166", deco:NY_DECO },
  { id:"nyRiver", name:t("tpl.nyRiver"), group:"fireworks", scene:"nyRiver", layout:"arch", font:"script", animated:true, stillT:2.1,
    text:"#fff1dc", sub:"#e3dcff", accent:"#ffcf6b", deco:NY_DECO },
  { id:"nyGold", name:t("tpl.nyGold"), group:"fireworks", scene:"nyGold", layout:"arch", font:"script", animated:true, stillT:1.5,
    text:"#f6d88f", sub:"#e9d6b0", accent:"#e8b85a", deco:NY_DECO },
  { id:"nyStage", name:t("tpl.nyStage"), group:"laser", scene:"nyStage", layout:"arch", font:"modern", animated:true, stillT:1.3,
    text:"#ffffff", sub:"#d6d0ff", accent:"#ff4fd8", deco:NY_DECO },
  { id:"nySynth", name:t("tpl.nySynth"), group:"laser", scene:"nySynth", layout:"arch", font:"modern", animated:true, stillT:1.2,
    text:"#fff3fb", sub:"#ffd0f0", accent:"#4fe3ff", deco:NY_DECO },
  { id:"nyTunnel", name:t("tpl.nyTunnel"), group:"laser", scene:"nyTunnel", layout:"arch", font:"classic", animated:true, stillT:1.6,
    text:"#ffffff", sub:"#ffd0f6", accent:"#3fe4ff", deco:NY_DECO },
  { id:"nyClock", name:t("tpl.nyClock"), group:"party", scene:"nyClock", layout:"arch", font:"classic", animated:true, stillT:10.35,
    text:"#fbe7b0", sub:"#e6dcc0", accent:"#f3cf7a", deco:NY_DECO },
  { id:"nyNeon", name:t("tpl.nyNeon"), group:"party", scene:"nyNeon", layout:"arch", font:"script", animated:true, stillT:3.0,
    text:"#fff1fb", sub:"#ffd0ec", accent:"#3fe4ff", deco:NY_DECO },
  { id:"nyBall", name:t("tpl.nyBall"), group:"party", scene:"nyBall", layout:"arch", font:"script", animated:true, stillT:1.6,
    text:"#fff6e6", sub:"#f0d8ff", accent:"#ffd166", deco:NY_DECO }
];

/* ---- lunar new year covers (v1.10): Year of the Goat 2027, img/cny*.webp ---- */
var CNY_DECO={lanterns:false,plum:false,clouds:false,coins:false};
var TEMPLATES_CNY = [
  { id:"cnyLanterns", name:t("tpl.cnyLanterns"), group:"festive", scene:"cnyLanterns", layout:"arch", font:"script", animated:true, stillT:1.2,
    text:"#ffe9b0", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyFu", name:t("tpl.cnyFu"), group:"festive", scene:"cnyFu", layout:"arch", font:"script", animated:true, stillT:1.0,
    text:"#ffe39a", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyPacket", name:t("tpl.cnyPacket"), group:"festive", scene:"cnyPacket", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.4,
    text:"#b3202a", sub:"#8a5a3c", accent:"#c9902e", deco:CNY_DECO },
  { id:"cnyGoldRam", name:t("tpl.cnyGoldRam"), group:"goats", scene:"cnyGoldRam", layout:"arch", font:"script", animated:true, stillT:1.1,
    text:"#f6d88f", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyGoldFlower", name:t("tpl.cnyGoldFlower"), group:"goats", scene:"cnyGoldFlower", layout:"arch", font:"script", animated:true, stillT:1.3,
    text:"#ffe39a", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyRedFlow", name:t("tpl.cnyRedFlow"), group:"goats", scene:"cnyRedFlow", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.2,
    text:"#c8161f", sub:"#8a4a3a", accent:"#ff6a3d", deco:CNY_DECO },
  { id:"cny2027", name:t("tpl.cny2027"), group:"goats", scene:"cny2027", layout:"arch", font:"script", animated:true, stillT:1.6,
    text:"#ffe39a", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyInk", name:t("tpl.cnyInk"), group:"goats", scene:"cnyInk", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.5,
    text:"#2a2522", sub:"#5c544c", accent:"#c0262d", deco:CNY_DECO },
  { id:"cnyWoolly", name:t("tpl.cnyWoolly"), group:"goats", scene:"cnyWoolly", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:0.7,
    text:"#c2414f", sub:"#5f7f4e", accent:"#e9b443", deco:CNY_DECO },
  { id:"cnyGoldGoat", name:t("tpl.cnyGoldGoat"), group:"goats", scene:"cnyGoldGoat", layout:"arch", font:"script", animated:true, stillT:1.2,
    text:"#f6d88f", sub:"#e9d6b0", accent:"#e8b85a", deco:CNY_DECO },
  { id:"cnyGoat", name:t("tpl.cnyGoat"), group:"goats", scene:"cnyGoat", layout:"arch", font:"script", animated:true, stillT:1.6,
    text:"#ffe9b0", sub:"#ffd9a8", accent:"#f2c55c", deco:CNY_DECO },
  { id:"cnyPlum", name:t("tpl.cnyPlum"), group:"art", scene:"cnyPlum", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:2.0,
    text:"#a3202c", sub:"#6e5444", accent:"#c42239", deco:CNY_DECO },
  { id:"cnyNight", name:t("tpl.cnyNight"), group:"art", scene:"cnyNight", layout:"arch", font:"script", animated:true, stillT:2.1,
    text:"#ffe9c0", sub:"#ffd0c4", accent:"#f2b544", deco:CNY_DECO }
];

/* ---- anniversary covers (v1.12): img/ann*.webp, original paper-cut / night / gold-foil art ---- */
var ANN_DECO={petals:false,hearts:false,stars:false,ribbon:false};
var TEMPLATES_ANN = [
  { id:"annRoseHeart", name:t("tpl.annRoseHeart"), group:"romance", scene:"annRoseHeart", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.4, titleW:440, noOrnament:true,
    text:"#a3173a", sub:"#7a4a52", accent:"#c9405e", deco:ANN_DECO },
  { id:"annRings", name:t("tpl.annRings"), group:"romance", scene:"annRings", layout:"arch", font:"script", animated:true, stillT:0.9,
    text:"#f8dd9a", sub:"#f3d6dc", accent:"#e8b85a", deco:ANN_DECO },
  { id:"annToast", name:t("tpl.annToast"), group:"romance", scene:"annToast", layout:"arch", font:"script", animated:true, stillT:1.3,
    text:"#ffe7b0", sub:"#f6dcc4", accent:"#f2c066", deco:ANN_DECO },
  { id:"annMoon", name:t("tpl.annMoon"), group:"story", scene:"annMoon", layout:"arch", font:"script", animated:true, stillT:2.6, ageX:0.2, ageY:0.3,
    text:"#fff1c8", sub:"#e3dcff", accent:"#f6d98a", deco:ANN_DECO },
  { id:"annBalloon", name:t("tpl.annBalloon"), group:"story", scene:"annBalloon", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.0, ageX:0.18, ageY:0.4,
    text:"#b3233f", sub:"#8a4a52", accent:"#e2546f", deco:ANN_DECO },
  { id:"annUmbrella", name:t("tpl.annUmbrella"), group:"story", scene:"annUmbrella", layout:"arch", font:"script", animated:true, stillT:1.1,
    text:"#fff2e0", sub:"#dfe6ff", accent:"#ff6a7e", deco:ANN_DECO },
  { id:"annLovebirds", name:t("tpl.annLovebirds"), group:"forever", scene:"annLovebirds", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.5,
    text:"#b3233f", sub:"#7a4a52", accent:"#d23a5a", deco:ANN_DECO },
  { id:"annGoldLeaf", name:t("tpl.annGoldLeaf"), group:"forever", scene:"annGoldLeaf", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.2, titleW:560,
    text:"#9a7024", sub:"#7a6a58", accent:"#c99a3e", deco:ANN_DECO },
  { id:"annTree", name:t("tpl.annTree"), group:"forever", scene:"annTree", layout:"arch", font:"script", light:true, noHalo:true, animated:true, stillT:1.8, ageX:0.83, ageY:0.79,
    text:"#a3173a", sub:"#4f6b44", accent:"#e2546f", deco:ANN_DECO }
];

/* ---- winter solstice posters (v1.17): img/dz*.webp, original 3D-rendered scenes.
   poster: the cover carries every word (title, To, message, sender, signature)
   so a single picture can be sent; see renderPoster. ---- */
var DZ_DECO={snow:false,stars:false,clouds:false,plum:false};
var TEMPLATES_DZ = [
  { id:"dzFamily", name:t("tpl.dzFamily"), group:"poster", scene:"dzFamily", layout:"arch", font:"script", light:true, animated:true, stillT:1.3,
    text:"#c4262b", sub:"#5a3324", accent:"#d98a2a", deco:DZ_DECO, poster:{ grad:["#e23b34","#c4262b","#a51a22"], y:0.108, bottom:0.425 } },
  { id:"dzRed", name:t("tpl.dzRed"), group:"poster", scene:"dzRed", layout:"arch", font:"script", animated:true, stillT:1.3,
    text:"#ffe39a", sub:"#fff0d2", accent:"#f2c55c", deco:DZ_DECO, poster:{ grad:["#fff3c4","#f3c65f","#d99a2f"], y:0.125, bottom:0.555 } },
  { id:"dzNight", name:t("tpl.dzNight"), group:"poster", scene:"dzNight", layout:"arch", font:"script", animated:true, stillT:1.3,
    text:"#ffe9b8", sub:"#f4f3ff", accent:"#f6cf7a", deco:DZ_DECO, poster:{ grad:["#fffbe6","#ffe3a0","#f0bb58"], y:0.12, bottom:0.54, shade:"8,20,52" } },
  { id:"dzTable", name:t("tpl.dzTable"), group:"poster", scene:"dzTable", layout:"arch", font:"script", light:true, animated:true, stillT:1.3,
    text:"#b3202a", sub:"#5a3324", accent:"#c98a2e", deco:DZ_DECO, poster:{ grad:["#d8323a","#b3202a","#8f131d"], y:0.108, bottom:0.44 } }
];

/* Everything that differs between occasions. To add one (e.g. Valentine's):
   add its templates + scenes, an entry here, a strings block in js/i18n.js,
   and a page shell like birthday.html with data-occasion set. */
var OCCASIONS={
  christmas:{
    templates:TEMPLATES_XMAS, defaultTpl:"wcTree",
    groups:[{ key:"city", title:t("groupCity") },{ key:"art", title:t("groupArt") }],
    showcase:[["hongkong",t("showHK")],["pugStocking"],["londonCity"]],
    presets:t("presets"),
    music:["jingle","wish","silent","deck","joy","tree","hark","godrest","none"], defaultMusic:"jingle",
    fx:[{key:"snow",label:t("fx.snow")},{key:"lights",label:t("fx.lights")},{key:"balloons",label:t("fx.balloons")},{key:"stars",label:t("fx.stars")}],
    fxOn:["snow"],
    deco:[{key:"snow",label:t("deco.snow")},{key:"stars",label:t("deco.stars")},{key:"baubles",label:t("deco.baubles")},{key:"ribbon",label:t("deco.ribbon")}],
    ageField:false, inkHead:"#7a1f2b", ink:"#1e3a2a", muted:"#55645a", particles:"snow"
  },
  birthday:{
    templates:TEMPLATES_BDAY, defaultTpl:"bdPaperCake",
    groups:[{ key:"anim", title:t("groupAnim") },{ key:"paint", title:t("groupPaint") },{ key:"pets", title:t("groupPets") }],
    showcase:[["bdCupcake"],["bdPaperCake"],["bdPuppy"]],
    presets:t("presets"),
    music:["bdayWarm","bdayParty","ode","twinkle","none"], defaultMusic:"bdayWarm",
    fx:[{key:"confetti",label:t("fx.confetti")},{key:"balloons",label:t("fx.balloons")},{key:"stars",label:t("fx.stars")},{key:"lights",label:t("fx.lights")}],
    fxOn:["confetti"],
    deco:[{key:"confetti",label:t("deco.confetti")},{key:"bunting",label:t("deco.bunting")},{key:"stars",label:t("deco.stars")},{key:"ribbon",label:t("deco.ribbon")}],
    ageField:true, flipBg:["#4a1650","#3a1240","#1f0823"], inkHead:"#a3245a", ink:"#3d1f33", muted:"#6e5566", particles:"confetti"
  },
  thankyou:{
    templates:TEMPLATES_TY, defaultTpl:"tyBouquet",
    groups:[{ key:"floral", title:t("groupFloral") },{ key:"warm", title:t("groupWarm") },{ key:"pop", title:t("groupPop") },{ key:"cute", title:t("groupCute") }],
    showcase:[["tyWreath"],["tyBouquet"],["tyBear"]],
    presets:t("presets"), msgPresets:t("msgPresets"),
    music:["canon","auld","jolly","ode","none"], defaultMusic:"canon",
    fx:[{key:"petals",label:t("fx.petals")},{key:"hearts",label:t("fx.hearts")},{key:"stars",label:t("fx.stars")},{key:"lights",label:t("fx.lights")}],
    fxOn:["petals"],
    deco:[{key:"petals",label:t("deco.petals")},{key:"hearts",label:t("deco.hearts")},{key:"stars",label:t("deco.stars")},{key:"ribbon",label:t("deco.ribbon")}],
    ageField:false, flipBg:["#1d5560","#143f49","#0a252c"], inkHead:"#a63c50", ink:"#2c4248", muted:"#566469", particles:"petals"
  },
  newyear:{
    templates:TEMPLATES_NY, defaultTpl:"nyHarbour",
    groups:[{ key:"fireworks", title:t("groupFireworks") },{ key:"laser", title:t("groupLaser") },{ key:"party", title:t("groupParty") }],
    showcase:[["nyGold"],["nyHarbour"],["nyStage"]],
    presets:t("presets"), msgPresets:t("msgPresets"),
    music:["auld","danube","ode","canon","none"], defaultMusic:"auld",
    fx:[{key:"fireworks",label:t("fx.fireworks")},{key:"lasers",label:t("fx.lasers")},{key:"confetti",label:t("fx.confetti")},{key:"stars",label:t("fx.stars")}],
    fxOn:["fireworks"],
    deco:[{key:"bursts",label:t("deco.bursts")},{key:"confetti",label:t("deco.confetti")},{key:"stars",label:t("deco.stars")},{key:"streamers",label:t("deco.streamers")}],
    ageField:false, flipBg:["#2a1d5c","#151338","#07061a"], inkHead:"#a3246e", ink:"#241f40", muted:"#625d7e", particles:"sparks"
  },
  cny:{
    templates:TEMPLATES_CNY, defaultTpl:"cnyLanterns",
    groups:[{ key:"goats", title:t("groupGoats") },{ key:"festive", title:t("groupFestive") },{ key:"art", title:t("groupPaperArt") }],
    showcase:[["cnyFu"],["cnyLanterns"],["cnyGoldFlower"]],
    presets:t("presets"), msgPresets:t("msgPresets"),
    music:["jasmine","jasmineFest","ode","canon","none"], defaultMusic:"jasmineFest",
    fx:[{key:"fireworks",label:t("fx.fireworks")},{key:"lanterns",label:t("fx.lanterns")},{key:"petals",label:t("fx.petals")},{key:"stars",label:t("fx.stars")}],
    fxOn:["lanterns"],
    deco:[{key:"lanterns",label:t("deco.lanterns")},{key:"plum",label:t("deco.plum")},{key:"clouds",label:t("deco.clouds")},{key:"coins",label:t("deco.coins")}],
    ageField:false, flipBg:["#a3141e","#7a0b14","#3a050a"], inkHead:"#b3202a", ink:"#3a1d14", muted:"#7a5a48", particles:"sparks"
  },
  solstice:{
    templates:TEMPLATES_DZ, defaultTpl:"dzFamily", poster:true, shareKind:"cover",
    groups:[{ key:"poster", title:t("groupPoster") }],
    showcase:[["dzNight"],["dzFamily"],["dzRed"]],
    presets:t("presets"), msgPresets:t("msgPresets"),
    music:["jasmine","canon","ode","none"], defaultMusic:"jasmine",
    fx:[{key:"snow",label:t("fx.snow")},{key:"lanterns",label:t("fx.lanterns")},{key:"petals",label:t("fx.petals")},{key:"stars",label:t("fx.stars")}],
    fxOn:["snow"],
    deco:[{key:"snow",label:t("deco.snow")},{key:"stars",label:t("deco.stars")},{key:"clouds",label:t("deco.clouds")},{key:"plum",label:t("deco.plum")}],
    ageField:false, flipBg:["#8f1a22","#5c0c14","#2a0408"], inkHead:"#b3202a", ink:"#3a1d14", muted:"#7a5a48", particles:"petals"
  },
  anniversary:{
    templates:TEMPLATES_ANN, defaultTpl:"annRoseHeart",
    groups:[{ key:"romance", title:t("groupRomance") },{ key:"story", title:t("groupStory") },{ key:"forever", title:t("groupForever") }],
    showcase:[["annRings"],["annRoseHeart"],["annMoon"]],
    presets:t("presets"), msgPresets:t("msgPresets"),
    music:["bridal","canon","auld","ode","none"], defaultMusic:"canon",
    fx:[{key:"petals",label:t("fx.petals")},{key:"hearts",label:t("fx.hearts")},{key:"stars",label:t("fx.stars")},{key:"lights",label:t("fx.lights")}],
    fxOn:["petals"],
    deco:[{key:"petals",label:t("deco.petals")},{key:"hearts",label:t("deco.hearts")},{key:"stars",label:t("deco.stars")},{key:"ribbon",label:t("deco.ribbon")}],
    ageField:true, flipBg:["#7a1f3d","#5a1430","#2a0716"], inkHead:"#a3173a", ink:"#3a1f2a", muted:"#7a5a64", particles:"petals"
  }
};
var OCC=OCCASIONS[OCC_ID]||OCCASIONS.christmas;
var TEMPLATES=OCC.templates;
var APP_VERSION="1.18.0";
document.getElementById("app").innerHTML=window.GZ_shellHTML(t,{
  fx:OCC.fx, deco:OCC.deco, ageField:OCC.ageField, msgPresets:OCC.msgPresets, version:APP_VERSION, privacyHref:ASSET_BASE+"privacy.html" });

var LAYOUT_SIZE = {
  arch:[1000,1400], wreath:[1000,1400], framed:[1000,1400], polaroid:[1000,1400],
  moon:[1000,1400], collage:[1000,1400], split:[1400,1000], postcard:[1400,1000]
};
var PRESETS = OCC.presets;

function copyDeco(d){ var o={}; OCC.deco.forEach(function(k){ o[k.key]=!!(d&&d[k.key]); }); return o; }
var state = {
  tpl:OCC.defaultTpl, font:"script",
  headline:t("defaultHeadline"),
  message:t("defaultMessage"),
  sender:t("defaultSender"),
  to:"",
  sign:[], signColor:"ink",
  age:"",
  deco:copyDeco(null),
  photos:[], transforms:[freshT(),freshT(),freshT()], activeSlot:0,
  page:"cover", music:OCC.defaultMusic, videoLen:15,
  fx:(function(){ var o={}; OCC.fx.forEach(function(f){ o[f.key]=OCC.fxOn.indexOf(f.key)>=0; }); return o; })()
};
(function(){ var d=TEMPLATES.filter(function(x){ return x.id===state.tpl; })[0]||TEMPLATES[0];
  state.tpl=d.id; state.font=d.font; state.deco=copyDeco(d.deco); })();
function freshT(){ return { ox:0, oy:0, zoom:1, rot:0 }; }
function tplDef(id){ for (var i=0;i<TEMPLATES.length;i++) if (TEMPLATES[i].id===(id||state.tpl)) return TEMPLATES[i]; return TEMPLATES[0]; }

/* ================= helpers ================= */
function mulberry(seed){ return function(){ seed|=0; seed=seed+0x6D2B79F5|0; var t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function rr(ctx,x,y,w,h,r){ r=Math.min(r,w/2,h/2); ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function circ(ctx,x,y,r){ ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); }
function glow(ctx,x,y,r,color,alpha){
  var g=ctx.createRadialGradient(x,y,1,x,y,r);
  g.addColorStop(0,color); g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.save(); ctx.globalAlpha=alpha; ctx.fillStyle=g; circ(ctx,x,y,r); ctx.restore();
}
function headlineFont(size){
  if (state.font==="script" && OCC.poster) return size+"px 'Great Vibes','Yuji Boku','LXGW WenKai TC',cursive";
  if (state.font==="script") return size+"px 'Great Vibes','Ma Shan Zheng',cursive";
  if (state.font==="modern") return "900 "+size+"px 'Noto Sans TC',sans-serif";
  if (state.font==="festive") return "700 "+size+"px 'Mountains of Christmas','LXGW WenKai TC',cursive";
  return "600 "+size+"px 'Cormorant Garamond','Noto Serif TC',serif";
}
function bodyFont(size,weight){ return (weight||500)+" "+size+"px 'Noto Sans TC',sans-serif"; }
/* Self-hosted fonts are split into unicode-range slices, so a canvas can be
   drawn before the slice for a newly typed character has arrived. After each
   redraw, ask for the slices this card's text needs and redraw once they land. */
var fontWaitKey="";
function ensureCanvasFonts(){
  if (!document.fonts || !document.fonts.load) return;
  var names=TEMPLATES.map(function(t){ return t.name; }).join("");
  var text=(state.headline||"")+(state.to||"")+"：，"+(state.message||"")+(state.sender||"")+names+t("wish")+t("ageUnit")+"·25 0123456789";
  var saved=state.font, specs=[];
  ["script","modern","classic","festive"].forEach(function(f){ state.font=f; specs.push(headlineFont(60)); });
  state.font=saved;
  if (OCC.poster) specs.push(posterFont(40));
  specs.push(bodyFont(39,500),bodyFont(39,700),bodyFont(34,900));
  var missing=specs.filter(function(sp){ try{ return !document.fonts.check(sp,text); }catch(e){ return false; } });
  if (!missing.length){ fontWaitKey=""; return; }
  var key=missing.join("|")+text;
  if (key===fontWaitKey) return;
  fontWaitKey=key;
  Promise.all(missing.map(function(sp){ return document.fonts.load(sp,text); }))
    .then(function(){ buildShowcase(); buildTplGrid(); redraw(); })
    .catch(function(){});
}
function sparkle(ctx,x,y,r,color,alpha){
  ctx.save(); ctx.translate(x,y); ctx.globalAlpha=alpha; ctx.fillStyle=color;
  ctx.beginPath();
  ctx.moveTo(0,-r); ctx.quadraticCurveTo(0,0,r,0); ctx.quadraticCurveTo(0,0,0,r);
  ctx.quadraticCurveTo(0,0,-r,0); ctx.quadraticCurveTo(0,0,0,-r);
  ctx.fill(); ctx.restore();
}
function snowflake(ctx,x,y,r,alpha,color){
  ctx.save(); ctx.translate(x,y);
  ctx.strokeStyle=color||("rgba(255,255,255,"+alpha+")");
  if (color) ctx.globalAlpha=alpha;
  ctx.lineWidth=Math.max(1,r*0.13); ctx.lineCap="round";
  for (var i=0;i<6;i++){
    ctx.save(); ctx.rotate(i*Math.PI/3);
    ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-r);
    ctx.moveTo(0,-r*0.55); ctx.lineTo(-r*0.3,-r*0.82);
    ctx.moveTo(0,-r*0.55); ctx.lineTo(r*0.3,-r*0.82);
    ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function bow(ctx,x,y,s,main,dark){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle=main||"#a31621"; ctx.strokeStyle=dark||"#e3b94e"; ctx.lineWidth=2.2*s;
  [-1,1].forEach(function(dir){
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(dir*48*s,-36*s,dir*80*s,-24*s,dir*74*s,2*s);
    ctx.bezierCurveTo(dir*68*s,28*s,dir*30*s,26*s,0,7*s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(dir*9*s,11*s); ctx.lineTo(dir*42*s,68*s); ctx.lineTo(dir*21*s,61*s);
    ctx.lineTo(dir*5*s,80*s); ctx.lineTo(-dir*2*s,17*s);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  ctx.fillStyle=dark==="#e3b94e"?"#8c1220":main;
  circ(ctx,0,2*s,13*s); ctx.stroke();
  ctx.restore();
}
/* layered pine with drooping branches */
function pine(ctx,x,baseY,h,color,snow){
  var tiers=5, i, t, tw, ty;
  ctx.fillStyle="#4a2f18";
  ctx.fillRect(x-h*0.025,baseY-h*0.06,h*0.05,h*0.07);
  for (i=0;i<tiers;i++){
    t=i/(tiers-1);
    tw=h*0.46*(1-t*0.68);
    ty=baseY-h*0.05-t*h*0.72;
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.moveTo(x,ty-h*0.30);
    ctx.bezierCurveTo(x+tw*0.28,ty-h*0.14,x+tw*0.52,ty-h*0.02,x+tw/2,ty+h*0.035);
    ctx.bezierCurveTo(x+tw*0.30,ty+h*0.005,x+tw*0.16,ty+h*0.02,x,ty+h*0.01);
    ctx.bezierCurveTo(x-tw*0.16,ty+h*0.02,x-tw*0.30,ty+h*0.005,x-tw/2,ty+h*0.035);
    ctx.bezierCurveTo(x-tw*0.52,ty-h*0.02,x-tw*0.28,ty-h*0.14,x,ty-h*0.30);
    ctx.fill();
    if (snow){
      ctx.strokeStyle="rgba(255,255,255,0.55)"; ctx.lineWidth=h*0.012; ctx.lineCap="round";
      ctx.beginPath();
      ctx.moveTo(x-tw*0.34,ty-h*0.055);
      ctx.quadraticCurveTo(x,ty-h*0.16,x+tw*0.34,ty-h*0.055);
      ctx.stroke();
    }
  }
}
function decoratedTree(ctx,x,baseY,h,seed){
  pine(ctx,x,baseY,h,"#14532d",false);
  pine(ctx,x,baseY,h*0.985,"rgba(31,107,64,0.55)",false);
  var rnd=mulberry(seed), cols=["#ffd166","#e05260","#f2c14e","#8ecae6","#ffffff"], i;
  /* garland swags */
  ctx.strokeStyle="rgba(227,185,78,0.9)"; ctx.lineWidth=h*0.008;
  for (i=0;i<4;i++){
    var gy=baseY-h*(0.24+i*0.18), gw=h*0.40*(1-i*0.19);
    ctx.beginPath(); ctx.moveTo(x-gw/2,gy);
    ctx.quadraticCurveTo(x,gy+h*0.075,x+gw/2,gy); ctx.stroke();
  }
  for (i=0;i<54;i++){
    var t=rnd(), by=baseY-h*0.10-t*h*0.78, spread=h*0.42*(1-t*0.72)/2;
    var bx=x+(rnd()*2-1)*spread*0.92;
    var c=cols[i%cols.length];
    glow(ctx,bx,by,h*0.045,c,0.5);
    ctx.fillStyle=c; circ(ctx,bx,by,h*(0.011+rnd()*0.008));
  }
  sparkle(ctx,x,baseY-h*1.005,h*0.055,"#ffd166",1);
  glow(ctx,x,baseY-h*1.005,h*0.11,"#ffd166",0.55);
}
function gift(ctx,x,y,w,h,box,ribbon){
  ctx.save();
  ctx.shadowColor="rgba(0,0,0,0.3)"; ctx.shadowBlur=w*0.08; ctx.shadowOffsetY=w*0.04;
  ctx.fillStyle=box; ctx.fillRect(x,y,w,h);
  ctx.shadowColor="transparent";
  ctx.fillStyle=ribbon;
  ctx.fillRect(x+w*0.44,y,w*0.12,h);
  ctx.fillRect(x,y+h*0.0,w,h*0.14);
  ctx.strokeStyle=ribbon; ctx.lineWidth=w*0.05;
  [-1,1].forEach(function(d){
    ctx.beginPath();
    ctx.ellipse(x+w/2+d*w*0.14,y-h*0.05,w*0.15,h*0.11,d*0.6,0,Math.PI*2);
    ctx.stroke();
  });
  ctx.restore();
}
function house(ctx,x,baseY,w,h,wall,roof,u,seed){
  var rnd=mulberry(seed);
  ctx.fillStyle=wall; ctx.fillRect(x,baseY-h,w,h);
  ctx.fillStyle=roof;
  ctx.beginPath();
  ctx.moveTo(x-w*0.09,baseY-h); ctx.lineTo(x+w/2,baseY-h-h*0.52); ctx.lineTo(x+w*1.09,baseY-h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.92)"; ctx.lineWidth=7*u; ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(x-w*0.07,baseY-h-h*0.02); ctx.lineTo(x+w/2,baseY-h-h*0.52); ctx.lineTo(x+w*1.07,baseY-h-h*0.02);
  ctx.stroke();
  /* chimney + smoke */
  ctx.fillStyle="#5a4038"; ctx.fillRect(x+w*0.70,baseY-h-h*0.46,w*0.13,h*0.34);
  ctx.fillStyle="rgba(255,255,255,0.75)";
  for (var i=0;i<3;i++) circ(ctx,x+w*0.76+i*10*u,baseY-h-h*0.52-i*20*u,(9+i*5)*u);
  /* lit windows */
  var wins=[[0.14,0.22],[0.62,0.22],[0.14,0.58],[0.62,0.58]];
  wins.forEach(function(p,idx){
    var wx=x+w*p[0], wy=baseY-h+h*p[1], ww=w*0.24, wh=h*0.26;
    if (idx===3 && rnd()>0.4){ /* door */
      ctx.fillStyle="#3d2417"; rr(ctx,wx,wy-h*0.04,ww,wh+h*0.12,ww*0.4); ctx.fill();
      ctx.strokeStyle="#2e7d4f"; ctx.lineWidth=5*u;
      ctx.beginPath(); ctx.arc(wx+ww/2,wy+wh*0.28,ww*0.3,0,Math.PI*2); ctx.stroke();
      ctx.fillStyle="#c0392b"; circ(ctx,wx+ww/2,wy+wh*0.28+ww*0.3,4.5*u);
      return;
    }
    glow(ctx,wx+ww/2,wy+wh/2,ww*1.15,"#ffca7a",0.55);
    ctx.fillStyle="#ffd98a"; ctx.fillRect(wx,wy,ww,wh);
    ctx.strokeStyle="#4a2f18"; ctx.lineWidth=3.4*u;
    ctx.strokeRect(wx,wy,ww,wh);
    ctx.beginPath();
    ctx.moveTo(wx+ww/2,wy); ctx.lineTo(wx+ww/2,wy+wh);
    ctx.moveTo(wx,wy+wh/2); ctx.lineTo(wx+ww,wy+wh/2);
    ctx.stroke();
  });
}
function lamppost(ctx,x,baseY,h,u){
  glow(ctx,x,baseY-h,h*0.34,"#ffd98a",0.65);
  ctx.strokeStyle="#101820"; ctx.lineWidth=7*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x,baseY); ctx.lineTo(x,baseY-h); ctx.stroke();
  ctx.lineWidth=4*u;
  ctx.beginPath(); ctx.moveTo(x-16*u,baseY); ctx.lineTo(x+16*u,baseY); ctx.stroke();
  ctx.fillStyle="#ffe9b0";
  ctx.beginPath();
  ctx.moveTo(x-17*u,baseY-h+34*u); ctx.lineTo(x-11*u,baseY-h-6*u);
  ctx.lineTo(x+11*u,baseY-h-6*u); ctx.lineTo(x+17*u,baseY-h+34*u);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#101820"; ctx.lineWidth=3.4*u; ctx.stroke();
  ctx.fillStyle="#101820";
  ctx.beginPath(); ctx.moveTo(x-22*u,baseY-h-4*u); ctx.lineTo(x,baseY-h-30*u); ctx.lineTo(x+22*u,baseY-h-4*u); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.9)";
  ctx.beginPath(); ctx.moveTo(x-22*u,baseY-h-4*u); ctx.lineTo(x,baseY-h-30*u); ctx.lineTo(x+22*u,baseY-h-4*u);
  ctx.lineTo(x+13*u,baseY-h-4*u); ctx.lineTo(x,baseY-h-19*u); ctx.lineTo(x-13*u,baseY-h-4*u);
  ctx.closePath(); ctx.fill();
  /* holly sprig */
  ctx.fillStyle="#2e7d4f";
  ctx.save(); ctx.translate(x,baseY-h+58*u);
  [-0.7,0,0.7].forEach(function(a){
    ctx.save(); ctx.rotate(a);
    ctx.beginPath(); ctx.ellipse(0,-15*u,7*u,16*u,0,0,Math.PI*2); ctx.fill(); ctx.restore();
  });
  ctx.fillStyle="#c0392b"; circ(ctx,-6*u,2*u,5*u); circ(ctx,6*u,2*u,5*u); circ(ctx,0,9*u,5*u);
  ctx.restore();
}
function wreathRing(ctx,cx,cy,r,u,seed){
  var rnd=mulberry(seed), i, a;
  ctx.strokeStyle="rgba(90,60,25,0.55)"; ctx.lineWidth=r*0.16;
  ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.stroke();
  var greens=["#1d5c38","#26734a","#17452c","#2e8b57","#1a4d30"];
  for (i=0;i<150;i++){
    a=(i/150)*Math.PI*2+(rnd()-0.5)*0.06;
    var rr2=r+(rnd()-0.5)*r*0.17;
    var lx=cx+Math.cos(a)*rr2, ly=cy+Math.sin(a)*rr2;
    ctx.save(); ctx.translate(lx,ly); ctx.rotate(a+Math.PI/2+(rnd()-0.5)*0.9);
    ctx.fillStyle=greens[i%greens.length];
    ctx.beginPath(); ctx.ellipse(0,0,r*0.035,r*0.105,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  for (i=0;i<26;i++){
    a=rnd()*Math.PI*2;
    var bx=cx+Math.cos(a)*r, by=cy+Math.sin(a)*r;
    ctx.fillStyle="#b01e28";
    circ(ctx,bx,by,8*u); circ(ctx,bx+13*u,by+7*u,6.5*u); circ(ctx,bx-11*u,by+9*u,6*u);
    ctx.fillStyle="rgba(255,255,255,0.65)"; circ(ctx,bx-2.5*u,by-2.5*u,2.4*u);
  }
  for (i=0;i<18;i++){
    a=rnd()*Math.PI*2;
    ctx.fillStyle="#e3b94e";
    circ(ctx,cx+Math.cos(a)*r,cy+Math.sin(a)*r,5.5*u);
  }
}
function goldFrame(ctx,W,H,u,color,inset){
  ctx.strokeStyle=color; ctx.lineWidth=3*u;
  ctx.strokeRect(inset,inset,W-inset*2,H-inset*2);
  ctx.lineWidth=1.2*u;
  ctx.strokeRect(inset+11*u,inset+11*u,W-(inset+11*u)*2,H-(inset+11*u)*2);
  [[inset,inset,1,1],[W-inset,inset,-1,1],[inset,H-inset,1,-1],[W-inset,H-inset,-1,-1]].forEach(function(c){
    ctx.save(); ctx.translate(c[0],c[1]); ctx.scale(c[2],c[3]); ctx.fillStyle=color;
    circ(ctx,0,0,7*u);
    ctx.beginPath(); ctx.moveTo(17*u,0); ctx.lineTo(48*u,0); ctx.lineTo(17*u,10*u); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0,17*u); ctx.lineTo(0,48*u); ctx.lineTo(10*u,17*u); ctx.closePath(); ctx.fill();
    ctx.restore();
  });
}
function starField(ctx,W,H,u,seed,n,ymax){
  var rnd=mulberry(seed);
  ctx.fillStyle="#ffffff";
  for (var i=0;i<n;i++){
    ctx.globalAlpha=0.25+rnd()*0.75;
    circ(ctx,rnd()*W,rnd()*H*(ymax||0.75),(0.8+rnd()*1.9)*u);
  }
  ctx.globalAlpha=1;
}
function moon(ctx,x,y,r,u){
  glow(ctx,x,y,r*3.4,"#fff2c4",0.6);
  ctx.fillStyle="#fff6d6"; circ(ctx,x,y,r);
  ctx.fillStyle="rgba(230,218,185,0.55)";
  circ(ctx,x-r*0.32,y-r*0.2,r*0.2); circ(ctx,x+r*0.3,y+r*0.32,r*0.15); circ(ctx,x+r*0.12,y-r*0.45,r*0.11);
}
function snowGround(ctx,W,H,u,top,color){
  ctx.fillStyle=color||"#eaf3ff";
  ctx.beginPath();
  ctx.moveTo(0,H); ctx.lineTo(0,top+40*u);
  ctx.quadraticCurveTo(W*0.28,top-30*u,W*0.55,top+22*u);
  ctx.quadraticCurveTo(W*0.82,top+62*u,W,top+6*u);
  ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
}
function reindeer(ctx,x,baseY,s,color){
  /* elegant standing silhouette, facing left */
  ctx.save(); ctx.translate(x,baseY); ctx.scale(s,s); ctx.fillStyle=color; ctx.strokeStyle=color;
  ctx.beginPath(); /* body */
  ctx.moveTo(-88,-118);
  ctx.bezierCurveTo(-70,-142,-10,-150,42,-142);
  ctx.bezierCurveTo(78,-136,92,-118,88,-96);
  ctx.bezierCurveTo(84,-74,50,-64,2,-64);
  ctx.bezierCurveTo(-46,-64,-82,-76,-88,-98);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); /* neck + head */
  ctx.moveTo(-78,-128);
  ctx.bezierCurveTo(-98,-158,-104,-178,-100,-196);
  ctx.lineTo(-128,-188); ctx.lineTo(-136,-172);
  ctx.bezierCurveTo(-118,-162,-104,-152,-92,-138);
  ctx.bezierCurveTo(-80,-112,-74,-92,-72,-74);
  ctx.lineTo(-44,-78);
  ctx.bezierCurveTo(-52,-102,-62,-118,-78,-128);
  ctx.closePath(); ctx.fill();
  /* legs */
  [[-66,0],[-44,6],[52,4],[74,-2]].forEach(function(p){
    ctx.beginPath();
    ctx.moveTo(p[0]-8,-76); ctx.lineTo(p[0]+8,-76);
    ctx.lineTo(p[0]+p[1]+4,-4); ctx.lineTo(p[0]+p[1]-5,-4);
    ctx.closePath(); ctx.fill();
  });
  /* tail */
  ctx.beginPath(); ctx.moveTo(86,-128); ctx.lineTo(108,-104); ctx.lineTo(84,-96); ctx.closePath(); ctx.fill();
  /* antlers */
  ctx.lineWidth=7; ctx.lineCap="round";
  [[-102,-196,-128,-252],[-92,-198,-104,-262]].forEach(function(p){
    ctx.beginPath(); ctx.moveTo(p[0],p[1]);
    ctx.quadraticCurveTo((p[0]+p[2])/2-8,(p[1]+p[3])/2,p[2],p[3]); ctx.stroke();
    ctx.lineWidth=5;
    ctx.beginPath(); ctx.moveTo(p[0]-12,p[1]-24); ctx.lineTo(p[0]-34,p[1]-38); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(p[2]+8,p[3]+22); ctx.lineTo(p[2]-12,p[3]+8); ctx.stroke();
    ctx.lineWidth=7;
  });
  ctx.restore();
}
function garlandSwag(ctx,x1,x2,y,sag,u,seed){
  var rnd=mulberry(seed), i, t, x, yy;
  ctx.strokeStyle="#1d5c38"; ctx.lineWidth=13*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x1,y);
  ctx.quadraticCurveTo((x1+x2)/2,y+sag*2,x2,y); ctx.stroke();
  ctx.strokeStyle="#26734a"; ctx.lineWidth=8*u;
  ctx.beginPath(); ctx.moveTo(x1,y-4*u);
  ctx.quadraticCurveTo((x1+x2)/2,y+sag*2-4*u,x2,y-4*u); ctx.stroke();
  var cols=["#e05260","#f2c14e","#ffffff","#ffd166"];
  for (i=0;i<=16;i++){
    t=i/16;
    x=(1-t)*(1-t)*x1+2*(1-t)*t*(x1+x2)/2+t*t*x2;
    yy=(1-t)*(1-t)*y+2*(1-t)*t*(y+sag*2)+t*t*y;
    if (i%2===0){ ctx.fillStyle=cols[i%cols.length]; circ(ctx,x,yy+8*u,7.5*u); }
    if (i%4===2) sparkle(ctx,x,yy-8*u,9*u,"#ffd98a",0.95);
  }
  bow(ctx,x1,y+6*u,0.62*u);
  bow(ctx,x2,y+6*u,0.62*u);
}

/* ================= city helpers ================= */
function litBuilding(ctx,x,baseY,w,h,color,u,seed,win){
  var rnd=mulberry(seed);
  ctx.fillStyle=color; ctx.fillRect(x,baseY-h,w,h);
  ctx.fillStyle=win||"#ffd98a";
  for (var wy=baseY-h+16*u;wy<baseY-18*u;wy+=30*u)
    for (var wx=x+10*u;wx<x+w-14*u;wx+=24*u)
      if (rnd()>0.42){ ctx.globalAlpha=0.45+rnd()*0.55; ctx.fillRect(wx,wy,11*u,15*u); }
  ctx.globalAlpha=1;
}
function skylineRow(ctx,W,baseY,u,seed,color,minH,maxH){
  var rnd=mulberry(seed), x=-20*u;
  while (x<W+20*u){
    var w=(58+rnd()*72)*u, h=(minH+rnd()*(maxH-minH))*u;
    litBuilding(ctx,x,baseY,w,h,color,u,seed+Math.round(x/u),null);
    if (rnd()>0.6){ ctx.fillStyle="#e05260"; circ(ctx,x+w/2,baseY-h-6*u,4*u); }
    x+=w+6*u;
  }
}
function waterBand(ctx,W,y0,H,u,seed,top,bottom){
  var g=ctx.createLinearGradient(0,y0,0,H);
  g.addColorStop(0,top); g.addColorStop(1,bottom);
  ctx.fillStyle=g; ctx.fillRect(0,y0,W,H-y0);
  var rnd=mulberry(seed), cols=["#ffd98a","#8ecae6","#ef476f","#95d5b2","#ffffff"];
  for (var i=0;i<110;i++){
    ctx.strokeStyle=cols[i%cols.length];
    ctx.globalAlpha=0.18+rnd()*0.5; ctx.lineWidth=(2+rnd()*2.5)*u; ctx.lineCap="round";
    var x=rnd()*W, y=y0+8*u+rnd()*(H-y0-24*u), len=(16+rnd()*64)*u;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+len,y); ctx.stroke();
  }
  ctx.globalAlpha=1;
}
function textShade(ctx,W,y0,y1,rgb){
  var g=ctx.createLinearGradient(0,y0,0,y1);
  g.addColorStop(0,"rgba("+rgb+",0)");
  g.addColorStop(0.32,"rgba("+rgb+",0.58)");
  g.addColorStop(0.82,"rgba("+rgb+",0.52)");
  g.addColorStop(1,"rgba("+rgb+",0)");
  ctx.fillStyle=g; ctx.fillRect(0,y0,W,y1-y0);
}
function phoneBox(ctx,x,baseY,h,u){
  var w=h*0.34;
  ctx.fillStyle="#a31621"; ctx.fillRect(x,baseY-h,w,h);
  ctx.beginPath(); ctx.moveTo(x-6*u,baseY-h);
  ctx.quadraticCurveTo(x+w/2,baseY-h-h*0.16,x+w+6*u,baseY-h); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.92)";
  ctx.beginPath(); ctx.moveTo(x-6*u,baseY-h-2*u);
  ctx.quadraticCurveTo(x+w/2,baseY-h-h*0.16,x+w+6*u,baseY-h-2*u);
  ctx.lineTo(x+w-8*u,baseY-h-2*u);
  ctx.quadraticCurveTo(x+w/2,baseY-h-h*0.11,x+8*u,baseY-h-2*u);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="#ffe9b0"; ctx.fillRect(x+8*u,baseY-h+14*u,w-16*u,h*0.16);
  ctx.strokeStyle="#5d0a14"; ctx.lineWidth=3*u; ctx.strokeRect(x+8*u,baseY-h+14*u,w-16*u,h*0.16);
  ctx.fillStyle="rgba(255,233,176,0.88)";
  ctx.fillRect(x+9*u,baseY-h*0.68,w*0.36,h*0.6);
  ctx.fillRect(x+w*0.55,baseY-h*0.68,w*0.36,h*0.6);
  ctx.strokeStyle="#7a0f1c"; ctx.lineWidth=2.4*u;
  ctx.strokeRect(x+9*u,baseY-h*0.68,w*0.36,h*0.6);
  ctx.strokeRect(x+w*0.55,baseY-h*0.68,w*0.36,h*0.6);
}
function doubleDecker(ctx,x,baseY,w,u){
  var h=w*0.56;
  ctx.save();
  ctx.shadowColor="rgba(0,0,0,0.35)"; ctx.shadowBlur=16*u; ctx.shadowOffsetY=8*u;
  ctx.fillStyle="#b01e28"; rr(ctx,x,baseY-h,w,h,26*u); ctx.fill();
  ctx.restore();
  ctx.fillStyle="rgba(255,255,255,0.9)"; rr(ctx,x+6*u,baseY-h+2*u,w-12*u,12*u,6*u); ctx.fill();
  ctx.fillStyle="#ffe9b0";
  for (var i=0;i<4;i++){
    rr(ctx,x+16*u+i*w*0.23,baseY-h+24*u,w*0.18,h*0.26,7*u); ctx.fill();
    rr(ctx,x+16*u+i*w*0.23,baseY-h*0.52,w*0.18,h*0.26,7*u); ctx.fill();
  }
  /* passenger silhouettes and window frames */
  ctx.fillStyle="rgba(60,32,28,0.85)";
  [[0.10,0.86],[0.33,0.86],[0.56,0.86],[0.79,0.86],[0.21,0.40],[0.67,0.40]].forEach(function(p){
    circ(ctx,x+w*p[0],baseY-h*p[1]+h*0.17,w*0.032);
    ctx.beginPath(); ctx.ellipse(x+w*p[0],baseY-h*p[1]+h*0.27,w*0.045,h*0.055,0,Math.PI,0); ctx.fill();
  });
  ctx.strokeStyle="rgba(93,10,20,0.8)"; ctx.lineWidth=3*u;
  for (i=0;i<4;i++){
    rr(ctx,x+16*u+i*w*0.23,baseY-h+24*u,w*0.18,h*0.26,7*u); ctx.stroke();
    rr(ctx,x+16*u+i*w*0.23,baseY-h*0.52,w*0.18,h*0.26,7*u); ctx.stroke();
  }
  /* cream waistband, skirt panel, headlight */
  ctx.fillStyle="#fdf3d8"; ctx.fillRect(x+8*u,baseY-h*0.60,w-16*u,7*u);
  ctx.fillStyle="rgba(0,0,0,0.18)"; ctx.fillRect(x+8*u,baseY-h*0.16,w-16*u,h*0.16);
  glow(ctx,x+w-6*u,baseY-h*0.30,54*u,"#ffe9b0",0.85);
  ctx.fillStyle="#fff6d6"; circ(ctx,x+w-12*u,baseY-h*0.30,11*u);
  ctx.fillStyle="#e05260"; circ(ctx,x+12*u,baseY-h*0.30,8*u);
  ctx.fillStyle="#fdf3d8"; ctx.fillRect(x+w*0.36,baseY-h*0.60,w*0.28,13*u);
  ctx.fillStyle="#26312a"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.font=bodyFont(17*u,900); ctx.fillText("25",x+w/2,baseY-h*0.60+7*u);
  ctx.fillStyle="#1c1c22";
  circ(ctx,x+w*0.22,baseY-4*u,25*u); circ(ctx,x+w*0.78,baseY-4*u,25*u);
  ctx.fillStyle="#c9c9c9";
  circ(ctx,x+w*0.22,baseY-4*u,11*u); circ(ctx,x+w*0.78,baseY-4*u,11*u);
  wreathRing(ctx,x+w*0.90,baseY-h*0.40,26*u,u,909);
  bow(ctx,x+w*0.90,baseY-h*0.40+30*u,0.34*u);
}
function cloud(ctx,x,y,s,u){
  ctx.fillStyle="rgba(255,255,255,0.92)";
  ctx.beginPath(); ctx.ellipse(x,y,74*s,30*s,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x-48*s,y+9*s,48*s,22*s,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x+52*s,y+9*s,52*s,23*s,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x+4*s,y-20*s,44*s,26*s,0,0,Math.PI*2); ctx.fill();
}
function mountain(ctx,x,baseY,w,h,rock,u){
  ctx.fillStyle=rock;
  ctx.beginPath();
  ctx.moveTo(x,baseY); ctx.lineTo(x+w*0.5,baseY-h); ctx.lineTo(x+w,baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.95)";
  ctx.beginPath();
  ctx.moveTo(x+w*0.5,baseY-h);
  ctx.lineTo(x+w*0.585,baseY-h*0.83); ctx.lineTo(x+w*0.545,baseY-h*0.865);
  ctx.lineTo(x+w*0.50,baseY-h*0.80); ctx.lineTo(x+w*0.455,baseY-h*0.86);
  ctx.lineTo(x+w*0.415,baseY-h*0.825);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.35)"; ctx.lineWidth=3*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x+w*0.5,baseY-h*0.72); ctx.lineTo(x+w*0.38,baseY-h*0.30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x+w*0.55,baseY-h*0.75); ctx.lineTo(x+w*0.68,baseY-h*0.34); ctx.stroke();
}

/* glowing angel motif for overhead street lights (Regent Street style) */
function angelMotif(ctx,x,y,s,u){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  glow(ctx,0,0,120*u,"#ffe9b0",0.75);
  ctx.fillStyle="rgba(255,244,214,0.96)";
  ctx.strokeStyle="rgba(255,214,140,0.95)"; ctx.lineWidth=3*u;
  [-1,1].forEach(function(d){
    ctx.beginPath();
    ctx.moveTo(d*8*u,-6*u);
    ctx.bezierCurveTo(d*52*u,-64*u,d*112*u,-78*u,d*128*u,-40*u);
    ctx.bezierCurveTo(d*96*u,-34*u,d*104*u,-8*u,d*72*u,-6*u);
    ctx.bezierCurveTo(d*92*u,6*u,d*60*u,20*u,d*26*u,14*u);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  });
  ctx.beginPath(); /* robe */
  ctx.moveTo(0,-34*u);
  ctx.bezierCurveTo(20*u,-8*u,26*u,34*u,38*u,78*u);
  ctx.lineTo(-38*u,78*u);
  ctx.bezierCurveTo(-26*u,34*u,-20*u,-8*u,0,-34*u);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  circ(ctx,0,-52*u,17*u);
  ctx.strokeStyle="#ffd166"; ctx.lineWidth=4.5*u;
  ctx.beginPath(); ctx.ellipse(0,-78*u,20*u,7*u,0,0,Math.PI*2); ctx.stroke();
  sparkle(ctx,0,26*u,15*u,"#ffd166",1);
  ctx.restore();
}
/* a span of Christmas lights strung across a street */
function lightSpan(ctx,x1,x2,y,sag,u,seed,angelScale){
  var rnd=mulberry(seed), i, t, x, yy;
  ctx.strokeStyle="rgba(20,24,40,0.85)"; ctx.lineWidth=3*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x1,y);
  ctx.quadraticCurveTo((x1+x2)/2,y+sag*2,x2,y); ctx.stroke();
  var cols=["#ffd166","#ffe9b0","#ffffff","#ffb35c"];
  var n=Math.max(9,Math.round((x2-x1)/(46*u)));
  for (i=0;i<=n;i++){
    t=i/n;
    x=(1-t)*(1-t)*x1+2*(1-t)*t*(x1+x2)/2+t*t*x2;
    yy=(1-t)*(1-t)*y+2*(1-t)*t*(y+sag*2)+t*t*y;
    var c=cols[i%cols.length];
    glow(ctx,x,yy+13*u,26*u,c,0.65);
    ctx.fillStyle=c; circ(ctx,x,yy+13*u,6.2*u);
    if (i%4===2) sparkle(ctx,x,yy+13*u,13*u,"#ffe9b0",0.9);
  }
  if (angelScale) angelMotif(ctx,(x1+x2)/2,y+sag+34*u,angelScale,u);
}
/* tree wrapped in dense blue-white lights (Keyakizaka style) */
function litTree(ctx,x,baseY,h,u,seed){
  var rnd=mulberry(seed), i;
  ctx.strokeStyle="#3a2a20"; ctx.lineWidth=h*0.045; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x,baseY);
  ctx.quadraticCurveTo(x+h*0.02,baseY-h*0.34,x,baseY-h*0.52); ctx.stroke();
  ctx.lineWidth=h*0.026;
  [[-0.20,0.78],[0.20,0.82],[-0.12,0.94],[0.13,0.97],[0,1.02]].forEach(function(b){
    ctx.beginPath(); ctx.moveTo(x,baseY-h*0.46);
    ctx.quadraticCurveTo(x+b[0]*h*0.6,baseY-h*0.66,x+b[0]*h,baseY-h*b[1]);
    ctx.stroke();
  });
  var cy=baseY-h*0.78, rx=h*0.27, ry=h*0.25;
  ctx.fillStyle="rgba(44,54,46,0.95)";
  [[0,0,1,1],[-0.55,0.18,0.72,0.78],[0.55,0.18,0.72,0.78],[0,-0.42,0.74,0.8],[-0.3,0.42,0.66,0.62],[0.3,0.42,0.66,0.62]].forEach(function(p){
    ctx.beginPath();
    ctx.ellipse(x+p[0]*rx,cy+p[1]*ry,rx*p[2],ry*p[3],0,0,Math.PI*2);
    ctx.fill();
  });
  var cols=["#ffffff","#cfe8ff","#8ecae6","#e8f6ff"];
  for (i=0;i<130;i++){
    var a=rnd()*Math.PI*2, rad=Math.sqrt(rnd());
    var lx=x+Math.cos(a)*rad*rx*1.02, ly=cy+Math.sin(a)*rad*ry*1.05;
    var c=cols[i%cols.length];
    if (i%5===0) glow(ctx,lx,ly,h*0.05,c,0.55);
    ctx.fillStyle=c; circ(ctx,lx,ly,Math.max(1.6*u,h*0.0085));
  }
}
function skater(ctx,x,y,s,color,u){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle=color; circ(ctx,0,-46*u,11*u);
  ctx.strokeStyle=color; ctx.lineWidth=9*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(0,-36*u); ctx.quadraticCurveTo(6*u,-14*u,2*u,2*u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2*u,2*u); ctx.lineTo(-20*u,26*u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2*u,2*u); ctx.lineTo(26*u,18*u); ctx.stroke();
  ctx.lineWidth=7*u;
  ctx.beginPath(); ctx.moveTo(2*u,-28*u); ctx.lineTo(-26*u,-14*u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2*u,-28*u); ctx.lineTo(28*u,-38*u); ctx.stroke();
  ctx.strokeStyle="rgba(120,160,190,0.9)"; ctx.lineWidth=3.4*u;
  ctx.beginPath(); ctx.moveTo(-30*u,30*u); ctx.lineTo(-10*u,30*u); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(16*u,22*u); ctx.lineTo(36*u,22*u); ctx.stroke();
  ctx.restore();
}
function personSil(ctx,x,baseY,h,color,u){
  ctx.fillStyle=color; ctx.strokeStyle=color; ctx.lineCap="round";
  circ(ctx,x,baseY-h, h*0.11);
  ctx.lineWidth=h*0.16;
  ctx.beginPath(); ctx.moveTo(x,baseY-h*0.88); ctx.lineTo(x,baseY-h*0.42); ctx.stroke();
  ctx.lineWidth=h*0.11;
  ctx.beginPath(); ctx.moveTo(x,baseY-h*0.42); ctx.lineTo(x-h*0.16,baseY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x,baseY-h*0.42); ctx.lineTo(x+h*0.17,baseY); ctx.stroke();
}

/* ================= London helpers ================= */
/* Regent Street angel: a figure made of thousands of tiny gold lights.
   Local space is 1010 wide (wingtip to wingtip), origin at the chest. */
function angelLights(ctx,cx,cy,w,u,seed,alpha){
  var k=w/1010, rnd=mulberry(seed), i;
  function placed(build,mirror){
    var p=new Path2D(); build(p);
    var q=new Path2D();
    q.addPath(p,new DOMMatrix().translate(cx,cy).scale(mirror?-k:k,k));
    return q;
  }
  function wing(p){
    p.moveTo(20,-90);
    p.bezierCurveTo(150,-245,330,-335,505,-322);
    p.bezierCurveTo(448,-252,408,-226,346,-222);
    p.bezierCurveTo(402,-166,382,-128,314,-124);
    p.bezierCurveTo(358,-78,332,-40,260,-44);
    p.bezierCurveTo(290,2,246,32,178,16);
    p.bezierCurveTo(192,60,136,80,78,52);
    p.bezierCurveTo(44,28,24,-22,20,-90);
    p.closePath();
  }
  var wingR=placed(wing,false), wingL=placed(wing,true);
  var gown=placed(function(p){
    p.moveTo(-44,-122);
    p.bezierCurveTo(28,-136,62,-62,78,28);
    p.bezierCurveTo(96,122,212,216,362,258);
    p.bezierCurveTo(432,278,486,272,506,250);
    p.bezierCurveTo(432,332,252,374,0,354);
    p.bezierCurveTo(-252,374,-432,332,-506,250);
    p.bezierCurveTo(-486,272,-432,278,-362,258);
    p.bezierCurveTo(-212,216,-96,122,-78,28);
    p.bezierCurveTo(-62,-62,-30,-136,-44,-122);
    p.closePath();
  },false);
  var head=placed(function(p){ p.arc(0,-168,44,0,Math.PI*2); },false);
  var shapes=[wingR,wingL,gown,head];
  glow(ctx,cx,cy-40*k,w*0.66,"#ffca7a",0.55*alpha);
  glow(ctx,cx,cy-168*k,w*0.20,"#ffe9b0",0.8*alpha);
  var fg=ctx.createLinearGradient(0,cy-330*k,0,cy+370*k);
  fg.addColorStop(0,"rgba(255,228,160,"+(0.34*alpha)+")");
  fg.addColorStop(0.55,"rgba(255,205,120,"+(0.20*alpha)+")");
  fg.addColorStop(1,"rgba(255,170,80,"+(0.08*alpha)+")");
  ctx.fillStyle=fg;
  shapes.forEach(function(s){ ctx.fill(s); });
  /* the lights themselves, scattered inside the silhouette */
  var cols=["#fff6d6","#ffe9b0","#ffd166","#ffffff","#ffca7a","#fff2c4"];
  var attempts=Math.round(6800*Math.pow(w/940,1.6));
  var dotR=Math.max(0.9*u,2.5*u*(w/940));
  for (i=0;i<attempts;i++){
    var x=cx+(rnd()*2-1)*w*0.505, y=cy+(-335+rnd()*715)*k;
    var inside=false;
    for (var s2=0;s2<shapes.length;s2++) if (ctx.isPointInPath(shapes[s2],x,y)){ inside=true; break; }
    if (!inside) continue;
    ctx.globalAlpha=(0.5+rnd()*0.5)*alpha;
    ctx.fillStyle=cols[Math.floor(rnd()*cols.length)];
    circ(ctx,x,y,dotR*(0.55+rnd()*0.95));
  }
  ctx.globalAlpha=1;
  /* feather and gown-fold lines, drawn as rows of lights */
  function pt(x,y){ return [cx+x*k,cy+y*k]; }
  ctx.save();
  ctx.strokeStyle="rgba(255,240,200,"+(0.85*alpha)+")";
  ctx.lineCap="round";
  ctx.lineWidth=Math.max(1.6*u,4.6*u*(w/940));
  ctx.setLineDash([0.1,Math.max(5*u,10*u*(w/940))]);
  [-1,1].forEach(function(d){
    [[170,-238],[285,-290],[395,-314],[488,-318]].forEach(function(e){
      var a=pt(d*42,-72), b=pt(d*e[0]*0.55,-215), c=pt(d*e[0],e[1]);
      ctx.beginPath(); ctx.moveTo(a[0],a[1]);
      ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]); ctx.stroke();
    });
    /* arm reaching out to hold the drape */
    var a2=pt(d*40,-98), b2=pt(d*105,-30), c2=pt(d*168,52);
    ctx.lineWidth=Math.max(2.4*u,15*u*(w/940));
    ctx.beginPath(); ctx.moveTo(a2[0],a2[1]);
    ctx.quadraticCurveTo(b2[0],b2[1],c2[0],c2[1]); ctx.stroke();
    ctx.lineWidth=Math.max(1.6*u,4.6*u*(w/940));
  });
  [-430,-275,-120,120,275,430].forEach(function(hx){
    var a=pt(0,-26), b=pt(hx*0.42,150), c=pt(hx,318-Math.abs(hx)*0.10);
    ctx.beginPath(); ctx.moveTo(a[0],a[1]);
    ctx.quadraticCurveTo(b[0],b[1],c[0],c[1]); ctx.stroke();
  });
  /* bright dotted outline */
  ctx.strokeStyle="rgba(255,246,214,"+(0.95*alpha)+")";
  ctx.lineWidth=Math.max(1.8*u,5.2*u*(w/940));
  shapes.forEach(function(s){ ctx.stroke(s); });
  /* halo */
  ctx.strokeStyle="rgba(255,209,102,"+(0.95*alpha)+")";
  ctx.lineWidth=Math.max(1.8*u,5*u*(w/940));
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.ellipse(cx,cy-228*k,58*k,15*k,0,0,Math.PI*2);
  ctx.stroke();
  ctx.restore();
  sparkle(ctx,cx,cy-30*k,Math.max(8*u,20*u*(w/940)),"#fff2c4",alpha);
  for (i=0;i<14;i++){
    var sx=cx+(rnd()*2-1)*w*0.48, sy=cy+(-300+rnd()*620)*k;
    sparkle(ctx,sx,sy,(5+rnd()*9)*u*(0.5+w/940),"#ffe9b0",(0.4+rnd()*0.6)*alpha);
  }
}
/* Victorian cast-iron street lamp, sized for foreground use */
function victorianLamp(ctx,x,baseY,h,u){
  var lw=h*0.17, headY=baseY-h;
  glow(ctx,x,headY+lw*0.55,h*0.42,"#ffd98a",0.7);
  ctx.fillStyle="#101a16";
  ctx.beginPath();
  ctx.moveTo(x-h*0.055,baseY); ctx.lineTo(x-h*0.032,baseY-h*0.16);
  ctx.lineTo(x+h*0.032,baseY-h*0.16); ctx.lineTo(x+h*0.055,baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x-h*0.016,baseY-h*0.86,h*0.032,h*0.72);
  ctx.beginPath(); ctx.ellipse(x,baseY-h*0.52,h*0.034,h*0.022,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x,baseY-h*0.30,h*0.030,h*0.020,0,0,Math.PI*2); ctx.fill();
  /* ladder bar */
  ctx.strokeStyle="#101a16"; ctx.lineWidth=Math.max(2.4*u,h*0.008); ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(x-lw*0.62,baseY-h*0.80); ctx.lineTo(x+lw*0.62,baseY-h*0.80); ctx.stroke();
  /* lantern glass */
  var gg=ctx.createRadialGradient(x,headY+lw*0.55,2,x,headY+lw*0.55,lw*0.85);
  gg.addColorStop(0,"#fff8dc"); gg.addColorStop(0.55,"#ffe9b0"); gg.addColorStop(1,"#ffb35c");
  ctx.fillStyle=gg;
  ctx.beginPath();
  ctx.moveTo(x-lw*0.34,headY); ctx.lineTo(x+lw*0.34,headY);
  ctx.lineTo(x+lw*0.5,headY+lw*1.08); ctx.lineTo(x-lw*0.5,headY+lw*1.08);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#101a16"; ctx.lineWidth=Math.max(2.6*u,h*0.009); ctx.stroke();
  ctx.lineWidth=Math.max(1.8*u,h*0.006);
  ctx.beginPath(); ctx.moveTo(x,headY); ctx.lineTo(x,headY+lw*1.08); ctx.stroke();
  /* cap and finial, snow on top */
  ctx.fillStyle="#101a16";
  ctx.beginPath();
  ctx.moveTo(x-lw*0.58,headY+2*u); ctx.lineTo(x,headY-lw*0.52); ctx.lineTo(x+lw*0.58,headY+2*u);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.92)";
  ctx.beginPath();
  ctx.moveTo(x-lw*0.58,headY); ctx.lineTo(x,headY-lw*0.52); ctx.lineTo(x+lw*0.58,headY);
  ctx.lineTo(x+lw*0.34,headY); ctx.lineTo(x,headY-lw*0.34); ctx.lineTo(x-lw*0.34,headY);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#101a16"; ctx.lineWidth=Math.max(2.2*u,h*0.007);
  ctx.beginPath(); ctx.moveTo(x,headY-lw*0.52); ctx.lineTo(x,headY-lw*0.78); ctx.stroke();
  ctx.fillStyle="#101a16"; circ(ctx,x,headY-lw*0.84,Math.max(2.6*u,h*0.011));
  wreathRing(ctx,x,baseY-h*0.68,h*0.052,u,613);
  bow(ctx,x,baseY-h*0.68+h*0.055,Math.max(0.26,h/780)*u);
}
/* South Bank Christmas market stall */
function marketStall(ctx,x,baseY,w,h,u,seed){
  var rnd=mulberry(seed), i;
  var topY=baseY-h, roofH=h*0.30;
  glow(ctx,x+w/2,topY+roofH+h*0.30,w*0.62,"#ffca7a",0.55);
  /* hut body */
  ctx.fillStyle="#5a3a22"; ctx.fillRect(x,topY+roofH,w,h-roofH);
  ctx.fillStyle="#7a4f2c"; ctx.fillRect(x+w*0.07,topY+roofH+h*0.10,w*0.86,h*0.44);
  var ig=ctx.createLinearGradient(0,topY+roofH,0,baseY);
  ig.addColorStop(0,"#ffe3ae"); ig.addColorStop(1,"#c97e3e");
  ctx.fillStyle=ig; ctx.fillRect(x+w*0.11,topY+roofH+h*0.13,w*0.78,h*0.38);
  /* shelves of little houses and ornaments */
  for (var shelf=0;shelf<2;shelf++){
    var sy=topY+roofH+h*(0.30+shelf*0.17);
    ctx.fillStyle="#5a3a22"; ctx.fillRect(x+w*0.11,sy,w*0.78,h*0.022);
    for (i=0;i<6;i++){
      var hx=x+w*(0.15+i*0.125), hs=h*0.085;
      ctx.fillStyle=["#fdf6e0","#a31621","#14532d","#e8b34b"][i%4];
      ctx.fillRect(hx,sy-hs,hs*0.8,hs);
      ctx.beginPath();
      ctx.moveTo(hx-hs*0.08,sy-hs); ctx.lineTo(hx+hs*0.4,sy-hs*1.55); ctx.lineTo(hx+hs*0.88,sy-hs);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle="#ffd98a"; ctx.fillRect(hx+hs*0.28,sy-hs*0.62,hs*0.24,hs*0.3);
    }
  }
  /* counter */
  ctx.fillStyle="#8c5a2e"; ctx.fillRect(x-w*0.03,baseY-h*0.30,w*1.06,h*0.055);
  ctx.fillStyle="#6e4525"; ctx.fillRect(x+w*0.04,baseY-h*0.245,w*0.92,h*0.245);
  ctx.strokeStyle="rgba(0,0,0,0.3)"; ctx.lineWidth=2.4*u;
  for (i=1;i<5;i++){
    ctx.beginPath(); ctx.moveTo(x+w*(0.04+i*0.184),baseY-h*0.245);
    ctx.lineTo(x+w*(0.04+i*0.184),baseY); ctx.stroke();
  }
  /* pitched roof with snow */
  ctx.fillStyle="#4a2f18";
  ctx.beginPath();
  ctx.moveTo(x-w*0.09,topY+roofH); ctx.lineTo(x+w/2,topY); ctx.lineTo(x+w*1.09,topY+roofH);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.95)"; ctx.lineWidth=h*0.028; ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(x-w*0.07,topY+roofH-h*0.012); ctx.lineTo(x+w/2,topY+h*0.006);
  ctx.lineTo(x+w*1.07,topY+roofH-h*0.012); ctx.stroke();
  /* garland and lights along the eaves */
  garlandSwag(ctx,x-w*0.04,x+w*1.04,topY+roofH+h*0.015,h*0.045,u,seed+3);
  var cols=["#ffd166","#e05260","#ffffff","#95d5b2"];
  for (i=0;i<=14;i++){
    var lx=x-w*0.04+(w*1.08)*i/14;
    var ly=topY+roofH+h*0.03+Math.sin(i/14*Math.PI)*h*0.055;
    glow(ctx,lx,ly,h*0.05,cols[i%4],0.6);
    ctx.fillStyle=cols[i%4]; circ(ctx,lx,ly,Math.max(2.4*u,h*0.011));
  }
  /* lights along both roof slopes */
  for (i=0;i<=16;i++){
    var rt=i/16;
    var rlx=x-w*0.09+(w*1.18)*rt;
    var rly=topY+roofH-Math.sin(rt*Math.PI)*roofH+h*0.012;
    glow(ctx,rlx,rly,h*0.045,cols[i%4],0.65);
    ctx.fillStyle=cols[i%4]; circ(ctx,rlx,rly,Math.max(2.4*u,h*0.011));
  }
  /* star on the gable */
  sparkle(ctx,x+w/2,topY+roofH*0.52,h*0.075,"#ffd166",1);
  glow(ctx,x+w/2,topY+roofH*0.52,h*0.14,"#ffd166",0.6);
  /* hanging ornaments in the opening */
  for (i=0;i<5;i++){
    var ox=x+w*(0.18+i*0.16), oy=topY+roofH+h*(0.16+rnd()*0.05);
    ctx.strokeStyle="rgba(90,60,25,0.8)"; ctx.lineWidth=1.8*u;
    ctx.beginPath(); ctx.moveTo(ox,topY+roofH+h*0.10); ctx.lineTo(ox,oy); ctx.stroke();
    ctx.fillStyle=cols[i%4]; circ(ctx,ox,oy+h*0.02,h*0.02);
  }
}
/* Big Ben (Elizabeth Tower) */
function bigBen(ctx,cx,baseY,w,h,u){
  var topY=baseY-h, shaftTop=topY+h*0.30;
  var g=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);
  g.addColorStop(0,"#8a5a34"); g.addColorStop(0.45,"#d9a45c"); g.addColorStop(1,"#7a4c2a");
  ctx.fillStyle=g; ctx.fillRect(cx-w/2,shaftTop,w,baseY-shaftTop);
  /* buttress strips and lit slit windows */
  ctx.fillStyle="rgba(90,52,26,0.55)";
  ctx.fillRect(cx-w/2,shaftTop,w*0.13,baseY-shaftTop);
  ctx.fillRect(cx+w*0.37,shaftTop,w*0.13,baseY-shaftTop);
  ctx.fillStyle="#ffe9b0";
  for (var i=0;i<7;i++){
    var wy=shaftTop+(baseY-shaftTop)*(0.16+i*0.115);
    ctx.fillRect(cx-w*0.09,wy,w*0.18,h*0.045);
  }
  /* clock stage */
  ctx.fillStyle="#c98f4a"; ctx.fillRect(cx-w*0.62,topY+h*0.185,w*1.24,h*0.135);
  ctx.strokeStyle="#7a4c2a"; ctx.lineWidth=3*u;
  ctx.strokeRect(cx-w*0.62,topY+h*0.185,w*1.24,h*0.135);
  glow(ctx,cx,topY+h*0.252,w*0.85,"#ffd98a",0.75);
  ctx.fillStyle="#fff6d6"; circ(ctx,cx,topY+h*0.252,w*0.40);
  ctx.strokeStyle="#7a4c2a"; ctx.lineWidth=w*0.045;
  ctx.beginPath(); ctx.arc(cx,topY+h*0.252,w*0.40,0,Math.PI*2); ctx.stroke();
  ctx.strokeStyle="#3a2a1a"; ctx.lineCap="round";
  ctx.lineWidth=w*0.05;
  ctx.beginPath(); ctx.moveTo(cx,topY+h*0.252); ctx.lineTo(cx,topY+h*0.252-w*0.30); ctx.stroke();
  ctx.lineWidth=w*0.065;
  ctx.beginPath(); ctx.moveTo(cx,topY+h*0.252); ctx.lineTo(cx+w*0.20,topY+h*0.252+w*0.13); ctx.stroke();
  ctx.fillStyle="#3a2a1a"; circ(ctx,cx,topY+h*0.252,w*0.05);
  /* belfry and spire */
  ctx.fillStyle="#a8743c"; ctx.fillRect(cx-w*0.5,topY+h*0.105,w,h*0.085);
  ctx.fillStyle="#ffe9b0";
  [-0.30,-0.10,0.10,0.30].forEach(function(off){
    rr(ctx,cx+off*w-w*0.055,topY+h*0.118,w*0.11,h*0.06,w*0.05); ctx.fill();
  });
  ctx.fillStyle="#2e3a4a";
  ctx.beginPath();
  ctx.moveTo(cx-w*0.58,topY+h*0.11); ctx.lineTo(cx,topY); ctx.lineTo(cx+w*0.58,topY+h*0.11);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=3.4*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(cx-w*0.50,topY+h*0.105); ctx.lineTo(cx,topY+h*0.012);
  ctx.lineTo(cx+w*0.50,topY+h*0.105); ctx.stroke();
  [-0.62,0.62].forEach(function(off){
    ctx.fillStyle="#2e3a4a";
    ctx.beginPath();
    ctx.moveTo(cx+off*w-w*0.11,topY+h*0.20); ctx.lineTo(cx+off*w,topY+h*0.085);
    ctx.lineTo(cx+off*w+w*0.11,topY+h*0.20); ctx.closePath(); ctx.fill();
  });
  sparkle(ctx,cx,topY-8*u,13*u,"#ffd166",1);
}
/* Houses of Parliament silhouette, floodlit gold */
function parliament(ctx,x,baseY,w,h,u,seed){
  var rnd=mulberry(seed), i;
  var g=ctx.createLinearGradient(0,baseY-h,0,baseY);
  g.addColorStop(0,"#b57e42"); g.addColorStop(1,"#7a4c2a");
  ctx.fillStyle=g; ctx.fillRect(x,baseY-h*0.72,w,h*0.72);
  /* roofline pinnacles */
  ctx.fillStyle="#8a5a34";
  var n=Math.max(6,Math.round(w/(46*u)));
  for (i=0;i<=n;i++){
    var px=x+w*i/n;
    ctx.beginPath();
    ctx.moveTo(px-9*u,baseY-h*0.72); ctx.lineTo(px,baseY-h*(0.72+0.16+((i*37)%3)*0.05));
    ctx.lineTo(px+9*u,baseY-h*0.72); ctx.closePath(); ctx.fill();
  }
  /* central spire */
  ctx.fillStyle="#2e3a4a";
  ctx.beginPath();
  ctx.moveTo(x+w*0.44,baseY-h*0.78); ctx.lineTo(x+w*0.5,baseY-h*1.18);
  ctx.lineTo(x+w*0.56,baseY-h*0.78); ctx.closePath(); ctx.fill();
  ctx.fillStyle="#c98f4a"; ctx.fillRect(x+w*0.435,baseY-h*0.80,w*0.13,h*0.10);
  /* rows of arched lit windows */
  for (var row=0;row<3;row++){
    var wy=baseY-h*(0.60-row*0.20);
    for (i=0;i<n*2;i++){
      var wx=x+w*(i+0.5)/(n*2);
      ctx.fillStyle=rnd()>0.25?"#ffe9b0":"rgba(255,217,138,0.45)";
      rr(ctx,wx-7*u,wy,14*u,h*0.13,7*u); ctx.fill();
    }
  }
  ctx.fillStyle="rgba(255,255,255,0.85)";
  ctx.fillRect(x,baseY-h*0.735,w,5*u);
}
/* London Eye with pink rim lights */
function londonEye(ctx,cx,cy,r,u,baseY){
  var i, a;
  glow(ctx,cx,cy,r*1.25,"#ef7aa8",0.35);
  /* support legs */
  ctx.strokeStyle="#d9d3e8"; ctx.lineWidth=Math.max(3*u,r*0.022); ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx-r*0.52,baseY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+r*0.30,baseY); ctx.stroke();
  /* spokes */
  ctx.strokeStyle="rgba(230,225,245,0.75)"; ctx.lineWidth=Math.max(1.6*u,r*0.008);
  for (i=0;i<16;i++){
    a=i/16*Math.PI*2;
    ctx.beginPath(); ctx.moveTo(cx,cy);
    ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r); ctx.stroke();
  }
  /* rim: twin rings of pink lights */
  [1,0.965].forEach(function(f){
    ctx.strokeStyle="rgba(242,139,180,0.95)"; ctx.lineWidth=Math.max(3.2*u,r*0.02);
    ctx.beginPath(); ctx.arc(cx,cy,r*f,0,Math.PI*2); ctx.stroke();
  });
  for (i=0;i<64;i++){
    a=i/64*Math.PI*2;
    var lx=cx+Math.cos(a)*r, ly=cy+Math.sin(a)*r;
    if (i%4===0) glow(ctx,lx,ly,r*0.09,"#ff9ec4",0.7);
    ctx.fillStyle=i%2?"#ffd3e6":"#ef7aa8";
    circ(ctx,lx,ly,Math.max(2.8*u,r*0.021));
  }
  /* capsules */
  for (i=0;i<16;i++){
    a=(i+0.5)/16*Math.PI*2;
    var px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r;
    ctx.save(); ctx.translate(px,py);
    ctx.fillStyle="rgba(240,244,255,0.95)";
    ctx.beginPath(); ctx.ellipse(0,0,r*0.062,r*0.038,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="#8a7aa8"; ctx.lineWidth=Math.max(1.6*u,r*0.008); ctx.stroke();
    ctx.fillStyle="rgba(142,202,230,0.85)";
    ctx.beginPath(); ctx.ellipse(0,-r*0.008,r*0.045,r*0.024,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle="#fdf6e0"; circ(ctx,cx,cy,Math.max(5*u,r*0.035));
  sparkle(ctx,cx,cy-r-14*u,14*u,"#ffd3e6",1);
}
/* The Shard */
function shardTower(ctx,cx,baseY,w,h,u,seed){
  var rnd=mulberry(seed), i, topY=baseY-h;
  var g=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);
  g.addColorStop(0,"#3a5a7c"); g.addColorStop(0.5,"#8ecae6"); g.addColorStop(1,"#2e4a68");
  ctx.fillStyle=g;
  ctx.beginPath();
  ctx.moveTo(cx-w/2,baseY); ctx.lineTo(cx-w*0.06,topY); ctx.lineTo(cx+w*0.10,topY+h*0.06);
  ctx.lineTo(cx+w/2,baseY); ctx.closePath(); ctx.fill();
  /* facet lines */
  ctx.strokeStyle="rgba(230,244,255,0.55)"; ctx.lineWidth=2.2*u;
  [-0.28,0,0.28].forEach(function(off){
    ctx.beginPath(); ctx.moveTo(cx+off*w,baseY);
    ctx.lineTo(cx+off*w*0.22,topY+h*0.10); ctx.stroke();
  });
  for (i=1;i<9;i++){
    var fy=baseY-h*i/9, fw=w*(1-i/9.6);
    ctx.beginPath(); ctx.moveTo(cx-fw/2,fy); ctx.lineTo(cx+fw/2,fy); ctx.stroke();
  }
  /* lit windows */
  for (i=0;i<130;i++){
    var t=rnd(), wy=baseY-t*h*0.94, half=w/2*(1-t*0.92);
    ctx.fillStyle=rnd()>0.4?"#ffe9b0":"#d6ecfa";
    ctx.globalAlpha=0.35+rnd()*0.65;
    ctx.fillRect(cx+(rnd()*2-1)*half*0.88,wy,4.5*u,6.5*u);
  }
  ctx.globalAlpha=1;
  glow(ctx,cx,topY+6*u,52*u,"#cfe8ff",0.8);
  sparkle(ctx,cx,topY,15*u,"#ffffff",1);
}
/* One Gothic tower of Tower Bridge */
function bridgeTower(ctx,cx,baseY,w,h,u,seed){
  var topY=baseY-h, roofH=h*0.24, bodyTop=topY+roofH;
  var g=ctx.createLinearGradient(cx-w/2,0,cx+w/2,0);
  g.addColorStop(0,"#6e6258"); g.addColorStop(0.42,"#c9bba6"); g.addColorStop(0.72,"#a89880"); g.addColorStop(1,"#5e544a");
  ctx.fillStyle=g; ctx.fillRect(cx-w/2,bodyTop,w,baseY-bodyTop);
  /* stone courses */
  ctx.strokeStyle="rgba(70,58,46,0.35)"; ctx.lineWidth=Math.max(1.4*u,w*0.008);
  for (var i=1;i<9;i++){
    var ly=bodyTop+(baseY-bodyTop)*i/9;
    ctx.beginPath(); ctx.moveTo(cx-w/2,ly); ctx.lineTo(cx+w/2,ly); ctx.stroke();
  }
  /* corner turrets with conical caps */
  [-0.5,0.5].forEach(function(off){
    var tx=cx+off*w;
    ctx.fillStyle="#b3a28a"; ctx.fillRect(tx-w*0.085,bodyTop-h*0.015,w*0.17,baseY-bodyTop+h*0.015);
    ctx.fillStyle="#33424e";
    ctx.beginPath();
    ctx.moveTo(tx-w*0.125,bodyTop-h*0.01); ctx.lineTo(tx,bodyTop-h*0.135);
    ctx.lineTo(tx+w*0.125,bodyTop-h*0.01); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=Math.max(2*u,w*0.014); ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(tx-w*0.10,bodyTop-h*0.018); ctx.lineTo(tx,bodyTop-h*0.128);
    ctx.lineTo(tx+w*0.10,bodyTop-h*0.018); ctx.stroke();
    sparkle(ctx,tx,bodyTop-h*0.15,w*0.045,"#ffd166",1);
  });
  /* main steep roof */
  ctx.fillStyle="#3d4f42";
  ctx.beginPath();
  ctx.moveTo(cx-w*0.56,bodyTop+h*0.01); ctx.lineTo(cx,topY); ctx.lineTo(cx+w*0.56,bodyTop+h*0.01);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,209,102,0.20)";
  ctx.beginPath();
  ctx.moveTo(cx,topY); ctx.lineTo(cx+w*0.56,bodyTop+h*0.01); ctx.lineTo(cx,bodyTop+h*0.01);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.92)"; ctx.lineWidth=Math.max(2.6*u,w*0.018); ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(cx-w*0.53,bodyTop); ctx.lineTo(cx,topY+h*0.008);
  ctx.lineTo(cx+w*0.53,bodyTop); ctx.stroke();
  /* gilded finial */
  ctx.strokeStyle="#e3b94e"; ctx.lineWidth=Math.max(2.4*u,w*0.016);
  ctx.beginPath(); ctx.moveTo(cx,topY); ctx.lineTo(cx,topY-h*0.045); ctx.stroke();
  ctx.fillStyle="#e3b94e"; circ(ctx,cx,topY-h*0.052,w*0.026);
  sparkle(ctx,cx,topY-h*0.052,w*0.06,"#ffd166",1);
  /* dormer + rows of glowing arched windows */
  ctx.fillStyle="#ffe9b0";
  rr(ctx,cx-w*0.075,bodyTop-h*0.105,w*0.15,h*0.085,w*0.07); ctx.fill();
  ctx.strokeStyle="#4a3f34"; ctx.lineWidth=Math.max(1.8*u,w*0.01);
  rr(ctx,cx-w*0.075,bodyTop-h*0.105,w*0.15,h*0.085,w*0.07); ctx.stroke();
  var rows=[0.10,0.30,0.50,0.70];
  rows.forEach(function(f,ri){
    var wy=bodyTop+(baseY-bodyTop)*f;
    [-0.26,0,0.26].forEach(function(off,ci){
      if (ri===3 && ci===1) return;
      glow(ctx,cx+off*w,wy+h*0.045,w*0.16,"#ffca7a",0.5);
      ctx.fillStyle="#ffe3ae";
      rr(ctx,cx+off*w-w*0.065,wy,w*0.13,h*0.095,w*0.06); ctx.fill();
      ctx.strokeStyle="#4a3f34"; ctx.lineWidth=Math.max(1.6*u,w*0.009);
      rr(ctx,cx+off*w-w*0.065,wy,w*0.13,h*0.095,w*0.06); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx+off*w,wy); ctx.lineTo(cx+off*w,wy+h*0.095); ctx.stroke();
    });
  });
  /* great arch at deck level */
  ctx.fillStyle="#2a3444";
  ctx.beginPath();
  ctx.moveTo(cx-w*0.20,baseY); ctx.lineTo(cx-w*0.20,baseY-h*0.13);
  ctx.arc(cx,baseY-h*0.13,w*0.20,Math.PI,0);
  ctx.lineTo(cx+w*0.20,baseY); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="#7fb2d4"; ctx.lineWidth=Math.max(2.6*u,w*0.02);
  ctx.beginPath(); ctx.arc(cx,baseY-h*0.13,w*0.20,Math.PI,0); ctx.stroke();
  wreathRing(ctx,cx,bodyTop+h*0.055,w*0.11,u,seed);
  bow(ctx,cx,bodyTop+h*0.055+w*0.115,Math.max(0.22,w/540)*u);
}

/* ================= hand-drawn / watercolour helpers ================= */
/* Loose pigment washes on cream paper: irregular translucent blobs, layered
   strokes, splatter and paper grain — deliberately no hard silhouettes. */
function paper(ctx,W,H,u,c1,c2,seed){
  var g=ctx.createLinearGradient(0,0,W*0.3,H);
  g.addColorStop(0,c1); g.addColorStop(1,c2);
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  var rnd=mulberry(seed), i;
  /* soft uneven washes so the sheet never looks flat digital */
  for (i=0;i<7;i++){
    wcBlob(ctx,rnd()*W,rnd()*H,(180+rnd()*300)*u,(140+rnd()*240)*u,
      i%2?"rgba(214,190,150,0.10)":"rgba(255,255,255,0.16)",seed+11+i*7,0.35);
  }
  /* paper grain */
  for (i=0;i<900;i++){
    ctx.fillStyle=rnd()>0.5?"rgba(150,125,90,"+(0.03+rnd()*0.06)+")":"rgba(255,255,255,"+(0.05+rnd()*0.08)+")";
    ctx.fillRect(rnd()*W,rnd()*H,(1+rnd()*2.2)*u,(1+rnd()*1.4)*u);
  }
  /* faint fibres */
  ctx.strokeStyle="rgba(160,135,100,0.10)"; ctx.lineWidth=1*u; ctx.lineCap="round";
  for (i=0;i<70;i++){
    var fx=rnd()*W, fy=rnd()*H, a=rnd()*Math.PI, l=(6+rnd()*16)*u;
    ctx.beginPath(); ctx.moveTo(fx,fy); ctx.lineTo(fx+Math.cos(a)*l,fy+Math.sin(a)*l); ctx.stroke();
  }
}
/* irregular watercolour blob: jittered ring smoothed with quadratics */
function wcBlob(ctx,cx,cy,rx,ry,color,seed,rough){
  var rnd=mulberry(seed), pts=[], n=14, i;
  for (i=0;i<n;i++){
    var a=i/n*Math.PI*2, j=1+(rnd()-0.5)*2*(rough||0.22);
    pts.push([cx+Math.cos(a)*rx*j, cy+Math.sin(a)*ry*j]);
  }
  ctx.fillStyle=color;
  ctx.beginPath();
  var mx=(pts[n-1][0]+pts[0][0])/2, my=(pts[n-1][1]+pts[0][1])/2;
  ctx.moveTo(mx,my);
  for (i=0;i<n;i++){
    var p=pts[i], q=pts[(i+1)%n];
    ctx.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2);
  }
  ctx.closePath(); ctx.fill();
}
function splatter(ctx,W,H,u,seed,colors,count,y0,y1){
  var rnd=mulberry(seed);
  for (var i=0;i<count;i++){
    ctx.fillStyle=colors[i%colors.length];
    ctx.globalAlpha=0.25+rnd()*0.55;
    circ(ctx,rnd()*W,(y0+rnd()*(y1-y0))*u,(1.2+rnd()*4.2)*u);
  }
  ctx.globalAlpha=1;
}
/* loose ink / brush stroke through points, slight double-pass wobble */
function inkStroke(ctx,pts,width,color,alpha){
  ctx.save(); ctx.globalAlpha=alpha===undefined?1:alpha;
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(pts[0][0],pts[0][1]);
  for (var i=1;i<pts.length-1;i++){
    var mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2;
    ctx.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
  }
  ctx.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
  ctx.stroke(); ctx.restore();
}
/* pointed watercolour leaf / petal with a centre vein */
function wcLeaf(ctx,x,y,len,wid,angle,color,vein,u){
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
  ctx.fillStyle=color;
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.bezierCurveTo(wid,-len*0.28,wid*0.72,-len*0.78,0,-len);
  ctx.bezierCurveTo(-wid*0.72,-len*0.78,-wid,-len*0.28,0,0);
  ctx.fill();
  if (vein){
    ctx.strokeStyle=vein; ctx.lineWidth=Math.max(1.2*u,len*0.014); ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(0,-len*0.06);
    ctx.quadraticCurveTo(wid*0.12,-len*0.5,0,-len*0.94); ctx.stroke();
  }
  ctx.restore();
}
function hollySprig(ctx,x,y,s,u,seed,angle){
  var rnd=mulberry(seed);
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle||0); ctx.scale(s,s);
  var greens=["rgba(29,92,56,0.88)","rgba(38,115,74,0.85)","rgba(20,69,44,0.9)"];
  for (var i=0;i<6;i++){
    var a=-2.4+i*0.85+(rnd()-0.5)*0.3;
    wcLeaf(ctx,Math.cos(a)*16*u,Math.sin(a)*16*u,(58+rnd()*30)*u,(20+rnd()*8)*u,
      a+Math.PI/2,greens[i%3],"rgba(220,240,220,0.5)",u);
  }
  [[0,0],[22,14],[-18,18],[8,30]].forEach(function(p){
    ctx.fillStyle="rgba(176,30,40,0.95)"; circ(ctx,p[0]*u,p[1]*u,11*u);
    ctx.fillStyle="rgba(255,255,255,0.7)"; circ(ctx,(p[0]-3.5)*u,(p[1]-3.5)*u,3.2*u);
  });
  ctx.restore();
}
function starShape(ctx,cx,cy,r,color,alpha){
  ctx.save(); ctx.globalAlpha=alpha===undefined?1:alpha; ctx.fillStyle=color;
  ctx.beginPath();
  for (var i=0;i<10;i++){
    var a=-Math.PI/2+i*Math.PI/5, rad=i%2?r*0.46:r;
    var px=cx+Math.cos(a)*rad, py=cy+Math.sin(a)*rad;
    if (i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
/* watercolour pine: stacked translucent scalloped washes + drooping strokes */
function wcPine(ctx,cx,baseY,h,w,u,seed,ornaments){
  var rnd=mulberry(seed), i, t;
  ctx.fillStyle="rgba(106,72,44,0.9)";
  ctx.fillRect(cx-13*u,baseY-52*u,26*u,56*u);
  var cols=["rgba(23,90,80,0.55)","rgba(31,115,88,0.55)","rgba(45,140,110,0.5)",
            "rgba(24,100,110,0.5)","rgba(63,160,120,0.45)"];
  var tiers=11;
  for (i=0;i<tiers;i++){
    t=i/(tiers-1);
    var ty=baseY-40*u-t*(h-90*u);
    var tw=w*(1-t*0.78)*(0.92+rnd()*0.16);
    wcBlob(ctx,cx+(rnd()-0.5)*14*u,ty,tw/2,h*0.085,cols[i%cols.length],seed+i*13,0.30);
    /* drooping branch strokes */
    ctx.lineCap="round";
    for (var b=0;b<7;b++){
      var bx=cx+(b/6-0.5)*tw*0.92;
      ctx.strokeStyle=cols[(i+b)%cols.length];
      ctx.lineWidth=(5+rnd()*5)*u;
      ctx.beginPath(); ctx.moveTo(cx,ty-h*0.035);
      ctx.quadraticCurveTo(bx,ty-h*0.01,bx+(rnd()-0.5)*16*u,ty+h*0.045);
      ctx.stroke();
    }
  }
  if (ornaments){
    var oc=["#c1273a","#f2c14e","#e88ca0","#fdf3d8","#d94f30"];
    for (i=0;i<34;i++){
      t=rnd();
      var oy=baseY-70*u-t*(h-170*u);
      var spread=w*(1-t*0.78)/2*0.86;
      var ox=cx+(rnd()*2-1)*spread;
      ctx.fillStyle=oc[i%oc.length]; ctx.globalAlpha=0.9;
      circ(ctx,ox,oy,(6+rnd()*6)*u);
      ctx.fillStyle="rgba(255,255,255,0.75)"; circ(ctx,ox-2.4*u,oy-2.4*u,2*u);
    }
    ctx.globalAlpha=1;
    /* dotted garland swags */
    ctx.strokeStyle="rgba(217,164,65,0.85)"; ctx.lineWidth=3.4*u; ctx.setLineDash([1,10*u]); ctx.lineCap="round";
    for (i=0;i<4;i++){
      t=i/3;
      var gy=baseY-h*(0.22+t*0.52), gw=w*(0.86-t*0.55);
      ctx.beginPath(); ctx.moveTo(cx-gw/2,gy);
      ctx.quadraticCurveTo(cx,gy+h*0.07,cx+gw/2,gy); ctx.stroke();
    }
    ctx.setLineDash([]);
  }
}
function fallingSnow(ctx,W,H,u,seed,count,color){
  var rnd=mulberry(seed);
  for (var i=0;i<count;i++){
    var x=rnd()*W, y=rnd()*H;
    if (i%7===0) snowflake(ctx,x,y,(9+rnd()*11)*u,0.5+rnd()*0.4,color);
    else {
      ctx.fillStyle=color||"rgba(255,255,255,0.85)";
      ctx.globalAlpha=0.35+rnd()*0.6;
      circ(ctx,x,y,(2+rnd()*3.6)*u);
    }
  }
  ctx.globalAlpha=1;
}

/* ink-outlined watercolour cottage: cx, baseY, w, h in px */
function wcCottage(ctx,cx,baseY,w,h,u,wall,roof,seed){
  var rnd=mulberry(seed), x=cx-w/2, top=baseY-h;
  /* smoke */
  ctx.fillStyle="rgba(255,255,255,0.85)";
  for (var i=0;i<3;i++) circ(ctx,cx+w*0.30+i*16*u,top-h*0.52-i*30*u,(13+i*7)*u);
  ctx.fillStyle="rgba(120,90,70,0.95)";
  ctx.fillRect(cx+w*0.24,top-h*0.42,w*0.13,h*0.34);
  ctx.fillStyle="rgba(255,255,255,0.95)";
  ctx.fillRect(cx+w*0.22,top-h*0.46,w*0.17,h*0.07);
  /* walls with a loose wash overlay */
  ctx.fillStyle=wall; ctx.fillRect(x,top,w,h);
  wcBlob(ctx,cx,baseY-h*0.45,w*0.52,h*0.5,"rgba(255,255,255,0.20)",seed+3,0.14);
  /* roof + snow */
  ctx.fillStyle=roof;
  ctx.beginPath();
  ctx.moveTo(x-w*0.12,top+h*0.04); ctx.lineTo(cx,top-h*0.46); ctx.lineTo(x+w*1.12,top+h*0.04);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.96)"; ctx.lineWidth=13*u; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath(); ctx.moveTo(x-w*0.10,top+h*0.01); ctx.lineTo(cx,top-h*0.46); ctx.lineTo(x+w*1.10,top+h*0.01);
  ctx.stroke();
  /* ink outline, slightly wobbly */
  inkStroke(ctx,[[x,baseY],[x,top],[cx,top-h*0.46],[x+w,top],[x+w,baseY]],4.4*u,"rgba(74,58,44,0.75)");
  /* door with wreath */
  ctx.fillStyle="rgba(92,58,36,0.97)";
  rr(ctx,cx-w*0.13,baseY-h*0.52,w*0.26,h*0.52,w*0.12); ctx.fill();
  inkStroke(ctx,[[cx-w*0.13,baseY],[cx-w*0.13,baseY-h*0.42],[cx,baseY-h*0.54],[cx+w*0.13,baseY-h*0.42],[cx+w*0.13,baseY]],3.6*u,"rgba(60,40,26,0.8)");
  ctx.strokeStyle="rgba(38,115,74,0.95)"; ctx.lineWidth=8*u;
  ctx.beginPath(); ctx.arc(cx,baseY-h*0.36,w*0.075,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle="#c1273a"; circ(ctx,cx,baseY-h*0.36+w*0.075,5.5*u);
  ctx.fillStyle="#f2c14e"; circ(ctx,cx+w*0.075,baseY-h*0.24,5*u);
  /* warm windows */
  [-0.32,0.32].forEach(function(off){
    var wx=cx+off*w-w*0.11, wy=top+h*0.20, ww=w*0.22, wh=h*0.30;
    glow(ctx,wx+ww/2,wy+wh/2,ww*1.05,"#ffca7a",0.6);
    ctx.fillStyle="rgba(255,217,138,0.97)"; ctx.fillRect(wx,wy,ww,wh);
    ctx.strokeStyle="rgba(74,58,44,0.85)"; ctx.lineWidth=3.6*u; ctx.strokeRect(wx,wy,ww,wh);
    ctx.beginPath(); ctx.moveTo(wx+ww/2,wy); ctx.lineTo(wx+ww/2,wy+wh);
    ctx.moveTo(wx,wy+wh/2); ctx.lineTo(wx+ww,wy+wh/2); ctx.stroke();
    ctx.fillStyle="rgba(255,255,255,0.95)"; ctx.fillRect(wx-4*u,wy-9*u,ww+8*u,10*u);
  });
  /* round attic window */
  glow(ctx,cx,top-h*0.14,w*0.13,"#ffca7a",0.65);
  ctx.fillStyle="rgba(255,217,138,0.97)"; circ(ctx,cx,top-h*0.14,w*0.065);
  ctx.strokeStyle="rgba(74,58,44,0.85)"; ctx.lineWidth=3.4*u;
  ctx.beginPath(); ctx.arc(cx,top-h*0.14,w*0.065,0,Math.PI*2); ctx.stroke();
  /* snow drift at the base */
  wcBlob(ctx,cx,baseY+6*u,w*0.58,26*u,"rgba(255,255,255,0.9)",seed+9,0.25);
}



/* flying reindeer silhouette, facing right, legs tucked in a gallop */
function flyingReindeer(ctx,x,y,s,color){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s);
  ctx.fillStyle=color; ctx.strokeStyle=color; ctx.lineCap="round";
  /* body */
  ctx.beginPath();
  ctx.moveTo(-92,-6);
  ctx.bezierCurveTo(-70,-34,10,-42,58,-30);
  ctx.bezierCurveTo(92,-22,100,2,82,20);
  ctx.bezierCurveTo(58,38,-30,40,-68,26);
  ctx.bezierCurveTo(-94,16,-102,8,-92,-6);
  ctx.closePath(); ctx.fill();
  /* neck + head */
  ctx.beginPath();
  ctx.moveTo(52,-26);
  ctx.bezierCurveTo(78,-58,96,-76,118,-84);
  ctx.lineTo(152,-72); ctx.lineTo(154,-56);
  ctx.bezierCurveTo(128,-48,108,-38,94,-18);
  ctx.bezierCurveTo(82,0,74,14,66,24);
  ctx.lineTo(38,10);
  ctx.bezierCurveTo(44,-6,48,-16,52,-26);
  ctx.closePath(); ctx.fill();
  /* tail */
  ctx.beginPath(); ctx.moveTo(-90,-14); ctx.lineTo(-118,-30); ctx.lineTo(-104,4); ctx.closePath(); ctx.fill();
  /* legs: front pair reaching forward, back pair trailing */
  ctx.lineWidth=15;
  ctx.beginPath(); ctx.moveTo(58,22); ctx.quadraticCurveTo(96,34,128,26); ctx.stroke();
  ctx.lineWidth=13;
  ctx.beginPath(); ctx.moveTo(44,28); ctx.quadraticCurveTo(76,48,104,48); ctx.stroke();
  ctx.lineWidth=15;
  ctx.beginPath(); ctx.moveTo(-62,24); ctx.quadraticCurveTo(-102,38,-136,30); ctx.stroke();
  ctx.lineWidth=13;
  ctx.beginPath(); ctx.moveTo(-48,30); ctx.quadraticCurveTo(-80,54,-110,58); ctx.stroke();
  /* antlers */
  ctx.lineWidth=8;
  [[112,-82,96,-140],[126,-80,124,-146]].forEach(function(a){
    ctx.beginPath(); ctx.moveTo(a[0],a[1]);
    ctx.quadraticCurveTo((a[0]+a[2])/2-10,(a[1]+a[3])/2,a[2],a[3]); ctx.stroke();
    ctx.lineWidth=6;
    ctx.beginPath(); ctx.moveTo(a[0]-6,a[1]-26); ctx.lineTo(a[0]-30,a[1]-40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(a[2]+4,a[3]+24); ctx.lineTo(a[2]-18,a[3]+10); ctx.stroke();
    ctx.lineWidth=8;
  });
  ctx.restore();
}

/* ================= illustrated cover images =================
   Four animal covers are full-bleed illustrations in assets/; they are
   preloaded once and drawn cover-fit, so preview, PNG and video all
   composite the same artwork. On load, thumbnails and preview refresh. */
var COVER_IMAGES={};
[["pugStocking","img/pugStocking.webp","#0d4a36"],
 ["highlandDawn","img/highlandDawn.webp","#f6cdb4"],
 ["penguinsSlope","img/penguinsSlope.webp","#1b2a5e"],
 ["kittensGift","img/kittensGift.webp","#12294f"]].filter(function(item){
   return TEMPLATES.some(function(tp){ return tp.scene===item[0]; });
 }).forEach(function(item){
  var img=new Image();
  img.onload=function(){
    try{ buildShowcase(); buildTplGrid(); redraw(); }catch(e){}
  };
  img.src=ASSET_BASE+item[1];
  COVER_IMAGES[item[0]]={ img:img, bg:item[2] };
});
function drawCoverImage(ctx,W,H,scene){
  var entry=COVER_IMAGES[scene], u=Math.min(W,H)/1000;
  ctx.fillStyle=entry.bg; ctx.fillRect(0,0,W,H);
  var img=entry.img;
  if (img.complete && img.naturalWidth){
    var sc=Math.max(W/img.naturalWidth,H/img.naturalHeight);
    var dw=img.naturalWidth*sc, dh=img.naturalHeight*sc;
    ctx.drawImage(img,(W-dw)/2,(H-dh)/2,dw,dh);
  } else {
    sparkle(ctx,W/2,H/2,42*u,"rgba(255,255,255,0.8)",0.9);
  }
}

/* ================= scenes ================= */
function drawScene(ctx,W,H,scene){
  var u=Math.min(W,H)/1000, rnd, i, g;
  if (BDAY_SCENES[scene]){
    var sc=BDAY_SCENES[scene], key=scene+"|"+W+"x"+H, bgc=BD_BG_CACHE[key];
    if (sc.file){ bdDrawArt(ctx,W,H,sc); if (sc.fx){ ctx.save(); sc.fx(ctx,W,H,u,COVER_T); ctx.restore(); } return; }
    if (!bgc){
      bgc=document.createElement("canvas"); bgc.width=W; bgc.height=H;
      sc.bg(bgc.getContext("2d"),W,H,u);
      if (W<=1000) BD_BG_CACHE[key]=bgc;
    }
    ctx.drawImage(bgc,0,0);
    if (sc.fx){ ctx.save(); sc.fx(ctx,W,H,u,COVER_T); ctx.restore(); }
    return;
  }
  if (COVER_IMAGES[scene]){
    drawCoverImage(ctx,W,H,scene);
  }
  else if (scene==="wcTree"){
    /* watercolour tree alone on cream paper, paint splatter, title below */
    paper(ctx,W,H,u,"#fffaf0","#f3e8d2",101);
    wcBlob(ctx,W/2,560*u,380*u,450*u,"rgba(140,190,180,0.20)",102,0.32);
    wcBlob(ctx,W/2,520*u,290*u,360*u,"rgba(120,175,190,0.16)",103,0.32);
    /* snowy ground wash */
    wcBlob(ctx,W/2,1015*u,400*u,85*u,"rgba(170,200,225,0.35)",104,0.25);
    wcBlob(ctx,W/2,1035*u,320*u,60*u,"rgba(255,255,255,0.55)",105,0.25);
    wcPine(ctx,W/2,1010*u,820*u,560*u,u,110,true);
    glow(ctx,W/2,168*u,95*u,"#ffd98a",0.75);
    starShape(ctx,W/2,168*u,46*u,"#e3a008",0.95);
    starShape(ctx,W/2,168*u,30*u,"#f7cf5c",0.95);
    gift(ctx,168*u,952*u,104*u,82*u,"rgba(163,24,42,0.92)","#f2c14e");
    gift(ctx,W-282*u,962*u,96*u,74*u,"rgba(29,92,110,0.92)","#fdf3d8");
    gift(ctx,W-196*u,1002*u,70*u,54*u,"rgba(217,164,65,0.95)","#7a1f2b");
    splatter(ctx,W,H,u,120,["#2e7d6b","#c1273a","#d9a441","#5b8fb9"],90,60,1120);
    hollySprig(ctx,104*u,124*u,0.8,u,130,0.5);
    hollySprig(ctx,W-104*u,124*u,0.8,u,131,-0.5);
  }
  else if (scene==="gingerbread"){
    /* one big gingerbread house close-up at dusk: icing, candy, warm windows */
    paper(ctx,W,H,u,"#39406e","#232a4e",1101);
    wcBlob(ctx,240*u,420*u,420*u,320*u,"rgba(120,110,180,0.35)",1102,0.30);
    wcBlob(ctx,780*u,380*u,400*u,300*u,"rgba(80,140,170,0.30)",1103,0.30);
    var rndG=mulberry(1110);
    for (i=0;i<70;i++){
      ctx.fillStyle="rgba(255,246,216,"+(0.35+rndG()*0.6)+")";
      circ(ctx,rndG()*W,(60+rndG()*620)*u,(1.6+rndG()*3)*u);
    }
    sparkle(ctx,150*u,430*u,20*u,"#ffe9b0",0.9);
    sparkle(ctx,868*u,470*u,16*u,"#ffe9b0",0.85);
    sparkle(ctx,792*u,300*u,13*u,"#ffffff",0.8);
    /* crescent moon */
    glow(ctx,138*u,330*u,90*u,"#ffe9b0",0.55);
    ctx.fillStyle="rgba(255,240,196,0.96)"; circ(ctx,138*u,330*u,44*u);
    ctx.fillStyle="rgba(57,64,110,0.96)"; circ(ctx,164*u,316*u,40*u);
    wcPine(ctx,104*u,1180*u,640*u,300*u,u,1120,true);
    wcPine(ctx,900*u,1180*u,680*u,320*u,u,1130,true);
    wcBlob(ctx,W/2,1268*u,660*u,240*u,"rgba(240,246,252,0.97)",1140,0.14);
    wcBlob(ctx,W/2,1212*u,520*u,130*u,"rgba(190,210,235,0.45)",1141,0.20);
    /* chimney with icing cap and smoke */
    ctx.fillStyle="rgba(122,69,37,0.98)"; ctx.fillRect(648*u,404*u,84*u,190*u);
    ctx.fillStyle="rgba(255,252,246,0.97)";
    rr(ctx,634*u,378*u,112*u,44*u,20*u); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.8)";
    circ(ctx,700*u,336*u,20*u); circ(ctx,728*u,292*u,27*u); circ(ctx,764*u,242*u,35*u);
    /* walls */
    ctx.fillStyle="rgba(154,90,48,0.98)";
    rr(ctx,268*u,648*u,464*u,472*u,26*u); ctx.fill();
    wcBlob(ctx,392*u,860*u,150*u,220*u,"rgba(186,120,68,0.5)",1150,0.14);
    wcBlob(ctx,620*u,880*u,140*u,210*u,"rgba(122,69,37,0.45)",1151,0.14);
    /* icing dot trim down both wall edges */
    ctx.fillStyle="rgba(255,252,246,0.95)";
    for (i=0;i<11;i++){
      circ(ctx,292*u,(692+i*40)*u,9*u);
      circ(ctx,708*u,(692+i*40)*u,9*u);
    }
    /* roof */
    ctx.fillStyle="rgba(124,69,37,0.98)";
    ctx.beginPath();
    ctx.moveTo(206*u,672*u); ctx.lineTo(W/2,348*u); ctx.lineTo(794*u,672*u);
    ctx.quadraticCurveTo(W/2,724*u,206*u,672*u);
    ctx.closePath(); ctx.fill();
    wcBlob(ctx,W/2,520*u,240*u,130*u,"rgba(160,98,54,0.5)",1152,0.16);
    /* icing snow along the slopes, with drips */
    ctx.strokeStyle="rgba(255,252,246,0.97)"; ctx.lineCap="round"; ctx.lineJoin="round";
    ctx.lineWidth=44*u;
    ctx.beginPath(); ctx.moveTo(224*u,656*u); ctx.lineTo(W/2,362*u); ctx.lineTo(776*u,656*u); ctx.stroke();
    ctx.lineWidth=30*u;
    ctx.beginPath(); ctx.moveTo(206*u,672*u); ctx.quadraticCurveTo(W/2,724*u,794*u,672*u); ctx.stroke();
    ctx.fillStyle="rgba(255,252,246,0.97)";
    for (i=0;i<13;i++){
      var dx=(252+i*41.5)*u, dy=(700-Math.abs(i-6)*4.4)*u;
      circ(ctx,dx,dy,(13+((i*37)%14))*u);
    }
    /* candy dots and lollipop swirls on the roof */
    var candy=["#c1273a","#2e9e6b","#f2c14e","#e88ca0","#fdf3d8"];
    for (i=0;i<22;i++){
      var cy2=(470+rndG()*180)*u, spread=(cy2/u-348)*0.82;
      ctx.fillStyle=candy[i%5]; ctx.globalAlpha=0.95;
      circ(ctx,W/2+(rndG()*2-1)*spread*u,cy2,(9+rndG()*6)*u);
      ctx.fillStyle="rgba(255,255,255,0.8)";
      circ(ctx,W/2+(rndG()*2-1)*spread*u-3*u,cy2-3*u,2.6*u);
    }
    ctx.globalAlpha=1;
    [[392,548],[608,548]].forEach(function(lp){
      ctx.fillStyle="#fdf3d8"; circ(ctx,lp[0]*u,lp[1]*u,34*u);
      ctx.strokeStyle="#c1273a"; ctx.lineWidth=9*u; ctx.lineCap="round";
      ctx.beginPath();
      for (var a=0;a<Math.PI*5;a+=0.35){
        var rad2=3+a*1.9, px2=lp[0]*u+Math.cos(a)*rad2*u, py2=lp[1]*u+Math.sin(a)*rad2*u;
        if (a===0) ctx.moveTo(px2,py2); else ctx.lineTo(px2,py2);
      }
      ctx.stroke();
    });
    /* round gable window */
    glow(ctx,W/2,596*u,96*u,"#ffca7a",0.85);
    ctx.fillStyle="rgba(255,217,138,0.98)"; circ(ctx,W/2,596*u,54*u);
    ctx.strokeStyle="rgba(255,252,246,0.97)"; ctx.lineWidth=10*u;
    ctx.beginPath(); ctx.arc(W/2,596*u,54*u,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle="rgba(124,69,37,0.9)"; ctx.lineWidth=7*u;
    ctx.beginPath(); ctx.moveTo(W/2,544*u); ctx.lineTo(W/2,648*u);
    ctx.moveTo(W/2-52*u,596*u); ctx.lineTo(W/2+52*u,596*u); ctx.stroke();
    /* string lights under the eave */
    ctx.strokeStyle="rgba(40,30,40,0.7)"; ctx.lineWidth=3.4*u;
    ctx.beginPath(); ctx.moveTo(238*u,706*u);
    ctx.quadraticCurveTo(W/2,776*u,762*u,706*u); ctx.stroke();
    for (i=0;i<13;i++){
      var lt=i/12, lx=(238+lt*524)*u;
      var ly=(706+Math.sin(lt*Math.PI)*52)*u;
      glow(ctx,lx,ly+12*u,26*u,candy[i%5],0.75);
      ctx.fillStyle=candy[i%5]; circ(ctx,lx,ly+12*u,9*u);
      ctx.fillStyle="rgba(255,255,255,0.85)"; circ(ctx,lx-3*u,ly+9*u,2.8*u);
    }
    /* side windows with icing frames and candy hearts */
    [356,644].forEach(function(wx){
      glow(ctx,wx*u,872*u,110*u,"#ffca7a",0.8);
      ctx.fillStyle="rgba(255,217,138,0.98)";
      rr(ctx,(wx-58)*u,800*u,116*u,144*u,18*u); ctx.fill();
      ctx.strokeStyle="rgba(255,252,246,0.97)"; ctx.lineWidth=10*u;
      rr(ctx,(wx-58)*u,800*u,116*u,144*u,18*u); ctx.stroke();
      ctx.strokeStyle="rgba(124,69,37,0.9)"; ctx.lineWidth=7*u;
      ctx.beginPath(); ctx.moveTo(wx*u,804*u); ctx.lineTo(wx*u,940*u);
      ctx.moveTo((wx-54)*u,872*u); ctx.lineTo((wx+54)*u,872*u); ctx.stroke();
      ctx.fillStyle="rgba(255,252,246,0.97)";
      rr(ctx,(wx-72)*u,778*u,144*u,30*u,15*u); ctx.fill();
      ctx.fillStyle="#c1273a";
      ctx.save(); ctx.translate(wx*u,760*u); ctx.scale(u,u);
      ctx.beginPath();
      ctx.moveTo(0,16);
      ctx.bezierCurveTo(-30,-8,-16,-34,0,-18);
      ctx.bezierCurveTo(16,-34,30,-8,0,16);
      ctx.fill(); ctx.restore();
    });
    /* candy-cane pillars */
    [246,754].forEach(function(px){
      for (i=0;i<12;i++){
        ctx.fillStyle=i%2?"rgba(193,39,58,0.96)":"rgba(255,252,246,0.97)";
        rr(ctx,(px-17)*u,(700+i*36)*u,34*u,38*u,14*u); ctx.fill();
      }
      ctx.fillStyle="rgba(255,252,246,0.97)"; circ(ctx,px*u,690*u,24*u);
      ctx.fillStyle="#c1273a"; circ(ctx,px*u,690*u,11*u);
    });
    /* arched door with wreath */
    ctx.fillStyle="rgba(110,61,31,0.98)";
    rr(ctx,424*u,862*u,152*u,258*u,72*u); ctx.fill();
    ctx.strokeStyle="rgba(255,252,246,0.95)"; ctx.lineWidth=8*u; ctx.setLineDash([1,17*u]); ctx.lineCap="round";
    rr(ctx,438*u,876*u,124*u,232*u,60*u); ctx.stroke();
    ctx.setLineDash([]);
    for (i=0;i<14;i++){
      var wa2=i/14*Math.PI*2;
      wcLeaf(ctx,W/2+Math.cos(wa2)*46*u,946*u+Math.sin(wa2)*46*u,40*u,15*u,wa2+Math.PI/2,
        i%2?"rgba(38,115,74,0.95)":"rgba(24,84,50,0.95)","rgba(220,240,220,0.5)",u);
      if (i%3===0){ ctx.fillStyle="#c1273a"; circ(ctx,W/2+Math.cos(wa2)*52*u,946*u+Math.sin(wa2)*52*u,7*u); }
    }
    bow(ctx,W/2,1000*u,0.62*u);
    ctx.fillStyle="#f2c14e"; circ(ctx,556*u,1010*u,9*u);
    /* gumdrop path and lollipops */
    for (i=0;i<9;i++){
      var gx=(330+i*42.5)*u;
      ctx.fillStyle=candy[i%5];
      ctx.beginPath(); ctx.ellipse(gx,1152*u,24*u,30*u,0,Math.PI,0); ctx.fill();
      ctx.fillStyle="rgba(255,255,255,0.75)";
      circ(ctx,gx-7*u,1136*u,3*u); circ(ctx,gx+6*u,1128*u,2.6*u);
    }
    [[196,1064],[806,1064]].forEach(function(lp){
      ctx.strokeStyle="rgba(255,252,246,0.95)"; ctx.lineWidth=10*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(lp[0]*u,lp[1]*u); ctx.lineTo(lp[0]*u,(lp[1]+130)*u); ctx.stroke();
      ctx.fillStyle="#fdf3d8"; circ(ctx,lp[0]*u,(lp[1]-46)*u,46*u);
      ctx.strokeStyle="#2e9e6b"; ctx.lineWidth=11*u;
      ctx.beginPath();
      for (var a2=0;a2<Math.PI*5;a2+=0.35){
        var rad3=4+a2*2.6, px3=lp[0]*u+Math.cos(a2)*rad3*u, py3=(lp[1]-46)*u+Math.sin(a2)*rad3*u;
        if (a2===0) ctx.moveTo(px3,py3); else ctx.lineTo(px3,py3);
      }
      ctx.stroke();
    });
    gift(ctx,120*u,1196*u,92*u,72*u,"rgba(163,24,42,0.94)","#f2c14e");
    gift(ctx,796*u,1206*u,84*u,66*u,"rgba(29,92,110,0.94)","#fdf3d8");
    fallingSnow(ctx,W,H*0.9,u,1160,90,"rgba(255,255,255,0.9)");
    splatter(ctx,W,H,u,1170,["#f2c14e","#e88ca0","#fdf3d8"],30,60,640);
  }
  else if (scene==="wcVillage"){
    /* ink-and-watercolour snow village in daylight */
    paper(ctx,W,H,u,"#fdf6e8","#eef3f2",701);
    wcBlob(ctx,W/2,330*u,560*u,340*u,"rgba(165,205,235,0.42)",702,0.28);
    glow(ctx,838*u,196*u,120*u,"#ffe9b0",0.8);
    circ(ctx,838*u,196*u,44*u); ctx.fillStyle="rgba(247,207,92,0.9)"; circ(ctx,838*u,196*u,44*u);
    /* rolling hills */
    wcBlob(ctx,180*u,820*u,460*u,240*u,"rgba(205,228,240,0.75)",703,0.20);
    wcBlob(ctx,830*u,850*u,460*u,250*u,"rgba(190,218,238,0.7)",704,0.20);
    wcBlob(ctx,W/2,1240*u,660*u,330*u,"rgba(255,255,255,0.95)",705,0.16);
    wcBlob(ctx,W/2,1160*u,540*u,210*u,"rgba(205,228,245,0.5)",706,0.20);
    /* winding path */
    ctx.strokeStyle="rgba(190,205,225,0.85)"; ctx.lineWidth=52*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(500*u,1010*u);
    ctx.bezierCurveTo(430*u,1120*u,590*u,1200*u,500*u,1400*u); ctx.stroke();
    ctx.strokeStyle="rgba(150,175,205,0.7)"; ctx.lineWidth=4*u; ctx.setLineDash([2,26*u]);
    ctx.beginPath(); ctx.moveTo(500*u,1010*u);
    ctx.bezierCurveTo(430*u,1120*u,590*u,1200*u,500*u,1400*u); ctx.stroke();
    ctx.setLineDash([]);
    /* cottages */
    wcCottage(ctx,196*u,1006*u,250*u,230*u,u,"rgba(232,180,150,0.95)","rgba(163,60,50,0.95)",710);
    wcCottage(ctx,806*u,1018*u,262*u,244*u,u,"rgba(190,214,228,0.95)","rgba(70,100,130,0.95)",720);
    wcCottage(ctx,500*u,964*u,300*u,286*u,u,"rgba(250,238,210,0.97)","rgba(120,74,44,0.95)",730);
    wcCottage(ctx,96*u,1160*u,190*u,176*u,u,"rgba(214,232,205,0.95)","rgba(52,105,74,0.95)",740);
    wcCottage(ctx,912*u,1172*u,196*u,182*u,u,"rgba(246,214,200,0.95)","rgba(150,64,74,0.95)",750);
    wcPine(ctx,356*u,1052*u,300*u,170*u,u,760,false);
    wcPine(ctx,660*u,1040*u,330*u,186*u,u,770,false);
    wcPine(ctx,60*u,900*u,240*u,140*u,u,780,false);
    wcPine(ctx,950*u,892*u,252*u,146*u,u,790,false);
    /* snowman */
    var smx=330*u, smy=1210*u;
    ctx.fillStyle="rgba(255,255,255,0.98)";
    circ(ctx,smx,smy,58*u); circ(ctx,smx,smy-88*u,42*u); circ(ctx,smx,smy-152*u,30*u);
    ctx.strokeStyle="rgba(150,185,220,0.8)"; ctx.lineWidth=3.4*u;
    ctx.beginPath(); ctx.arc(smx,smy,58*u,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(smx,smy-88*u,42*u,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle="#2b2118"; circ(ctx,smx-11*u,smy-158*u,4.4*u); circ(ctx,smx+11*u,smy-158*u,4.4*u);
    ctx.fillStyle="#e86a2a";
    ctx.beginPath(); ctx.moveTo(smx,smy-150*u); ctx.lineTo(smx+40*u,smy-143*u); ctx.lineTo(smx,smy-140*u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="#7a4c24"; ctx.lineWidth=6*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(smx-38*u,smy-96*u); ctx.lineTo(smx-96*u,smy-140*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(smx+38*u,smy-96*u); ctx.lineTo(smx+96*u,smy-132*u); ctx.stroke();
    ctx.fillStyle="#c1273a"; ctx.fillRect(smx-30*u,smy-128*u,60*u,17*u);
    ctx.fillRect(smx+14*u,smy-112*u,19*u,52*u);
    ctx.fillStyle="#2b2118"; circ(ctx,smx,smy-92*u,5*u); circ(ctx,smx,smy-66*u,5*u);
    /* fence */
    ctx.strokeStyle="rgba(122,84,52,0.9)"; ctx.lineWidth=7*u; ctx.lineCap="round";
    for (i=0;i<6;i++){
      var fxx=(612+i*52)*u;
      ctx.beginPath(); ctx.moveTo(fxx,1188*u); ctx.lineTo(fxx,1276*u); ctx.stroke();
    }
    ctx.lineWidth=6*u;
    ctx.beginPath(); ctx.moveTo(596*u,1218*u); ctx.lineTo(892*u,1218*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(596*u,1252*u); ctx.lineTo(892*u,1252*u); ctx.stroke();
    fallingSnow(ctx,W,H*0.9,u,795,70,"rgba(150,185,220,0.85)");
    splatter(ctx,W,H,u,798,["#7fa8c9","#d98a7a","#d9a441"],30,60,640);
  }
  else if (scene==="polarBear"){
    /* fantasy: Santa riding a glowing giant polar bear under the aurora */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#040b24"); g.addColorStop(0.42,"#0a2148");
    g.addColorStop(0.72,"#12405e"); g.addColorStop(1,"#1a5a74");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,1901,170,0.62);
    /* aurora curtains */
    ctx.save(); ctx.globalCompositeOperation="lighter"; ctx.lineCap="round";
    var auroraCols=["rgba(64,255,170,","rgba(46,230,200,","rgba(90,200,255,","rgba(150,255,190,"];
    for (i=0;i<5;i++){
      ctx.strokeStyle=auroraCols[i%4]+(0.22-i*0.028)+")";
      ctx.lineWidth=(120-i*17)*u;
      ctx.beginPath();
      ctx.moveTo(-80*u,(330-i*46)*u);
      ctx.bezierCurveTo(240*u,(150-i*38)*u,470*u,(430-i*44)*u,720*u,(240-i*40)*u);
      ctx.bezierCurveTo(860*u,(150-i*36)*u,980*u,(250-i*38)*u,1090*u,(180-i*34)*u);
      ctx.stroke();
    }
    ctx.restore();
    sparkle(ctx,150*u,300*u,20*u,"#d8fff0",0.95);
    sparkle(ctx,880*u,470*u,16*u,"#ffffff",0.9);
    sparkle(ctx,760*u,180*u,13*u,"#ffe9b0",0.9);
    /* ice mountains flanking the gorge */
    [[0,"#1e4672"],[1,"#1a3d66"]].forEach(function(side){
      var f=side[0]?-1:1, ox=side[0]?W:0;
      ctx.fillStyle=side[1];
      ctx.beginPath();
      ctx.moveTo(ox,1080*u);
      ctx.lineTo(ox,540*u);
      ctx.lineTo(ox+f*150*u,720*u);
      ctx.lineTo(ox+f*265*u,500*u);
      ctx.lineTo(ox+f*400*u,880*u);
      ctx.lineTo(ox+f*430*u,1080*u);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(190,225,250,0.55)"; ctx.lineWidth=6*u; ctx.lineJoin="round";
      ctx.beginPath();
      ctx.moveTo(ox+f*118*u,660*u); ctx.lineTo(ox+f*150*u,720*u); ctx.lineTo(ox+f*196*u,640*u);
      ctx.moveTo(ox+f*228*u,580*u); ctx.lineTo(ox+f*265*u,500*u); ctx.lineTo(ox+f*310*u,600*u);
      ctx.stroke();
      ctx.strokeStyle="rgba(120,190,230,0.28)"; ctx.lineWidth=10*u;
      ctx.beginPath();
      ctx.moveTo(ox+f*60*u,1080*u); ctx.lineTo(ox+f*190*u,760*u);
      ctx.moveTo(ox+f*210*u,1080*u); ctx.lineTo(ox+f*330*u,820*u);
      ctx.stroke();
    });
    /* distant pines on the horizon */
    for (i=0;i<9;i++) pine(ctx,(70+i*108)*u,1052*u,(90+((i*37)%50))*u,"#0d2c42",true);
    /* snowfield */
    g=ctx.createLinearGradient(0,1000*u,0,H);
    g.addColorStop(0,"#e8f4fd"); g.addColorStop(0.55,"#c4def4"); g.addColorStop(1,"#93bde2");
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(0,1062*u);
    ctx.quadraticCurveTo(W*0.3,1006*u,W*0.55,1046*u);
    ctx.quadraticCurveTo(W*0.82,1082*u,W,1038*u);
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.45)";
    [[190,1210,240,42],[790,1260,280,48],[500,1340,340,52]].forEach(function(d){
      ctx.beginPath(); ctx.ellipse(d[0]*u,d[1]*u,d[2]*u,d[3]*u,0,0,Math.PI*2); ctx.fill();
    });
    /* paw prints trailing behind */
    ctx.fillStyle="rgba(110,160,205,0.5)";
    [[120,1180],[205,1218],[95,1268],[185,1310]].forEach(function(p){
      ctx.beginPath(); ctx.ellipse(p[0]*u,p[1]*u,26*u,19*u,0.4,0,Math.PI*2); ctx.fill();
      circ(ctx,(p[0]+30)*u,(p[1]-16)*u,8*u); circ(ctx,(p[0]+12)*u,(p[1]-26)*u,8*u);
    });
    /* bear shadow + ice glow */
    ctx.fillStyle="rgba(46,96,150,0.35)";
    ctx.beginPath(); ctx.ellipse(520*u,1168*u,360*u,44*u,0,0,Math.PI*2); ctx.fill();
    glow(ctx,520*u,800*u,470*u,"#7fd4ff",0.5);
    glow(ctx,520*u,760*u,320*u,"#b8ecff",0.45);
    /* far legs */
    ctx.fillStyle="#aecfe9";
    [[338,1132],[648,1122]].forEach(function(l){
      ctx.beginPath();
      ctx.moveTo((l[0]-46)*u,868*u);
      ctx.bezierCurveTo((l[0]-30)*u,960*u,(l[0]-34)*u,1050*u,(l[0]-36)*u,l[1]*u);
      ctx.lineTo((l[0]+36)*u,l[1]*u);
      ctx.bezierCurveTo((l[0]+38)*u,1040*u,(l[0]+44)*u,950*u,(l[0]+48)*u,868*u);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse((l[0]+16)*u,(l[1]+8)*u,52*u,22*u,0,0,Math.PI*2); ctx.fill();
    });
    /* tail */
    ctx.fillStyle="#eef7ff"; circ(ctx,208*u,762*u,50*u);
    ctx.fillStyle="rgba(160,200,235,0.6)"; circ(ctx,196*u,782*u,34*u);
    /* body */
    g=ctx.createLinearGradient(0,560*u,0,980*u);
    g.addColorStop(0,"#ffffff"); g.addColorStop(0.55,"#eef7ff"); g.addColorStop(1,"#bcd9f2");
    ctx.save();
    ctx.shadowColor="rgba(110,210,255,0.85)"; ctx.shadowBlur=64*u;
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(212*u,806*u);
    ctx.bezierCurveTo(228*u,648*u,378*u,556*u,545*u,572*u);
    ctx.bezierCurveTo(685*u,585*u,772*u,658*u,792*u,768*u);
    ctx.bezierCurveTo(806*u,872*u,718*u,952*u,556*u,966*u);
    ctx.lineTo(368*u,966*u);
    ctx.bezierCurveTo(262*u,960*u,198*u,902*u,212*u,806*u);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    /* belly + flank shading, fur strokes */
    ctx.fillStyle="rgba(150,195,232,0.35)";
    ctx.beginPath(); ctx.ellipse(500*u,905*u,270*u,74*u,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="rgba(140,185,225,0.55)"; ctx.lineWidth=4*u; ctx.lineCap="round";
    rnd=mulberry(1920);
    for (i=0;i<70;i++){
      var fx=(260+rnd()*470)*u, fy=(640+rnd()*290)*u;
      ctx.beginPath(); ctx.moveTo(fx,fy);
      ctx.quadraticCurveTo(fx+10*u,fy+22*u,fx+(rnd()-0.5)*16*u,fy+44*u); ctx.stroke();
    }
    /* haunch + shoulder modelling */
    ctx.fillStyle="rgba(165,205,238,0.4)";
    ctx.beginPath(); ctx.ellipse(330*u,800*u,105*u,140*u,0.25,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(668*u,790*u,92*u,132*u,-0.2,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.55)";
    ctx.beginPath(); ctx.ellipse(470*u,660*u,230*u,74*u,-0.06,0,Math.PI*2); ctx.fill();
    /* near legs, mid-stride, tapered with a joint */
    g=ctx.createLinearGradient(0,860*u,0,1170*u);
    g.addColorStop(0,"#f4faff"); g.addColorStop(1,"#bcd9f2");
    ctx.fillStyle=g;
    ctx.beginPath(); /* back leg */
    ctx.moveTo(252*u,856*u);
    ctx.bezierCurveTo(300*u,940*u,292*u,1030*u,276*u,1136*u);
    ctx.lineTo(356*u,1136*u);
    ctx.bezierCurveTo(362*u,1020*u,378*u,930*u,386*u,856*u);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(326*u,1148*u,62*u,25*u,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); /* front leg reaching forward */
    ctx.moveTo(622*u,856*u);
    ctx.bezierCurveTo(662*u,950*u,700*u,1040*u,726*u,1128*u);
    ctx.lineTo(806*u,1114*u);
    ctx.bezierCurveTo(776*u,1010*u,756*u,926*u,748*u,856*u);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(776*u,1128*u,62*u,25*u,-0.1,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(150,195,232,0.45)";
    ctx.beginPath(); ctx.ellipse(300*u,1000*u,30*u,110*u,0.08,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(700*u,1000*u,28*u,104*u,-0.28,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="rgba(110,160,205,0.8)"; ctx.lineWidth=4.5*u; ctx.lineCap="round";
    [[306,1144],[340,1146],[748,1124],[782,1120]].forEach(function(t){
      ctx.beginPath(); ctx.moveTo(t[0]*u,t[1]*u); ctx.lineTo((t[0]+6)*u,(t[1]+16)*u); ctx.stroke();
    });
    /* head, profile facing right */
    ctx.save();
    ctx.shadowColor="rgba(110,210,255,0.7)"; ctx.shadowBlur=44*u;
    ctx.fillStyle="#f7fcff";
    ctx.beginPath(); ctx.ellipse(798*u,692*u,108*u,94*u,0.14,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); /* snout */
    ctx.moveTo(842*u,648*u);
    ctx.bezierCurveTo(918*u,652*u,952*u,694*u,946*u,732*u);
    ctx.bezierCurveTo(940*u,770*u,888*u,788*u,838*u,780*u);
    ctx.bezierCurveTo(806*u,742*u,808*u,684*u,842*u,648*u);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle="#e8f4fd"; circ(ctx,742*u,602*u,36*u); /* ear */
    ctx.fillStyle="#c9dff2"; circ(ctx,742*u,606*u,19*u);
    ctx.fillStyle="rgba(150,195,232,0.4)";
    ctx.beginPath(); ctx.ellipse(800*u,756*u,72*u,34*u,0.2,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#22344a"; /* nose */
    ctx.beginPath(); ctx.ellipse(930*u,716*u,24*u,17*u,0.5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.8)"; circ(ctx,922*u,708*u,6*u);
    ctx.strokeStyle="#5a7c9c"; ctx.lineWidth=5*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(918*u,744*u);
    ctx.quadraticCurveTo(884*u,766*u,848*u,758*u); ctx.stroke();
    ctx.fillStyle="#1c2c40"; circ(ctx,826*u,674*u,11*u); /* eye */
    ctx.fillStyle="#ffffff"; circ(ctx,830*u,669*u,4*u);
    ctx.strokeStyle="rgba(140,185,225,0.7)"; ctx.lineWidth=4*u;
    ctx.beginPath(); ctx.moveTo(800*u,646*u);
    ctx.quadraticCurveTo(828*u,634*u,852*u,646*u); ctx.stroke();
    /* aurora rim light along the back */
    ctx.strokeStyle="rgba(140,255,210,0.85)"; ctx.lineWidth=7*u; ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(252*u,726*u);
    ctx.bezierCurveTo(330*u,606*u,470*u,562*u,590*u,580*u);
    ctx.bezierCurveTo(690*u,594*u,756*u,650*u,786*u,724*u);
    ctx.stroke();
    glow(ctx,470*u,600*u,190*u,"#64ffb4",0.28);
    /* ---- Santa riding on the bear's back ---- */
    /* gift sack behind him */
    ctx.fillStyle="#7a4a26";
    ctx.beginPath();
    ctx.moveTo(258*u,612*u);
    ctx.bezierCurveTo(228*u,492*u,262*u,398*u,338*u,382*u);
    ctx.bezierCurveTo(406*u,368*u,442*u,440*u,430*u,540*u);
    ctx.bezierCurveTo(422*u,606*u,368*u,640*u,316*u,636*u);
    ctx.bezierCurveTo(282*u,634*u,264*u,630*u,258*u,612*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(0,0,0,0.18)";
    ctx.beginPath(); ctx.ellipse(300*u,540*u,52*u,96*u,0.25,0,Math.PI*2); ctx.fill();
    gift(ctx,286*u,330*u,86*u,68*u,"#b01e28","#f2c14e");
    gift(ctx,356*u,352*u,66*u,54*u,"#1d7a5f","#fdf3d8");
    ctx.strokeStyle="#e05260"; ctx.lineWidth=13*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(330*u,392*u); ctx.lineTo(330*u,322*u);
    ctx.arc(356*u,322*u,26*u,Math.PI,0); ctx.stroke();
    ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=5*u;
    ctx.beginPath(); ctx.moveTo(330*u,368*u); ctx.lineTo(343*u,356*u);
    ctx.moveTo(330*u,340*u); ctx.lineTo(343*u,328*u); ctx.stroke();
    /* leg over the bear's flank + boot */
    ctx.strokeStyle="#b01e28"; ctx.lineWidth=62*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(452*u,596*u);
    ctx.quadraticCurveTo(540*u,606*u,572*u,668*u); ctx.stroke();
    ctx.strokeStyle="#2b2b30"; ctx.lineWidth=46*u;
    ctx.beginPath(); ctx.moveTo(572*u,668*u); ctx.lineTo(578*u,748*u); ctx.stroke();
    ctx.fillStyle="#2b2b30";
    rr(ctx,552*u,736*u,86*u,36*u,16*u); ctx.fill();
    ctx.fillStyle="#ffffff"; rr(ctx,540*u,640*u,66*u,30*u,14*u); ctx.fill();
    /* torso */
    g=ctx.createLinearGradient(380*u,0,540*u,0);
    g.addColorStop(0,"#8c1220"); g.addColorStop(0.55,"#c1273a"); g.addColorStop(1,"#8c1220");
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(398*u,640*u);
    ctx.bezierCurveTo(378*u,520*u,392*u,438*u,452*u,424*u);
    ctx.bezierCurveTo(516*u,410*u,552*u,478*u,546*u,576*u);
    ctx.bezierCurveTo(542*u,630*u,506*u,656*u,458*u,654*u);
    ctx.bezierCurveTo(424*u,652*u,402*u,650*u,398*u,640*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffffff"; rr(ctx,462*u,436*u,30*u,196*u,14*u); ctx.fill();
    ctx.fillStyle="#2b2b30"; rr(ctx,392*u,556*u,156*u,40*u,10*u); ctx.fill();
    ctx.strokeStyle="#f2c14e"; ctx.lineWidth=8*u;
    rr(ctx,452*u,560*u,48*u,32*u,6*u); ctx.stroke();
    ctx.fillStyle="#ffffff"; rr(ctx,392*u,624*u,156*u,34*u,16*u); ctx.fill();
    /* arm holding the fur */
    ctx.strokeStyle="#b01e28"; ctx.lineWidth=48*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(430*u,478*u);
    ctx.quadraticCurveTo(392*u,552*u,410*u,618*u); ctx.stroke();
    ctx.fillStyle="#ffffff"; circ(ctx,412*u,622*u,27*u);
    ctx.fillStyle="#f2c49b"; circ(ctx,414*u,640*u,20*u);
    /* waving arm */
    ctx.strokeStyle="#c1273a"; ctx.lineWidth=48*u;
    ctx.beginPath(); ctx.moveTo(518*u,470*u);
    ctx.quadraticCurveTo(578*u,430*u,592*u,356*u); ctx.stroke();
    ctx.fillStyle="#ffffff"; circ(ctx,594*u,350*u,28*u);
    ctx.fillStyle="#f2c49b"; circ(ctx,598*u,322*u,21*u);
    /* head, beard, hat */
    ctx.fillStyle="#f7fbff";
    ctx.beginPath();
    ctx.moveTo(404*u,392*u);
    ctx.bezierCurveTo(398*u,486*u,438*u,548*u,478*u,548*u);
    ctx.bezierCurveTo(520*u,548*u,548*u,478*u,536*u,396*u);
    ctx.bezierCurveTo(500*u,362*u,438*u,360*u,404*u,392*u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(170,205,235,0.7)"; ctx.lineWidth=4*u;
    for (i=0;i<6;i++){
      ctx.beginPath(); ctx.moveTo((430+i*18)*u,452*u);
      ctx.quadraticCurveTo((436+i*18)*u,500*u,(430+i*18)*u,534*u); ctx.stroke();
    }
    ctx.fillStyle="#f6c9a0"; circ(ctx,470*u,378*u,54*u);
    ctx.fillStyle="#e88ca0";
    ctx.beginPath(); ctx.ellipse(428*u,402*u,16*u,11*u,0,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(512*u,402*u,16*u,11*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#e8a37c"; circ(ctx,470*u,398*u,11*u);
    ctx.fillStyle="#26312a"; circ(ctx,446*u,376*u,6.5*u); circ(ctx,494*u,376*u,6.5*u);
    ctx.fillStyle="#ffffff";
    ctx.beginPath(); ctx.ellipse(448*u,416*u,30*u,14*u,0.35,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(492*u,416*u,30*u,14*u,-0.35,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#c1273a";
    ctx.beginPath();
    ctx.moveTo(412*u,348*u);
    ctx.bezierCurveTo(424*u,282*u,486*u,252*u,548*u,272*u);
    ctx.bezierCurveTo(592*u,286*u,604*u,330*u,578*u,362*u);
    ctx.bezierCurveTo(540*u,330*u,470*u,322*u,412*u,348*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffffff";
    rr(ctx,406*u,330*u,140*u,36*u,18*u); ctx.fill();
    circ(ctx,584*u,366*u,27*u);
    fallingSnow(ctx,W,H,u,1930,80,"rgba(255,255,255,0.92)");
    splatter(ctx,W,H,u,1940,["#b8ecff","#ffffff","#64ffb4"],36,900,1380);
  }
  else if (scene==="moonVillage"){
    /* storybook: giant golden moon, sleigh overhead, snowy village street */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#081638"); g.addColorStop(0.4,"#12295c");
    g.addColorStop(0.72,"#274a7d"); g.addColorStop(1,"#3a6396");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,2001,190,0.6);
    sparkle(ctx,120*u,220*u,18*u,"#ffe9b0",0.95);
    sparkle(ctx,300*u,120*u,13*u,"#ffffff",0.9);
    sparkle(ctx,905*u,120*u,15*u,"#ffe9b0",0.9);
    /* the great golden moon */
    glow(ctx,730*u,398*u,430*u,"#ffdf8a",0.75);
    g=ctx.createRadialGradient(658*u,326*u,60*u,730*u,398*u,235*u);
    g.addColorStop(0,"#fff8dc"); g.addColorStop(0.55,"#ffe9a8"); g.addColorStop(1,"#f2c14e");
    ctx.fillStyle=g; circ(ctx,730*u,398*u,228*u);
    ctx.fillStyle="rgba(214,178,96,0.32)";
    [[648,316,44],[808,346,30],[708,476,52],[838,496,26],[618,446,24],[778,251,20]].forEach(function(c){
      circ(ctx,c[0]*u,c[1]*u,c[2]*u);
    });
    ctx.fillStyle="rgba(255,255,255,0.35)";
    [[636,304,30],[696,462,36]].forEach(function(c){ circ(ctx,c[0]*u,c[1]*u,c[2]*u); });
    /* wispy clouds drifting past the moon */
    ctx.fillStyle="rgba(210,228,250,0.17)";
    [[560,566,300,30],[860,606,260,27],[300,640,280,29]].forEach(function(c){
      ctx.beginPath(); ctx.ellipse(c[0]*u,c[1]*u,c[2]*u,c[3]*u,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse((c[0]+90)*u,(c[1]-24)*u,c[2]*0.6*u,c[3]*0.8*u,0,0,Math.PI*2); ctx.fill();
    });
    /* ---- Santa's sleigh crossing the moon ---- */
    ctx.save(); ctx.translate(0,44*u); ctx.rotate(-0.03);
    /* reindeer galloping right, silhouetted on the moon */
    [[672,300,0.62*u],[846,262,0.55*u]].forEach(function(rd){
      flyingReindeer(ctx,rd[0]*u,rd[1]*u,rd[2],"#2a2440");
      ctx.fillStyle="#c1273a"; circ(ctx,(rd[0]+34)*u,(rd[1]-16)*u,10*u);
      ctx.fillStyle="#f2c14e"; circ(ctx,(rd[0]+34)*u,(rd[1]+2)*u,7*u);
    });
    /* reins */
    ctx.strokeStyle="rgba(38,32,58,0.85)"; ctx.lineWidth=4*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(468*u,318*u);
    ctx.quadraticCurveTo(590*u,272*u,756*u,228*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(468*u,330*u);
    ctx.quadraticCurveTo(650*u,262*u,922*u,200*u); ctx.stroke();
    /* sleigh body */
    ctx.fillStyle="#7a1f2b";
    ctx.beginPath();
    ctx.moveTo(318*u,344*u);
    ctx.bezierCurveTo(330*u,292*u,392*u,272*u,452*u,284*u);
    ctx.bezierCurveTo(496*u,292*u,508*u,330*u,486*u,362*u);
    ctx.bezierCurveTo(452*u,398*u,362*u,400*u,332*u,378*u);
    ctx.bezierCurveTo(316*u,366*u,314*u,358*u,318*u,344*u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="#e3b94e"; ctx.lineWidth=7*u;
    ctx.beginPath(); ctx.moveTo(326*u,338*u);
    ctx.bezierCurveTo(386*u,308*u,452*u,308*u,492*u,338*u); ctx.stroke();
    sparkle(ctx,404*u,356*u,15*u,"#ffd166",1);
    /* runners */
    ctx.strokeStyle="#3a2c1c"; ctx.lineWidth=8*u;
    ctx.beginPath(); ctx.moveTo(300*u,428*u);
    ctx.quadraticCurveTo(420*u,446*u,530*u,420*u);
    ctx.quadraticCurveTo(566*u,410*u,566*u,384*u); ctx.stroke();
    ctx.lineWidth=6*u;
    ctx.beginPath(); ctx.moveTo(352*u,392*u); ctx.lineTo(344*u,430*u);
    ctx.moveTo(462*u,390*u); ctx.lineTo(466*u,428*u); ctx.stroke();
    /* Santa in the sleigh, waving */
    ctx.fillStyle="#8a5a2b";
    ctx.beginPath(); ctx.ellipse(352*u,300*u,44*u,52*u,0.2,0,Math.PI*2); ctx.fill();
    gift(ctx,318*u,238*u,58*u,46*u,"#1d7a5f","#f2c14e");
    ctx.fillStyle="#c1273a";
    ctx.beginPath();
    ctx.moveTo(398*u,330*u);
    ctx.bezierCurveTo(392*u,278*u,408*u,246*u,440*u,244*u);
    ctx.bezierCurveTo(472*u,242*u,488*u,282*u,484*u,330*u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="#c1273a"; ctx.lineWidth=30*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(466*u,268*u);
    ctx.quadraticCurveTo(508*u,246*u,520*u,206*u); ctx.stroke();
    ctx.fillStyle="#ffffff"; circ(ctx,522*u,200*u,17*u);
    ctx.fillStyle="#f2c49b"; circ(ctx,526*u,182*u,13*u);
    ctx.fillStyle="#f7fbff";
    ctx.beginPath(); ctx.ellipse(440*u,252*u,34*u,44*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#f6c9a0"; circ(ctx,440*u,222*u,30*u);
    ctx.fillStyle="#26312a"; circ(ctx,430*u,220*u,4*u); circ(ctx,452*u,220*u,4*u);
    ctx.fillStyle="#c1273a";
    ctx.beginPath();
    ctx.moveTo(408*u,208*u);
    ctx.bezierCurveTo(416*u,172*u,456*u,158*u,488*u,172*u);
    ctx.bezierCurveTo(508*u,180*u,510*u,202*u,496*u,214*u);
    ctx.bezierCurveTo(468*u,196*u,434*u,194*u,408*u,208*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffffff"; rr(ctx,406*u,198*u,76*u,20*u,10*u); ctx.fill();
    circ(ctx,500*u,216*u,15*u);
    ctx.restore();
    /* distant hills + far village lights */
    ctx.fillStyle="#1b3560";
    ctx.beginPath();
    ctx.moveTo(0,920*u);
    ctx.quadraticCurveTo(240*u,790*u,500*u,862*u);
    ctx.quadraticCurveTo(760*u,790*u,W,900*u);
    ctx.lineTo(W,1020*u); ctx.lineTo(0,1020*u); ctx.closePath(); ctx.fill();
    rnd=mulberry(2010);
    for (i=0;i<44;i++){
      var vx=(330+rnd()*340)*u, vy=(858+rnd()*66)*u;
      glow(ctx,vx,vy,16*u,"#ffca7a",0.7);
      ctx.fillStyle="#ffd98a"; ctx.fillRect(vx-3*u,vy-4*u,6*u,8*u);
    }
    for (i=0;i<11;i++) pine(ctx,(40+i*94)*u,968*u,(110+((i*41)%60))*u,"#12294a",true);
    /* snow ground + street in perspective */
    g=ctx.createLinearGradient(0,900*u,0,H);
    g.addColorStop(0,"#cfe2f6"); g.addColorStop(0.5,"#e8f2fc"); g.addColorStop(1,"#f7fbff");
    ctx.fillStyle=g; ctx.fillRect(0,930*u,W,H-930*u);
    g=ctx.createLinearGradient(0,940*u,0,H);
    g.addColorStop(0,"#f3e3c2"); g.addColorStop(0.5,"#fbeed2"); g.addColorStop(1,"#fff6e0");
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(452*u,948*u); ctx.lineTo(548*u,948*u);
    ctx.lineTo(716*u,H); ctx.lineTo(284*u,H);
    ctx.closePath(); ctx.fill();
    /* warm light pooling on the road */
    glow(ctx,500*u,1240*u,300*u,"#ffca7a",0.5);
    glow(ctx,500*u,1060*u,170*u,"#ffca7a",0.45);
    /* sleigh tracks */
    ctx.strokeStyle="rgba(150,180,215,0.75)"; ctx.lineWidth=6*u; ctx.lineCap="round";
    [-1,1].forEach(function(d){
      ctx.beginPath();
      ctx.moveTo((500+d*26)*u,956*u);
      ctx.bezierCurveTo((500+d*70)*u,1080*u,(500+d*120)*u,1240*u,(500+d*168)*u,H);
      ctx.stroke();
    });
    /* houses lining both sides, shrinking to the vanishing point */
    var rows=[
      [140,1372,284,348,"#8a5a44","#5d2a20"],[860,1372,284,348,"#7a4a3a","#4a2430"],
      [262,1148,214,272,"#96684c","#6e3428"],[738,1148,214,272,"#8a5a44","#5d2a20"],
      [342,1006,152,196,"#a3744f","#7a3a2a"],[658,1006,152,196,"#96684c","#6e3428"]
    ];
    rows.forEach(function(hs,hi){
      house(ctx,hs[0]*u,hs[1]*u,hs[2]*u,hs[3]*u,hs[4],hs[5],u,2020+hi*7);
      /* thick snow lying on the roof */
      ctx.strokeStyle="rgba(255,255,255,0.96)"; ctx.lineCap="round"; ctx.lineJoin="round";
      ctx.lineWidth=Math.max(6*u,hs[2]*0.028*u);
      ctx.beginPath();
      ctx.moveTo((hs[0]-hs[2]*0.56)*u,(hs[1]-hs[3]+6)*u);
      ctx.lineTo(hs[0]*u,(hs[1]-hs[3]*1.52)*u);
      ctx.lineTo((hs[0]+hs[2]*0.56)*u,(hs[1]-hs[3]+6)*u);
      ctx.stroke();
      /* string lights under the eaves */
      var ex=hs[0]*u, ey=(hs[1]-hs[3])*u, ew=hs[2]*u;
      var lc=["#ffd166","#e05260","#7fd4c1","#ffffff"];
      for (var li=0;li<=10;li++){
        var lx=ex-ew*0.52+ew*1.04*(li/10);
        var ly=ey+Math.sin(li/10*Math.PI)*16*u+8*u;
        glow(ctx,lx,ly,17*u,lc[li%4],0.65);
        ctx.fillStyle=lc[li%4]; circ(ctx,lx,ly,5*u);
      }
    });
    /* lamp posts with red bows */
    [[318,1268,250],[682,1268,250],[402,1064,168],[598,1064,168]].forEach(function(lp){
      var lx=lp[0]*u, ly=lp[1]*u, lh=lp[2]*u;
      ctx.strokeStyle="#26312a"; ctx.lineWidth=9*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(lx,ly); ctx.lineTo(lx,ly-lh); ctx.stroke();
      glow(ctx,lx,ly-lh-26*u,86*u,"#ffca7a",0.85);
      ctx.fillStyle="#ffe9b0";
      ctx.beginPath();
      ctx.moveTo(lx-24*u,ly-lh-58*u); ctx.lineTo(lx+24*u,ly-lh-58*u);
      ctx.lineTo(lx+17*u,ly-lh+2*u); ctx.lineTo(lx-17*u,ly-lh+2*u);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle="#26312a"; ctx.lineWidth=5*u; ctx.stroke();
      ctx.fillStyle="#26312a";
      ctx.beginPath(); ctx.moveTo(lx-30*u,ly-lh-58*u); ctx.lineTo(lx,ly-lh-86*u);
      ctx.lineTo(lx+30*u,ly-lh-58*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#ffffff";
      ctx.beginPath(); ctx.moveTo(lx-30*u,ly-lh-58*u); ctx.lineTo(lx,ly-lh-86*u);
      ctx.lineTo(lx+30*u,ly-lh-58*u); ctx.lineTo(lx+18*u,ly-lh-58*u);
      ctx.lineTo(lx,ly-lh-76*u); ctx.lineTo(lx-18*u,ly-lh-58*u);
      ctx.closePath(); ctx.fill();
      bow(ctx,lx,ly-lh+26*u,0.55*u);
      ctx.fillStyle="rgba(255,202,122,0.4)";
      ctx.beginPath(); ctx.ellipse(lx,ly+12*u,64*u,15*u,0,0,Math.PI*2); ctx.fill();
    });
    /* framing snow pines in the near corners */
    pine(ctx,38*u,1440*u,640*u,"#123a2e",true);
    pine(ctx,968*u,1440*u,680*u,"#0f3328",true);
    pine(ctx,120*u,1408*u,380*u,"#17452c",true);
    pine(ctx,892*u,1408*u,400*u,"#17452c",true);
    /* baubles + lights on the near pines */
    rnd=mulberry(2030);
    var bc=["#e05260","#ffd166","#ffffff","#f2c14e"];
    for (i=0;i<36;i++){
      var side=i%2?1:0;
      var px=(side?968-rnd()*130:38+rnd()*130)*u;
      var py=(1010+rnd()*380)*u;
      glow(ctx,px,py,16*u,bc[i%4],0.7);
      ctx.fillStyle=bc[i%4]; circ(ctx,px,py,6*u);
    }
    fallingSnow(ctx,W,H,u,2040,90,"rgba(255,255,255,0.92)");
    splatter(ctx,W,H,u,2050,["#ffd166","#ffffff"],30,940,1380);
  }
  else if (scene==="londonCity"){
    /* Regent Street at night: giant angel lights over a wet street,
       classical facades converging, red bus in the foreground */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#04060f"); g.addColorStop(0.34,"#0a1226");
    g.addColorStop(0.60,"#16203c"); g.addColorStop(0.78,"#2c2c44"); g.addColorStop(1,"#141824");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,131,70,0.30);
    glow(ctx,W/2,905*u,360*u,"#ffb35c",0.5);
    /* far end of the street, glowing between the facades */
    ctx.fillStyle="#1c2440"; ctx.fillRect(W/2-72*u,700*u,144*u,230*u);
    ctx.fillStyle="#ffd98a";
    rnd=mulberry(137);
    for (i=0;i<36;i++){ ctx.globalAlpha=0.4+rnd()*0.6; ctx.fillRect(W/2-62*u+rnd()*124*u,716*u+rnd()*200*u,7*u,10*u); }
    ctx.globalAlpha=1;
    /* converging classical facades */
    [[0,1],[W,-1]].forEach(function(side,si){
      var edgeX=side[0], dir=side[1];
      var fg=ctx.createLinearGradient(edgeX,0,W/2,0);
      fg.addColorStop(0,si?"#332636":"#3a2c3a"); fg.addColorStop(0.7,"#55404a"); fg.addColorStop(1,"#71525a");
      ctx.fillStyle=fg;
      ctx.beginPath();
      ctx.moveTo(edgeX,248*u);
      ctx.lineTo(W/2-dir*62*u,712*u);
      ctx.lineTo(W/2-dir*62*u,928*u);
      ctx.lineTo(edgeX+dir*122*u,H);
      ctx.lineTo(edgeX,H);
      ctx.closePath(); ctx.fill();
      /* cornice bands following the perspective */
      ctx.lineCap="round";
      [0,0.20,0.40,0.60,0.80].forEach(function(f,bi){
        ctx.strokeStyle=bi===0?"rgba(255,233,176,0.65)":"rgba(255,220,170,0.30)";
        ctx.lineWidth=(bi===0?6:4)*u;
        ctx.beginPath();
        ctx.moveTo(edgeX,(300+f*880)*u);
        ctx.lineTo(W/2-dir*62*u,(732+f*168)*u);
        ctx.stroke();
      });
      /* tall sash windows, warm light, shrinking with depth */
      var rnd2=mulberry(140+si*7);
      for (var d=0;d<9;d++){
        var t=d/8;
        var bx=edgeX+dir*(34+t*366)*u;
        var topY=(368+t*372)*u, botY=(1272-t*352)*u;
        var ww=(31-t*18)*u;
        for (var r2=0;r2<6;r2++){
          var wy=topY+(botY-topY)*r2/6;
          var wh=(botY-topY)/6*0.44;
          if (rnd2()>0.20){
            ctx.fillStyle=rnd2()>0.28?"rgba(255,217,138,0.95)":"rgba(190,225,250,0.85)";
            ctx.fillRect(dir>0?bx:bx-ww,wy,ww,wh);
            ctx.strokeStyle="rgba(24,16,28,0.85)"; ctx.lineWidth=2.4*u;
            ctx.strokeRect(dir>0?bx:bx-ww,wy,ww,wh);
            ctx.beginPath();
            ctx.moveTo(dir>0?bx+ww/2:bx-ww/2,wy);
            ctx.lineTo(dir>0?bx+ww/2:bx-ww/2,wy+wh);
            ctx.stroke();
          }
        }
      }
      /* glowing arched shopfronts at street level */
      for (var s2=0;s2<4;s2++){
        var t2=s2/3.4;
        var sx=edgeX+dir*(14+t2*330)*u;
        var sy=(1406-t2*478)*u, sw=(104-t2*62)*u, sh=(238-t2*140)*u;
        glow(ctx,sx+dir*sw/2,sy-sh/2,sw*0.95,"#ffca7a",0.55);
        var sg=ctx.createLinearGradient(0,sy-sh,0,sy);
        sg.addColorStop(0,"#fff0c4"); sg.addColorStop(1,"#e8a34e");
        ctx.fillStyle=sg;
        rr(ctx,dir>0?sx:sx-sw,sy-sh,sw,sh,sw*0.46); ctx.fill();
        ctx.strokeStyle="#1c1420"; ctx.lineWidth=4.5*u;
        rr(ctx,dir>0?sx:sx-sw,sy-sh,sw,sh,sw*0.46); ctx.stroke();
        ctx.lineWidth=3*u;
        ctx.beginPath();
        ctx.moveTo(sx+dir*sw/2,sy-sh+8*u); ctx.lineTo(sx+dir*sw/2,sy);
        ctx.stroke();
        wreathRing(ctx,sx+dir*sw/2,sy-sh*0.72,sw*0.20,u,149+s2*3+si);
        bow(ctx,sx+dir*sw/2,sy-sh*0.72+sw*0.21,0.4*u);
      }
      /* string of lights above the shopfronts */
      var cols2=["#ffd166","#ffffff","#ffb35c","#ffe9b0"];
      for (i=0;i<=22;i++){
        var lt=i/22;
        var lx=edgeX+dir*(12+lt*414)*u;
        var ly=(1152-lt*238+Math.sin(lt*Math.PI*7)*13)*u;
        glow(ctx,lx,ly,20*u,cols2[i%4],0.6);
        ctx.fillStyle=cols2[i%4]; circ(ctx,lx,ly,4.6*u);
      }
    });
    /* wet road */
    var rg=ctx.createLinearGradient(0,920*u,0,H);
    rg.addColorStop(0,"#3d3a52"); rg.addColorStop(1,"#161a2a");
    ctx.fillStyle=rg;
    ctx.beginPath();
    ctx.moveTo(122*u,H); ctx.lineTo(W/2-62*u,928*u);
    ctx.lineTo(W/2+62*u,928*u); ctx.lineTo(W-122*u,H);
    ctx.closePath(); ctx.fill();
    rnd=mulberry(161);
    for (i=0;i<110;i++){
      var ry=945*u+rnd()*(H-975*u), spread=(ry-928*u)*0.72;
      var rx2=W/2+(rnd()*2-1)*spread;
      ctx.strokeStyle=["#ffd98a","#ffb35c","#e05260","#ffffff","#ffe9b0"][i%5];
      ctx.globalAlpha=0.14+rnd()*0.42; ctx.lineWidth=(2.5+rnd()*4.5)*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(rx2,ry); ctx.lineTo(rx2,ry+(30+rnd()*95)*u); ctx.stroke();
    }
    ctx.globalAlpha=1;
    ctx.strokeStyle="rgba(253,243,216,0.8)"; ctx.lineCap="round";
    for (i=0;i<6;i++){
      var dy=955*u+i*78*u;
      ctx.lineWidth=(3+i*1.7)*u;
      ctx.beginPath(); ctx.moveTo(W/2,dy); ctx.lineTo(W/2,dy+(32+i*11)*u); ctx.stroke();
    }
    /* pavements, wet stone with a snowy kerb line */
    [[0,1],[W,-1]].forEach(function(side){
      var edgeX=side[0], dir=side[1];
      ctx.fillStyle="#23202e";
      ctx.beginPath();
      ctx.moveTo(edgeX,H); ctx.lineTo(edgeX+dir*122*u,H);
      ctx.lineTo(W/2-dir*62*u,928*u); ctx.lineTo(W/2-dir*104*u,928*u);
      ctx.lineTo(edgeX+dir*34*u,H);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(234,243,255,0.85)"; ctx.lineWidth=5*u; ctx.lineCap="round";
      ctx.beginPath();
      ctx.moveTo(edgeX+dir*122*u,H); ctx.lineTo(W/2-dir*62*u,928*u);
      ctx.stroke();
    });
    /* suspension wires the angels hang from */
    ctx.strokeStyle="rgba(10,12,24,0.9)"; ctx.lineWidth=3*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(6*u,238*u);
    ctx.quadraticCurveTo(W/2,392*u,W-6*u,238*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(196*u,742*u);
    ctx.quadraticCurveTo(W/2,828*u,W-196*u,742*u); ctx.stroke();
    /* the angels: one huge, then smaller down the street */
    angelLights(ctx,W/2,880*u,332*u,u,173,0.82);
    angelLights(ctx,W/2,955*u,196*u,u,179,0.7);
    angelLights(ctx,W/2,575*u,945*u,u,167,1);
    victorianLamp(ctx,152*u,1216*u,368*u,u);
    victorianLamp(ctx,W-152*u,1186*u,338*u,u);
    phoneBox(ctx,16*u,H-4*u,446*u,u);
    personSil(ctx,252*u,H-16*u,158*u,"#0d1018",u);
    personSil(ctx,316*u,H-10*u,138*u,"#181020",u);
    personSil(ctx,492*u,H-12*u,146*u,"#0d1018",u);
    /* red double-decker, big in the right foreground */
    doubleDecker(ctx,542*u,H-6*u,462*u,u);
    /* its reflection in the wet road */
    ctx.save(); ctx.globalAlpha=0.30;
    var bg=ctx.createLinearGradient(0,H-120*u,0,H);
    bg.addColorStop(0,"rgba(224,82,96,0.8)"); bg.addColorStop(1,"rgba(224,82,96,0)");
    ctx.fillStyle=bg; ctx.fillRect(580*u,H-118*u,380*u,118*u);
    ctx.restore();
  }
  else if (scene==="londonThames"){
    /* South Bank at dusk: market and tree in front, the Thames,
       Parliament and Big Ben floodlit, pink London Eye */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#232355"); g.addColorStop(0.26,"#5e4486");
    g.addColorStop(0.46,"#c96a7e"); g.addColorStop(0.60,"#f2a65e");
    g.addColorStop(0.65,"#ffd98a"); g.addColorStop(0.68,"#8a5a7a"); g.addColorStop(1,"#1c2a4a");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,181,55,0.20);
    /* sunset cloud bands */
    [[190,330,300,26,"rgba(255,170,170,0.15)"],[720,290,340,24,"rgba(255,190,160,0.15)"],
     [300,470,380,30,"rgba(255,160,140,0.15)"],[820,520,300,26,"rgba(255,200,160,0.15)"],
     [180,620,320,24,"rgba(255,180,150,0.15)"]].forEach(function(c){
      ctx.fillStyle=c[4];
      ctx.beginPath(); ctx.ellipse(c[0]*u,c[1]*u,c[2]*u,c[3]*u,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse((c[0]+60)*u,(c[1]+16)*u,c[2]*0.7*u,c[3]*0.8*u,0,0,Math.PI*2); ctx.fill();
    });
    glow(ctx,430*u,880*u,420*u,"#ffb35c",0.45);
    /* London Eye behind everything on the right */
    londonEye(ctx,802*u,588*u,246*u,u,905*u);
    /* Parliament and Big Ben */
    parliament(ctx,108*u,888*u,520*u,212*u,u,191);
    bigBen(ctx,668*u,888*u,94*u,524*u,u);
    /* Westminster Bridge, green with arches */
    ctx.fillStyle="#17503e"; ctx.fillRect(0,884*u,W,52*u);
    ctx.fillStyle="#0f3a2c"; ctx.fillRect(0,884*u,W,10*u);
    for (i=0;i<5;i++){
      var ax=(108+i*196)*u;
      ctx.fillStyle="#2c3a66";
      ctx.beginPath(); ctx.arc(ax,936*u,54*u,Math.PI,0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(255,217,138,0.55)"; ctx.lineWidth=3.4*u;
      ctx.beginPath(); ctx.arc(ax,936*u,54*u,Math.PI,0); ctx.stroke();
    }
    ctx.fillStyle="#17503e";
    for (i=0;i<6;i++) ctx.fillRect((2+i*196)*u,884*u,38*u,70*u);
    /* bridge lamps and a bus crossing */
    [150,392,860].forEach(function(lx){ victorianLamp(ctx,lx*u,886*u,118*u,u); });
    doubleDecker(ctx,468*u,886*u,142*u,u);
    /* railing lights along the bridge */
    rnd=mulberry(193);
    for (i=0;i<=40;i++){
      ctx.fillStyle=i%2?"#ffd166":"#ffffff";
      ctx.globalAlpha=0.55+rnd()*0.45;
      circ(ctx,W*i/40,880*u,3.6*u);
    }
    ctx.globalAlpha=1;
    /* the Thames with pink and gold reflections */
    var wg=ctx.createLinearGradient(0,928*u,0,1200*u);
    wg.addColorStop(0,"#4a4478"); wg.addColorStop(0.4,"#2e3a66"); wg.addColorStop(1,"#1a2a4c");
    ctx.fillStyle=wg; ctx.fillRect(0,928*u,W,272*u);
    [[668,"#ffd98a",64],[802,"#ef7aa8",96],[360,"#ffb35c",210],[536,"#e05260",54],[180,"#ffe9b0",80]].forEach(function(rf){
      var rfg=ctx.createLinearGradient(0,934*u,0,1196*u);
      rfg.addColorStop(0,rf[1]); rfg.addColorStop(1,"rgba(255,255,255,0)");
      ctx.save(); ctx.globalAlpha=0.34; ctx.fillStyle=rfg;
      ctx.beginPath();
      ctx.moveTo((rf[0]-rf[2]/2)*u,934*u); ctx.lineTo((rf[0]+rf[2]/2)*u,934*u);
      ctx.lineTo((rf[0]+rf[2]*0.8)*u,1196*u); ctx.lineTo((rf[0]-rf[2]*0.8)*u,1196*u);
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    rnd=mulberry(197);
    for (i=0;i<130;i++){
      ctx.strokeStyle=["#ffd98a","#ef7aa8","#ffffff","#ffb35c"][i%4];
      ctx.globalAlpha=0.16+rnd()*0.5; ctx.lineWidth=(2+rnd()*2.6)*u; ctx.lineCap="round";
      var wx=rnd()*W, wy=940*u+rnd()*248*u, len=(18+rnd()*72)*u;
      ctx.beginPath(); ctx.moveTo(wx,wy); ctx.lineTo(wx+len,wy); ctx.stroke();
    }
    ctx.globalAlpha=1;
    /* a boat with lit windows */
    var bx2=648*u, by2=1096*u;
    ctx.fillStyle="rgba(255,255,255,0.35)";
    ctx.beginPath(); ctx.ellipse(bx2+110*u,by2+34*u,170*u,14*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#14203a";
    ctx.beginPath();
    ctx.moveTo(bx2,by2); ctx.lineTo(bx2+228*u,by2); ctx.lineTo(bx2+196*u,by2+30*u);
    ctx.lineTo(bx2+28*u,by2+30*u); ctx.closePath(); ctx.fill();
    ctx.fillRect(bx2+30*u,by2-40*u,168*u,40*u);
    ctx.fillStyle="#ffe9b0";
    for (i=0;i<7;i++) ctx.fillRect(bx2+44*u+i*23*u,by2-30*u,14*u,20*u);
    ctx.strokeStyle="#ffd166"; ctx.lineWidth=3*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(bx2+22*u,by2-44*u);
    ctx.quadraticCurveTo(bx2+114*u,by2-24*u,bx2+206*u,by2-44*u); ctx.stroke();
    /* South Bank promenade, wet stone */
    var pg=ctx.createLinearGradient(0,1180*u,0,H);
    pg.addColorStop(0,"#4a3a4e"); pg.addColorStop(1,"#241c2e");
    ctx.fillStyle=pg;
    ctx.beginPath();
    ctx.moveTo(0,1188*u); ctx.lineTo(W,1252*u); ctx.lineTo(W,H); ctx.lineTo(0,H);
    ctx.closePath(); ctx.fill();
    rnd=mulberry(199);
    for (i=0;i<60;i++){
      ctx.strokeStyle=["#ffd98a","#ef7aa8","#ffffff"][i%3];
      ctx.globalAlpha=0.12+rnd()*0.34; ctx.lineWidth=(2.5+rnd()*4)*u; ctx.lineCap="round";
      var px3=rnd()*W, py3=1210*u+rnd()*180*u;
      ctx.beginPath(); ctx.moveTo(px3,py3); ctx.lineTo(px3,py3+(24+rnd()*64)*u); ctx.stroke();
    }
    ctx.globalAlpha=1;
    /* market stall and the big tree, left foreground */
    marketStall(ctx,-16*u,H-2*u,318*u,438*u,u,211);
    decoratedTree(ctx,368*u,H-4*u,572*u,223);
    gift(ctx,452*u,H-96*u,104*u,78*u,"#a31621","#e3b94e");
    gift(ctx,268*u,H-78*u,88*u,64*u,"#14532d","#fdf3d8");
    /* garlanded railing sweeping to the right */
    ctx.strokeStyle="#101a16"; ctx.lineWidth=7*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(486*u,1228*u); ctx.lineTo(W+10*u,1312*u); ctx.stroke();
    ctx.lineWidth=5*u;
    for (i=0;i<=10;i++){
      var rtx=486*u+(W-476*u)*i/10, rty=1228*u+84*u*i/10;
      ctx.beginPath(); ctx.moveTo(rtx,rty); ctx.lineTo(rtx,rty+92*u); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(486*u,1320*u); ctx.lineTo(W+10*u,1404*u); ctx.stroke();
    var gcols=["#ffd166","#e05260","#95d5b2","#ffffff"];
    for (i=0;i<=36;i++){
      var gt=i/36;
      var gx=486*u+(W-476*u)*gt;
      var gy=1228*u+84*u*gt+Math.sin(gt*Math.PI*9)*11*u+12*u;
      glow(ctx,gx,gy,20*u,gcols[i%4],0.6);
      ctx.fillStyle=gcols[i%4]; circ(ctx,gx,gy,5*u);
    }
    personSil(ctx,566*u,H-14*u,150*u,"#141020",u);
    personSil(ctx,628*u,H-10*u,132*u,"#1c1428",u);
    /* Victorian lamp, big in the right foreground */
    victorianLamp(ctx,878*u,H-4*u,548*u,u);
  }
  else if (scene==="londonBridge"){
    /* Tower Bridge at dusk, seen diagonally, the Shard behind */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#1a2750"); g.addColorStop(0.28,"#54467e");
    g.addColorStop(0.48,"#c97a7e"); g.addColorStop(0.62,"#f2b06e");
    g.addColorStop(0.66,"#ffd98a"); g.addColorStop(0.70,"#6a5578"); g.addColorStop(1,"#10203c");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,227,60,0.22);
    [[200,320,320,26,"rgba(255,170,170,0.15)"],[640,270,360,24,"rgba(255,190,160,0.15)"],
     [260,500,400,30,"rgba(255,160,140,0.15)"],[760,560,320,26,"rgba(255,200,160,0.15)"],
     [150,680,300,24,"rgba(255,180,150,0.15)"]].forEach(function(c){
      ctx.fillStyle=c[4];
      ctx.beginPath(); ctx.ellipse(c[0]*u,c[1]*u,c[2]*u,c[3]*u,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse((c[0]+70)*u,(c[1]+16)*u,c[2]*0.7*u,c[3]*0.8*u,0,0,Math.PI*2); ctx.fill();
    });
    glow(ctx,470*u,900*u,440*u,"#ffb35c",0.42);
    /* the Shard and the south bank skyline */
    shardTower(ctx,902*u,892*u,178*u,636*u,u,229);
    litBuilding(ctx,688*u,892*u,92*u,196*u,"#2c3454",u,233,null);
    litBuilding(ctx,776*u,892*u,70*u,138*u,"#343e5e",u,239,null);
    litBuilding(ctx,946*u,892*u,74*u,236*u,"#2c3454",u,241,null);
    litBuilding(ctx,-14*u,902*u,96*u,150*u,"#2c3454",u,251,null);
    litBuilding(ctx,78*u,902*u,72*u,104*u,"#343e5e",u,257,null);
    /* the Thames */
    var wg2=ctx.createLinearGradient(0,892*u,0,H);
    wg2.addColorStop(0,"#3d4472"); wg2.addColorStop(0.35,"#24365e"); wg2.addColorStop(1,"#0e1c34");
    ctx.fillStyle=wg2; ctx.fillRect(0,892*u,W,H-892*u);
    [[902,"#8ecae6",70],[655,"#ffd98a",150],[285,"#ffb35c",110],[470,"#ef7aa8",130]].forEach(function(rf){
      var rfg=ctx.createLinearGradient(0,900*u,0,H-30*u);
      rfg.addColorStop(0,rf[1]); rfg.addColorStop(1,"rgba(255,255,255,0)");
      ctx.save(); ctx.globalAlpha=0.30; ctx.fillStyle=rfg;
      ctx.beginPath();
      ctx.moveTo((rf[0]-rf[2]/2)*u,900*u); ctx.lineTo((rf[0]+rf[2]/2)*u,900*u);
      ctx.lineTo((rf[0]+rf[2]*0.85)*u,H-30*u); ctx.lineTo((rf[0]-rf[2]*0.85)*u,H-30*u);
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    rnd=mulberry(263);
    for (i=0;i<150;i++){
      ctx.strokeStyle=["#ffd98a","#8ecae6","#ffffff","#ffb35c"][i%4];
      ctx.globalAlpha=0.14+rnd()*0.46; ctx.lineWidth=(2+rnd()*2.8)*u; ctx.lineCap="round";
      var wx3=rnd()*W, wy3=910*u+rnd()*(H-950*u), len3=(18+rnd()*80)*u;
      ctx.beginPath(); ctx.moveTo(wx3,wy3); ctx.lineTo(wx3+len3,wy3); ctx.stroke();
    }
    ctx.globalAlpha=1;
    /* piers standing in the water */
    [[285,1090,238,150],[655,1145,308,196]].forEach(function(p){
      var pg2=ctx.createLinearGradient(p[0]*u-p[2]*u/2,0,p[0]*u+p[2]*u/2,0);
      pg2.addColorStop(0,"#4e463e"); pg2.addColorStop(0.5,"#8a7c68"); pg2.addColorStop(1,"#423a32");
      ctx.fillStyle=pg2;
      ctx.beginPath();
      ctx.moveTo((p[0]-p[2]/2)*u,p[1]*u); ctx.lineTo((p[0]+p[2]/2)*u,p[1]*u);
      ctx.lineTo((p[0]+p[2]*0.40)*u,(p[1]+p[3])*u); ctx.lineTo((p[0]-p[2]*0.40)*u,(p[1]+p[3])*u);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle="rgba(255,255,255,0.5)";
      ctx.beginPath(); ctx.ellipse(p[0]*u,(p[1]+p[3])*u,p[2]*0.52*u,15*u,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle="rgba(127,178,212,0.8)"; ctx.lineWidth=4*u;
      ctx.beginPath(); ctx.moveTo((p[0]-p[2]/2)*u,(p[1]+8)*u);
      ctx.lineTo((p[0]+p[2]/2)*u,(p[1]+8)*u); ctx.stroke();
    });
    /* suspension cables, pale blue, with hangers */
    function cable(x1,y1,cx2,cy2,x2,y2,hangers){
      ctx.strokeStyle="#a8d4ec"; ctx.lineWidth=7*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(x1*u,y1*u);
      ctx.quadraticCurveTo(cx2*u,cy2*u,x2*u,y2*u); ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,0.85)"; ctx.lineWidth=2.6*u;
      ctx.beginPath(); ctx.moveTo(x1*u,(y1-5)*u);
      ctx.quadraticCurveTo(cx2*u,(cy2-5)*u,x2*u,(y2-5)*u); ctx.stroke();
      if (hangers){
        ctx.strokeStyle="rgba(168,212,236,0.75)"; ctx.lineWidth=2.6*u;
        for (var hi=1;hi<hangers;hi++){
          var t=hi/hangers;
          var hx=(1-t)*(1-t)*x1+2*(1-t)*t*cx2+t*t*x2;
          var hy=(1-t)*(1-t)*y1+2*(1-t)*t*cy2+t*t*y2;
          var deckY=1035+(hx+20)/1040*175;
          if (deckY-hy>26){
            ctx.beginPath(); ctx.moveTo(hx*u,hy*u); ctx.lineTo(hx*u,deckY*u); ctx.stroke();
          }
        }
      }
      /* lights dotted along the cable */
      for (var li=0;li<=26;li++){
        var lt=li/26;
        var lx=(1-lt)*(1-lt)*x1+2*(1-lt)*lt*cx2+lt*lt*x2;
        var ly=(1-lt)*(1-lt)*y1+2*(1-lt)*lt*cy2+lt*lt*y2;
        if (li%3===0) glow(ctx,lx*u,ly*u,17*u,"#cfe8ff",0.65);
        ctx.fillStyle="#e8f6ff"; circ(ctx,lx*u,ly*u,3.4*u);
      }
    }
    cable(-24,1006,120,760,285,548,7);
    cable(285,548,470,806,655,448,9);
    cable(655,448,880,760,1024,1326,9);
    /* high-level walkway between the towers */
    ctx.save();
    ctx.translate(285*u,642*u); ctx.rotate(Math.atan2(578-642,655-285));
    var walkLen=Math.hypot(655-285,578-642)*u;
    ctx.fillStyle="#7fb2d4"; ctx.fillRect(0,-30*u,walkLen,60*u);
    ctx.fillStyle="#bfe0f2"; ctx.fillRect(0,-30*u,walkLen,12*u);
    ctx.fillStyle="#4a7cae"; ctx.fillRect(0,18*u,walkLen,12*u);
    ctx.fillStyle="#ffe9b0";
    for (i=0;i<12;i++) ctx.fillRect((18+i*30)*u,-12*u,18*u,24*u);
    ctx.strokeStyle="#3a6a94"; ctx.lineWidth=3*u;
    for (i=0;i<=12;i++){
      ctx.beginPath(); ctx.moveTo((8+i*31)*u,-30*u); ctx.lineTo((8+i*31)*u,30*u); ctx.stroke();
    }
    ctx.restore();
    /* the two Gothic towers */
    bridgeTower(ctx,285*u,1090*u,168*u,602*u,u,271);
    bridgeTower(ctx,655*u,1145*u,218*u,792*u,u,277);
    /* deck sweeping diagonally across the foreground */
    ctx.fillStyle="#5a84a8";
    ctx.beginPath();
    ctx.moveTo(-24*u,1035*u); ctx.lineTo(1024*u,1210*u);
    ctx.lineTo(1024*u,1262*u); ctx.lineTo(-24*u,1087*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="#2c3444";
    ctx.beginPath();
    ctx.moveTo(-24*u,1027*u); ctx.lineTo(1024*u,1202*u);
    ctx.lineTo(1024*u,1218*u); ctx.lineTo(-24*u,1043*u);
    ctx.closePath(); ctx.fill();
    /* steel truss diagonals on the deck face */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-24*u,1043*u); ctx.lineTo(1024*u,1218*u);
    ctx.lineTo(1024*u,1262*u); ctx.lineTo(-24*u,1087*u);
    ctx.closePath(); ctx.clip();
    ctx.strokeStyle="rgba(220,240,255,0.4)"; ctx.lineWidth=3.4*u; ctx.lineCap="round";
    for (i=0;i<18;i++){
      var tx2=(-24+i*60)*u, ty2=(1043+i*10.1)*u;
      ctx.beginPath(); ctx.moveTo(tx2,ty2); ctx.lineTo(tx2+60*u,ty2+54*u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx2,ty2+44*u); ctx.lineTo(tx2+60*u,ty2-10*u); ctx.stroke();
    }
    ctx.restore();
    /* car light trails on the deck */
    ctx.lineCap="round";
    [[-10,1038,1010,1208,"rgba(255,246,214,0.9)",5],[60,1052,760,1166,"rgba(255,120,110,0.85)",4.5],
     [300,1086,1020,1206,"rgba(255,246,214,0.75)",4]].forEach(function(tr){
      ctx.strokeStyle=tr[4]; ctx.lineWidth=tr[5]*u;
      ctx.beginPath(); ctx.moveTo(tr[0]*u,tr[1]*u); ctx.lineTo(tr[2]*u,tr[3]*u); ctx.stroke();
    });
    /* a bus crossing, tilted with the deck */
    ctx.save();
    ctx.translate(84*u,1058*u); ctx.rotate(Math.atan2(175,1048));
    doubleDecker(ctx,0,0,150*u,u);
    ctx.restore();
    /* Christmas garland lights along the railing */
    var gcols2=["#ffd166","#e05260","#95d5b2","#ffffff"];
    for (i=0;i<=44;i++){
      var gt2=i/44;
      var gx2=(-16+1032*gt2)*u;
      var gy2=(1022+175*gt2+Math.sin(gt2*Math.PI*14)*8)*u;
      if (i%2===0) glow(ctx,gx2,gy2,18*u,gcols2[i%4],0.6);
      ctx.fillStyle=gcols2[i%4]; circ(ctx,gx2,gy2,4.6*u);
    }
    /* lit tree on the north bank, lamp in the near corner */
    decoratedTree(ctx,64*u,1036*u,238*u,281);
    victorianLamp(ctx,952*u,H-6*u,330*u,u);
  }
  else if (scene==="hongkong"){
    /* Victoria Harbour in horizontal layers: promenade / harbour / skyline */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#101c44"); g.addColorStop(0.32,"#27406e");
    g.addColorStop(0.52,"#5a5a86"); g.addColorStop(0.62,"#a87a7e"); g.addColorStop(1,"#0a2e3e");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,151,70,0.3);
    glow(ctx,W*0.78,760*u,360*u,"#ffb35c",0.4);
    /* the Peak ridge behind the skyline */
    ctx.fillStyle="#1c2c4e";
    ctx.beginPath(); ctx.moveTo(0,700*u);
    ctx.quadraticCurveTo(W*0.24,470*u,W*0.5,640*u);
    ctx.quadraticCurveTo(W*0.76,780*u,W,610*u);
    ctx.lineTo(W,800*u); ctx.lineTo(0,800*u); ctx.closePath(); ctx.fill();
    rnd=mulberry(157);
    ctx.fillStyle="#ffd98a";
    for (i=0;i<40;i++){ ctx.globalAlpha=0.3+rnd()*0.7; circ(ctx,rnd()*W,540*u+rnd()*200*u,2.2*u); }
    ctx.globalAlpha=1;
    /* Island skyline band */
    skylineRow(ctx,W,800*u,u,163,"#16294e",150,330);
    /* Bank of China Tower, left of centre, cross-braced */
    var cx0=246*u, cw=150*u, ctop=372*u, cbase=800*u;
    ctx.fillStyle="#2e5a8c";
    ctx.beginPath();
    ctx.moveTo(cx0,cbase); ctx.lineTo(cx0+cw*0.5,ctop); ctx.lineTo(cx0+cw,cbase); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(190,225,250,0.95)"; ctx.lineWidth=4.5*u;
    for (i=0;i<4;i++){
      var y1=cbase-(cbase-ctop)*i/4, y2=cbase-(cbase-ctop)*(i+1)/4;
      var w1=cw*(1-i/4)/2, w2=cw*(1-(i+1)/4)/2;
      ctx.beginPath();
      ctx.moveTo(cx0+cw/2-w1,y1); ctx.lineTo(cx0+cw/2+w2,y2);
      ctx.moveTo(cx0+cw/2+w1,y1); ctx.lineTo(cx0+cw/2-w2,y2);
      ctx.stroke();
    }
    ctx.strokeStyle="#ffd166"; ctx.lineWidth=3.6*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(cx0+cw/2,ctop); ctx.lineTo(cx0+cw/2,ctop-58*u); ctx.stroke();
    sparkle(ctx,cx0+cw/2,ctop-72*u,14*u,"#ffd166",1);
    /* IFC, right of centre */
    var ix=636*u, iw=128*u;
    ctx.fillStyle="#35659c";
    ctx.beginPath();
    ctx.moveTo(ix,800*u); ctx.lineTo(ix+14*u,448*u);
    ctx.quadraticCurveTo(ix+iw/2,388*u,ix+iw-14*u,448*u);
    ctx.lineTo(ix+iw,800*u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(190,225,250,0.8)"; ctx.lineWidth=3*u;
    for (i=1;i<6;i++){
      ctx.beginPath(); ctx.moveTo(ix+iw*i/6,500*u); ctx.lineTo(ix+iw*i/6,800*u); ctx.stroke();
    }
    glow(ctx,ix+iw/2,432*u,66*u,"#ffd98a",0.6);
    ctx.fillStyle="#ffd98a"; circ(ctx,ix+iw/2,432*u,9*u);
    /* Christmas lights scattered over the skyline */
    rnd=mulberry(167);
    var ncols=["#ef476f","#ffd166","#8ecae6","#95d5b2"];
    for (i=0;i<110;i++){
      ctx.fillStyle=ncols[i%4]; ctx.globalAlpha=0.5+rnd()*0.5;
      circ(ctx,rnd()*W,560*u+rnd()*230*u,(2.4+rnd()*3.2)*u);
    }
    ctx.globalAlpha=1;
    /* the harbour, with tower reflections */
    waterBand(ctx,W,800*u,1170*u,u,171,"#1d5a74","#0a3049");
    [[cx0+cw/2,"#8ecae6"],[ix+iw/2,"#ffd98a"],[W*0.12,"#ef476f"],[W*0.9,"#95d5b2"]].forEach(function(rf){
      var rfg=ctx.createLinearGradient(0,806*u,0,1160*u);
      rfg.addColorStop(0,rf[1]); rfg.addColorStop(1,"rgba(255,255,255,0)");
      ctx.save(); ctx.globalAlpha=0.34; ctx.fillStyle=rfg;
      ctx.beginPath();
      ctx.moveTo(rf[0]-34*u,806*u); ctx.lineTo(rf[0]+34*u,806*u);
      ctx.lineTo(rf[0]+58*u,1160*u); ctx.lineTo(rf[0]-58*u,1160*u);
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    /* Star Ferry crossing the middle */
    var fx=W*0.34, fy=1010*u;
    ctx.fillStyle="rgba(255,255,255,0.4)";
    ctx.beginPath(); ctx.ellipse(fx+140*u,fy+58*u,240*u,19*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#14532d";
    ctx.beginPath();
    ctx.moveTo(fx,fy); ctx.lineTo(fx+288*u,fy); ctx.lineTo(fx+252*u,fy+52*u); ctx.lineTo(fx+32*u,fy+52*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="#fdf6e0"; ctx.fillRect(fx+28*u,fy-64*u,232*u,64*u);
    ctx.fillStyle="#8c5a2e"; ctx.fillRect(fx+18*u,fy-80*u,252*u,18*u);
    ctx.fillStyle="#ffd98a";
    for (i=0;i<8;i++) ctx.fillRect(fx+46*u+i*27*u,fy-48*u,17*u,30*u);
    ctx.fillStyle="#26312a"; ctx.fillRect(fx+124*u,fy-124*u,30*u,48*u);
    ctx.fillStyle="#a31621"; ctx.fillRect(fx+124*u,fy-124*u,30*u,13*u);
    ctx.fillStyle="rgba(255,255,255,0.85)";
    circ(ctx,fx+150*u,fy-140*u,12*u); circ(ctx,fx+170*u,fy-158*u,15*u);
    wreathRing(ctx,fx+144*u,fy-96*u,19*u,u,173);
    /* red-sailed junk, right */
    var jx=806*u, jy=952*u;
    ctx.strokeStyle="#3d2417"; ctx.lineWidth=6*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(jx,jy-170*u); ctx.lineTo(jx,jy+8*u); ctx.stroke();
    ctx.fillStyle="#b01e28";
    ctx.beginPath(); ctx.moveTo(jx+8*u,jy-164*u);
    ctx.quadraticCurveTo(jx+96*u,jy-110*u,jx+84*u,jy-16*u);
    ctx.lineTo(jx+8*u,jy-16*u); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#8c1220";
    ctx.beginPath(); ctx.moveTo(jx-8*u,jy-140*u);
    ctx.quadraticCurveTo(jx-72*u,jy-96*u,jx-62*u,jy-16*u);
    ctx.lineTo(jx-8*u,jy-16*u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(255,233,176,0.8)"; ctx.lineWidth=3*u;
    for (i=1;i<4;i++){
      ctx.beginPath(); ctx.moveTo(jx+8*u,jy-164*u+i*38*u);
      ctx.quadraticCurveTo(jx+60*u,jy-140*u+i*38*u,jx+86*u,jy-120*u+i*36*u); ctx.stroke();
    }
    ctx.fillStyle="#4a2c14";
    ctx.beginPath(); ctx.moveTo(jx-78*u,jy); ctx.lineTo(jx+96*u,jy);
    ctx.lineTo(jx+70*u,jy+34*u); ctx.lineTo(jx-50*u,jy+34*u); ctx.closePath(); ctx.fill();
    /* Tsim Sha Tsui promenade foreground */
    ctx.fillStyle="#0d1a2c";
    ctx.beginPath(); ctx.moveTo(0,1210*u);
    ctx.quadraticCurveTo(W*0.5,1160*u,W,1210*u);
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(190,225,250,0.85)"; ctx.lineWidth=5*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(0,1206*u);
    ctx.quadraticCurveTo(W*0.5,1156*u,W,1206*u); ctx.stroke();
    ctx.lineWidth=4*u;
    for (i=0;i<=16;i++){
      var px2=W*i/16, py2=1206*u-Math.sin(i/16*Math.PI)*50*u;
      ctx.beginPath(); ctx.moveTo(px2,py2); ctx.lineTo(px2,py2+64*u); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(0,1270*u);
    ctx.quadraticCurveTo(W*0.5,1220*u,W,1270*u); ctx.stroke();
    decoratedTree(ctx,112*u,H-6*u,470*u,179);
    gift(ctx,196*u,H-92*u,104*u,78*u,"#a31621","#e3b94e");
    lamppost(ctx,W-96*u,H-10*u,330*u,u);
    personSil(ctx,640*u,H-16*u,132*u,"#060d18",u);
    personSil(ctx,712*u,H-12*u,116*u,"#060d18",u);
    personSil(ctx,428*u,H-10*u,122*u,"#060d18",u);
  }
  else if (scene==="hokkaido"){
    /* white Christmas in daylight: pale blue and white, snow everywhere */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#bcd9ee"); g.addColorStop(0.3,"#dceef8");
    g.addColorStop(0.55,"#f2f8fc"); g.addColorStop(1,"#ffffff");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    glow(ctx,W*0.84,150*u,240*u,"#fff2c4",0.8);
    ctx.fillStyle="#fff6d6"; circ(ctx,W*0.84,150*u,44*u);
    cloud(ctx,170*u,170*u,0.9,u);
    cloud(ctx,560*u,110*u,0.7,u);
    /* soft distant ranges */
    ctx.fillStyle="#a9c6de";
    ctx.beginPath(); ctx.moveTo(0,660*u);
    ctx.lineTo(210*u,440*u); ctx.lineTo(400*u,620*u); ctx.lineTo(580*u,470*u);
    ctx.lineTo(790*u,640*u); ctx.lineTo(W,500*u); ctx.lineTo(W,760*u); ctx.lineTo(0,760*u);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.95)";
    [[210,440],[580,470],[1000,500]].forEach(function(p){
      ctx.beginPath();
      ctx.moveTo(p[0]*u,(p[1]-6)*u);
      ctx.lineTo((p[0]+64)*u,(p[1]+74)*u); ctx.lineTo((p[0]+26)*u,(p[1]+52)*u);
      ctx.lineTo(p[0]*u,(p[1]+86)*u); ctx.lineTo((p[0]-30)*u,(p[1]+50)*u);
      ctx.lineTo((p[0]-64)*u,(p[1]+74)*u);
      ctx.closePath(); ctx.fill();
    });
    /* the snowfield takes most of the picture */
    ctx.fillStyle="#ffffff";
    ctx.beginPath(); ctx.moveTo(0,700*u);
    ctx.quadraticCurveTo(W*0.3,640*u,W*0.58,700*u);
    ctx.quadraticCurveTo(W*0.85,752*u,W,716*u);
    ctx.lineTo(W,H); ctx.lineTo(0,H); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(170,200,230,0.35)";
    [[220,1240,300,44],[760,1330,360,52],[480,1120,240,34],[120,920,220,32]].forEach(function(d){
      ctx.beginPath(); ctx.ellipse(d[0]*u,d[1]*u,d[2]*u,d[3]*u,0,0,Math.PI*2); ctx.fill();
    });
    /* Otaru canal cutting diagonally through the snow */
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-20*u,1010*u); ctx.lineTo(560*u,856*u); ctx.lineTo(W+20*u,928*u);
    ctx.lineTo(W+20*u,1090*u); ctx.lineTo(520*u,1010*u); ctx.lineTo(-20*u,1180*u);
    ctx.closePath(); ctx.clip();
    var cg=ctx.createLinearGradient(0,850*u,0,1180*u);
    cg.addColorStop(0,"#7fb2d4"); cg.addColorStop(1,"#4a84ae");
    ctx.fillStyle=cg; ctx.fillRect(0,830*u,W,380*u);
    rnd=mulberry(181);
    for (i=0;i<80;i++){
      ctx.strokeStyle=i%3?"rgba(255,255,255,0.75)":"rgba(255,202,122,0.85)";
      ctx.globalAlpha=0.3+rnd()*0.55; ctx.lineWidth=(2.4+rnd()*3)*u; ctx.lineCap="round";
      var wx2=rnd()*W, wy2=880*u+rnd()*260*u;
      ctx.beginPath(); ctx.moveTo(wx2,wy2); ctx.lineTo(wx2+(30+rnd()*80)*u,wy2); ctx.stroke();
    }
    ctx.globalAlpha=1;
    ctx.restore();
    ctx.strokeStyle="rgba(255,255,255,0.98)"; ctx.lineWidth=16*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(-20*u,1002*u); ctx.lineTo(560*u,848*u); ctx.lineTo(W+20*u,920*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-20*u,1188*u); ctx.lineTo(520*u,1018*u); ctx.lineTo(W+20*u,1098*u); ctx.stroke();
    /* red-brick warehouse, one corner only */
    var wx3=648*u, ww3=352*u, wbase=936*u, wh3=252*u;
    ctx.fillStyle="#9c4a38"; ctx.fillRect(wx3,wbase-wh3,ww3,wh3);
    ctx.strokeStyle="rgba(90,40,28,0.45)"; ctx.lineWidth=2.4*u;
    for (i=1;i<7;i++){ ctx.beginPath(); ctx.moveTo(wx3,wbase-wh3+i*wh3/7); ctx.lineTo(wx3+ww3,wbase-wh3+i*wh3/7); ctx.stroke(); }
    ctx.fillStyle="#5a4038";
    ctx.beginPath(); ctx.moveTo(wx3-20*u,wbase-wh3); ctx.lineTo(wx3+ww3/2,wbase-wh3-104*u);
    ctx.lineTo(wx3+ww3+20*u,wbase-wh3); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="#ffffff"; ctx.lineWidth=20*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(wx3-14*u,wbase-wh3-6*u); ctx.lineTo(wx3+ww3/2,wbase-wh3-104*u);
    ctx.lineTo(wx3+ww3+14*u,wbase-wh3-6*u); ctx.stroke();
    for (var wy3=wbase-wh3+36*u;wy3<wbase-52*u;wy3+=72*u)
      for (var wxx3=wx3+34*u;wxx3<wx3+ww3-48*u;wxx3+=78*u){
        glow(ctx,wxx3+19*u,wy3+23*u,46*u,"#ffca7a",0.55);
        ctx.fillStyle="#ffd98a"; ctx.fillRect(wxx3,wy3,38*u,46*u);
        ctx.strokeStyle="#4a2c1c"; ctx.lineWidth=3.4*u; ctx.strokeRect(wxx3,wy3,38*u,46*u);
        ctx.fillStyle="#ffffff"; ctx.fillRect(wxx3-4*u,wy3-9*u,46*u,10*u);
      }
    garlandSwag(ctx,wx3+24*u,wx3+ww3-24*u,wbase-wh3+18*u,28*u,u,183);
    /* snow-laden pines */
    pine(ctx,86*u,880*u,330*u,"#2e5a4a",true);
    pine(ctx,218*u,850*u,250*u,"#356552",true);
    pine(ctx,330*u,872*u,190*u,"#2e5a4a",true);
    pine(ctx,560*u,846*u,170*u,"#356552",true);
    pine(ctx,60*u,1240*u,300*u,"#2e5a4a",true);
    decoratedTree(ctx,872*u,H-16*u,330*u,187);
    gift(ctx,748*u,H-96*u,104*u,80*u,"#a31621","#e3b94e");
    /* snowman in the foreground */
    var smx=330*u, smy=H-30*u;
    ctx.fillStyle="rgba(170,200,230,0.5)";
    ctx.beginPath(); ctx.ellipse(smx,smy+6*u,110*u,20*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#ffffff";
    circ(ctx,smx,smy-72*u,78*u); circ(ctx,smx,smy-196*u,56*u); circ(ctx,smx,smy-292*u,42*u);
    ctx.strokeStyle="rgba(150,185,220,0.8)"; ctx.lineWidth=3*u;
    [78,56,42].forEach(function(r3,idx){
      ctx.beginPath(); ctx.arc(smx,smy-[72,196,292][idx]*u,r3*u,0,Math.PI*2); ctx.stroke();
    });
    ctx.fillStyle="#26312a";
    circ(ctx,smx-15*u,smy-302*u,5*u); circ(ctx,smx+15*u,smy-302*u,5*u);
    circ(ctx,smx,smy-196*u,6*u); circ(ctx,smx,smy-166*u,6*u);
    ctx.fillStyle="#e8762e";
    ctx.beginPath(); ctx.moveTo(smx+4*u,smy-290*u); ctx.lineTo(smx+62*u,smy-280*u);
    ctx.lineTo(smx+4*u,smy-272*u); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#a31621"; rr(ctx,smx-46*u,smy-258*u,92*u,24*u,12*u); ctx.fill();
    ctx.fillRect(smx+18*u,smy-238*u,24*u,74*u);
    ctx.fillStyle="#fdf3d8"; ctx.fillRect(smx+18*u,smy-190*u,24*u,10*u);
    ctx.strokeStyle="#5a4038"; ctx.lineWidth=8*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(smx-48*u,smy-206*u); ctx.lineTo(smx-128*u,smy-262*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(smx+48*u,smy-206*u); ctx.lineTo(smx+126*u,smy-288*u); ctx.stroke();
    /* footprints wandering off through the snow */
    ctx.fillStyle="rgba(150,185,220,0.65)";
    for (i=0;i<7;i++){
      ctx.save();
      ctx.translate((470+i*52)*u,(1330-i*36)*u); ctx.rotate(-0.5);
      ctx.beginPath(); ctx.ellipse((i%2?16:-16)*u,0,11*u,20*u,0,0,Math.PI*2); ctx.fill();
      ctx.restore();
    }
    lamppost(ctx,520*u,1080*u,240*u,u);
    lamppost(ctx,150*u,H-20*u,300*u,u);
    /* heavy falling snow, pale blue against the white */
    rnd=mulberry(191);
    for (i=0;i<150;i++){
      var sx3=rnd()*W, sy3=rnd()*H;
      if (i%4===0) snowflake(ctx,sx3,sy3,(9+rnd()*13)*u,0.55);
      else { ctx.fillStyle="rgba(190,215,240,"+(0.5+rnd()*0.5)+")"; circ(ctx,sx3,sy3,(2.4+rnd()*4)*u); }
    }
    ctx.strokeStyle="rgba(160,195,230,0.55)"; ctx.lineWidth=2.4*u;
    for (i=0;i<26;i++){
      var fx3=rnd()*W, fy3=rnd()*H;
      ctx.beginPath(); ctx.moveTo(fx3,fy3); ctx.lineTo(fx3-16*u,fy3+30*u); ctx.stroke();
    }
  }
  else if (scene==="tokyo"){
    /* Tokyo Skytree Christmas market: golden tower, spiral lights, market stalls */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#030d27"); g.addColorStop(0.42,"#0a2450");
    g.addColorStop(0.72,"#17457e"); g.addColorStop(1,"#0a1736");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,211,200,0.8);
    rnd=mulberry(223);
    for (i=0;i<26;i++)
      sparkle(ctx,rnd()*W,rnd()*H*0.72,(5+rnd()*11)*u,i%3?"#ffe9b0":"#ffd166",0.35+rnd()*0.6);
    /* shooting stars */
    [[150,452,150],[858,196,110],[72,792,96]].forEach(function(m){
      ctx.strokeStyle="rgba(255,255,255,0.28)"; ctx.lineWidth=5*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(m[0]*u,m[1]*u); ctx.lineTo((m[0]+m[2])*u,(m[1]-m[2]*0.42)*u); ctx.stroke();
      ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=2*u;
      ctx.beginPath(); ctx.moveTo(m[0]*u,m[1]*u); ctx.lineTo((m[0]+m[2])*u,(m[1]-m[2]*0.42)*u); ctx.stroke();
      sparkle(ctx,m[0]*u,m[1]*u,13*u,"#ffffff",0.95);
    });
    /* Santa's sleigh light trail, left of the tower */
    for (i=0;i<=30;i++){
      var st=i/30, sx=(34+st*318)*u, sy=(612-Math.sin(st*Math.PI)*58+st*26)*u;
      ctx.fillStyle="rgba(255,233,176,"+(0.12+st*0.55)+")";
      circ(ctx,sx,sy,(1.6+st*2.6)*u);
      if (i%6===3) sparkle(ctx,sx,sy,9*u,"#ffe9b0",0.35+st*0.5);
    }
    ctx.save(); ctx.translate(372*u,632*u); ctx.scale(u,u);
    ctx.shadowColor="rgba(255,205,100,0.95)"; ctx.shadowBlur=16;
    ctx.fillStyle="#fff3d0"; ctx.strokeStyle="#fff3d0"; ctx.lineCap="round";
    ctx.beginPath(); /* sleigh */
    ctx.moveTo(-46,4); ctx.quadraticCurveTo(-40,20,-14,22);
    ctx.lineTo(22,22); ctx.quadraticCurveTo(38,20,40,4);
    ctx.lineTo(28,8); ctx.lineTo(-30,8); ctx.closePath(); ctx.fill();
    circ(ctx,-8,-14,10); /* Santa */
    ctx.beginPath(); ctx.moveTo(-20,8); ctx.quadraticCurveTo(-18,-8,-4,-8);
    ctx.quadraticCurveTo(8,-6,10,8); ctx.closePath(); ctx.fill();
    ctx.lineWidth=4;
    ctx.beginPath(); ctx.moveTo(-52,30); ctx.quadraticCurveTo(0,40,52,28); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30,22); ctx.lineTo(-36,32); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(24,22); ctx.lineTo(30,31); ctx.stroke();
    [[74,-6],[116,-16]].forEach(function(d){ /* reindeer */
      ctx.save(); ctx.translate(d[0],d[1]);
      ctx.beginPath(); ctx.ellipse(0,0,20,9,0,0,Math.PI*2); ctx.fill();
      ctx.lineWidth=6;
      ctx.beginPath(); ctx.moveTo(14,-4); ctx.lineTo(26,-18); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(31,-20,9,6,0.4,0,Math.PI*2); ctx.fill();
      ctx.lineWidth=3.4;
      ctx.beginPath(); ctx.moveTo(26,-25); ctx.lineTo(20,-40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(23,-33); ctx.lineTo(13,-38); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-12,6); ctx.lineTo(-20,20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10,6); ctx.lineTo(18,18); ctx.stroke();
      ctx.restore();
    });
    ctx.lineWidth=2.6;
    ctx.beginPath(); ctx.moveTo(38,2); ctx.lineTo(58,-6); ctx.stroke();
    ctx.restore();
    /* distant skyline, kept low and dark behind the market */
    [[-10,150,190],[118,104,268],[205,86,150],[838,96,300],[922,92,210]].forEach(function(b,bi){
      ctx.fillStyle="#0c1f42"; ctx.fillRect(b[0]*u,(1148-b[2])*u,b[1]*u,b[2]*u);
      var brnd=mulberry(240+bi*7);
      ctx.fillStyle="#ffd98a";
      for (var wy=1148-b[2]+22;wy<1124;wy+=34)
        for (var wx=b[0]+14;wx<b[0]+b[1]-16;wx+=28)
          if (brnd()>0.55){ ctx.globalAlpha=0.35+brnd()*0.5; ctx.fillRect(wx*u,wy*u,10*u,14*u); }
      ctx.globalAlpha=1;
    });
    /* ---- the Skytree ---- */
    var cx=625*u, baseY=1195*u;
    glow(ctx,cx,640*u,480*u,"#f2b84b",0.40);
    glow(ctx,cx,1085*u,370*u,"#ff9a3c",0.34);
    var towerPath=function(){
      ctx.beginPath();
      ctx.moveTo(cx-162*u,baseY);
      ctx.bezierCurveTo(cx-118*u,980*u,cx-74*u,820*u,cx-58*u,652*u);
      ctx.bezierCurveTo(cx-50*u,540*u,cx-44*u,430*u,cx-34*u,322*u);
      ctx.bezierCurveTo(cx-26*u,238*u,cx-16*u,168*u,cx-10*u,108*u);
      ctx.lineTo(cx+10*u,108*u);
      ctx.bezierCurveTo(cx+16*u,168*u,cx+26*u,238*u,cx+34*u,322*u);
      ctx.bezierCurveTo(cx+44*u,430*u,cx+50*u,540*u,cx+58*u,652*u);
      ctx.bezierCurveTo(cx+74*u,820*u,cx+118*u,980*u,cx+162*u,baseY);
      ctx.closePath();
    };
    var tg=ctx.createLinearGradient(cx-170*u,0,cx+170*u,0);
    tg.addColorStop(0,"#6e4210"); tg.addColorStop(0.3,"#c98a26");
    tg.addColorStop(0.52,"#ffe08a"); tg.addColorStop(0.72,"#e0a83c"); tg.addColorStop(1,"#7a4c14");
    towerPath(); ctx.fillStyle=tg; ctx.fill();
    ctx.save(); towerPath(); ctx.clip();
    ctx.lineWidth=3.2*u;
    for (var d=-1050;d<1050;d+=54){
      ctx.strokeStyle="rgba(92,52,10,0.40)";
      ctx.beginPath(); ctx.moveTo(cx+(d-560)*u,120*u); ctx.lineTo(cx+(d+560)*u,1240*u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx+(d+560)*u,120*u); ctx.lineTo(cx+(d-560)*u,1240*u); ctx.stroke();
      ctx.strokeStyle="rgba(255,242,200,0.34)";
      ctx.beginPath(); ctx.moveTo(cx+(d-554)*u,120*u); ctx.lineTo(cx+(d+566)*u,1240*u); ctx.stroke();
    }
    ctx.strokeStyle="rgba(255,240,200,0.5)"; ctx.lineWidth=3*u;
    for (var k=-4;k<=4;k++){
      ctx.beginPath(); ctx.moveTo(cx+k*39*u,baseY);
      ctx.quadraticCurveTo(cx+k*20*u,700*u,cx+k*6*u,190*u); ctx.stroke();
    }
    ctx.strokeStyle="rgba(92,52,10,0.35)"; ctx.lineWidth=3.4*u;
    for (var ry=252;ry<1180;ry+=68){
      ctx.beginPath(); ctx.moveTo(cx-175*u,ry*u); ctx.lineTo(cx+175*u,ry*u); ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.shadowColor="rgba(255,190,80,0.85)"; ctx.shadowBlur=22*u;
    towerPath(); ctx.strokeStyle="#ffdf9e"; ctx.lineWidth=4.5*u; ctx.stroke();
    ctx.restore();
    /* observation decks */
    var deck=function(cy,half,hh){
      var dg=ctx.createLinearGradient(0,cy-hh/2,0,cy+hh/2);
      dg.addColorStop(0,"#8a5f1e"); dg.addColorStop(0.45,"#3a2a18"); dg.addColorStop(1,"#6e4a14");
      ctx.beginPath();
      ctx.moveTo(cx-half*0.82,cy-hh/2); ctx.lineTo(cx+half*0.82,cy-hh/2);
      ctx.lineTo(cx+half,cy+hh/2); ctx.lineTo(cx-half,cy+hh/2);
      ctx.closePath(); ctx.fillStyle=dg; ctx.fill();
      ctx.strokeStyle="#ffdf9e"; ctx.lineWidth=3.4*u; ctx.stroke();
      ctx.fillStyle="#ffe9b0";
      var nw=Math.floor(half/u/17);
      for (var wi=0;wi<nw;wi++){
        var wx2=cx-half*0.72+wi*(half*1.44/Math.max(1,nw-1));
        glow(ctx,wx2,cy,17*u,"#ffca7a",0.55);
        rr(ctx,wx2-6*u,cy-11*u,12*u,22*u,5*u); ctx.fill();
      }
      ctx.strokeStyle="rgba(255,255,255,0.85)"; ctx.lineWidth=4*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(cx-half*0.82,cy-hh/2); ctx.lineTo(cx+half*0.82,cy-hh/2); ctx.stroke();
    };
    deck(565*u,98*u,76*u);
    deck(378*u,76*u,64*u);
    /* antenna rings + beacon */
    ctx.strokeStyle="#ffdf9e"; ctx.lineCap="round";
    [[292,30],[238,24],[188,19],[142,15]].forEach(function(r){
      ctx.lineWidth=5*u;
      ctx.beginPath(); ctx.moveTo(cx-r[1]*u,r[0]*u); ctx.lineTo(cx+r[1]*u,r[0]*u); ctx.stroke();
    });
    ctx.lineWidth=7*u;
    ctx.beginPath(); ctx.moveTo(cx,112*u); ctx.lineTo(cx,68*u); ctx.stroke();
    glow(ctx,cx,64*u,118*u,"#ffe9b0",0.8);
    sparkle(ctx,cx,64*u,34*u,"#ffffff",1);
    ctx.fillStyle="#ffffff"; circ(ctx,cx,64*u,8*u);
    /* golden spiral of lights around the shaft */
    [[18,"rgba(255,170,40,0.30)"],[10.5,"#ffb84d"],[4.5,"#fff3c4"]].forEach(function(pass,pi){
      ctx.save();
      if (pi===1){ ctx.shadowColor="rgba(255,180,60,0.95)"; ctx.shadowBlur=26*u; }
      ctx.strokeStyle=pass[1]; ctx.lineWidth=pass[0]*u; ctx.lineCap="round"; ctx.lineJoin="round";
      ctx.beginPath();
      for (var si=0;si<=150;si++){
        var t2=si/150, yy=(1148-523*t2)*u, half2=(152-90*t2)*u*1.14;
        var xx=cx+Math.sin(t2*Math.PI*2*2.5+0.7)*half2;
        if (si===0) ctx.moveTo(xx,yy); else ctx.lineTo(xx,yy);
      }
      ctx.stroke(); ctx.restore();
    });
    for (i=0;i<=24;i++){
      var t3=i/24, yy3=(1148-523*t3)*u, half3=(152-90*t3)*u*1.14;
      sparkle(ctx,cx+Math.sin(t3*Math.PI*2*2.5+0.7)*half3,yy3,(8+(i%3)*4)*u,"#fff3c4",0.85);
    }
    /* ---- plaza + Christmas market ---- */
    g=ctx.createLinearGradient(0,1128*u,0,H);
    g.addColorStop(0,"#24406e"); g.addColorStop(1,"#08142e");
    ctx.fillStyle=g; ctx.fillRect(0,1128*u,W,H-1128*u);
    glow(ctx,470*u,1310*u,330*u,"#ff9a3c",0.30);
    glow(ctx,860*u,1310*u,300*u,"#ff9a3c",0.28);
    /* big golden tree, left */
    pine(ctx,168*u,1340*u,470*u,"#6e4f16",false);
    pine(ctx,168*u,1336*u,462*u,"rgba(151,112,31,0.65)",false);
    rnd=mulberry(263);
    for (i=0;i<230;i++){
      var tt=rnd(), ty2=1324-tt*432, spread=(1-tt)*104+12;
      var lx=168+(rnd()*2-1)*spread;
      var lc=["#fff3c4","#ffd166","#ffb35c","#ffffff"][i%4];
      if (i%6===0) glow(ctx,lx*u,ty2*u,26*u,lc,0.55);
      ctx.fillStyle=lc; circ(ctx,lx*u,ty2*u,(2.4+rnd()*2.6)*u);
    }
    ctx.strokeStyle="rgba(255,209,102,0.9)"; ctx.lineWidth=3.4*u; ctx.lineCap="round";
    for (i=0;i<4;i++){
      var gy2=(1246-i*92)*u, gw2=(196-i*40)*u;
      ctx.beginPath(); ctx.moveTo(168*u-gw2/2,gy2);
      ctx.quadraticCurveTo(168*u,gy2+52*u,168*u+gw2/2,gy2); ctx.stroke();
    }
    glow(ctx,168*u,862*u,86*u,"#ffd166",0.7);
    sparkle(ctx,168*u,862*u,34*u,"#fff3c4",1);
    gift(ctx,66*u,1322*u,82*u,62*u,"#7a1f2b","#ffd166");
    gift(ctx,196*u,1336*u,66*u,50*u,"#1d3a6e","#ffd166");
    /* market stalls */
    [[298,168,208,"#7a1f2b"],[458,184,236,"#1d5c38"],[634,176,206,"#7a1f2b"],[802,188,232,"#5d3a6e"]].forEach(function(s2,idx){
      var x=s2[0]*u, w=s2[1]*u, h=s2[2]*u, base2=1332*u, top2=base2-h;
      ctx.fillStyle=idx%2?"#6e4526":"#5a3a22";
      ctx.fillRect(x,top2+44*u,w,h-44*u);
      ctx.strokeStyle="rgba(0,0,0,0.28)"; ctx.lineWidth=2.4*u;
      for (var px=x+18*u;px<x+w-8*u;px+=24*u){
        ctx.beginPath(); ctx.moveTo(px,top2+48*u); ctx.lineTo(px,base2); ctx.stroke();
      }
      /* warm interior */
      var ig=ctx.createLinearGradient(0,top2+66*u,0,base2);
      ig.addColorStop(0,"#ffca7a"); ig.addColorStop(1,"#e07b2a");
      ctx.fillStyle=ig; ctx.fillRect(x+16*u,top2+68*u,w-32*u,h-118*u);
      glow(ctx,x+w/2,top2+h*0.58,w*0.62,"#ffca7a",0.5);
      var grnd=mulberry(280+idx*11);
      for (var gi=0;gi<14;gi++){ /* goods on the shelves */
        ctx.fillStyle=["#7a1f2b","#1d5c38","#fdf3d8","#b01e28"][gi%4];
        circ(ctx,x+30*u+grnd()*(w-60*u),top2+92*u+grnd()*(h-170*u),(5+grnd()*5)*u);
      }
      ctx.fillStyle="#4a2c16"; ctx.fillRect(x+8*u,base2-52*u,w-16*u,16*u); /* counter */
      /* gabled roof with snow */
      ctx.fillStyle=s2[3];
      ctx.beginPath();
      ctx.moveTo(x-16*u,top2+52*u); ctx.lineTo(x+w/2,top2-8*u); ctx.lineTo(x+w+16*u,top2+52*u);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(255,255,255,0.92)"; ctx.lineWidth=7*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(x-12*u,top2+48*u); ctx.lineTo(x+w/2,top2-6*u); ctx.lineTo(x+w+12*u,top2+48*u); ctx.stroke();
      /* string lights along the eave */
      for (var li=0;li<=8;li++){
        var lx2=x+8*u+(w-16*u)*li/8, ly2=top2+58*u+Math.sin(li/8*Math.PI)*13*u;
        var lcol=["#ffd166","#e05260","#ffffff","#95d5b2"][li%4];
        glow(ctx,lx2,ly2,20*u,lcol,0.6);
        ctx.fillStyle=lcol; circ(ctx,lx2,ly2,5*u);
      }
      wreathRing(ctx,x+w/2,top2+34*u,21*u,u,300+idx*13);
    });
    /* small golden tree, right edge */
    pine(ctx,958*u,1338*u,258*u,"#6e4f16",false);
    rnd=mulberry(271);
    for (i=0;i<90;i++){
      var t4=rnd(), ty4=1328-t4*232, sp4=(1-t4)*56+8;
      ctx.fillStyle=["#fff3c4","#ffd166","#ffb35c"][i%3];
      circ(ctx,(958+(rnd()*2-1)*sp4)*u,ty4*u,(2.2+rnd()*2.2)*u);
    }
    sparkle(ctx,958*u,1074*u,20*u,"#fff3c4",1);
    /* visitors in the plaza */
    personSil(ctx,356*u,1384*u,96*u,"#0a1428",u);
    personSil(ctx,402*u,1388*u,84*u,"#101c34",u);
    personSil(ctx,724*u,1386*u,92*u,"#0a1428",u);
    personSil(ctx,766*u,1390*u,78*u,"#101c34",u);
    personSil(ctx,902*u,1384*u,88*u,"#0a1428",u);
    /* foreground bokeh + blurred garland corners */
    [[26,34,96],[138,6,58],[972,52,104],[1006,318,72],[-6,548,56],[36,1406,124],[962,1408,132],[512,1424,84]].forEach(function(b,bi){
      var bg=ctx.createRadialGradient(b[0]*u,b[1]*u,2,b[0]*u,b[1]*u,b[2]*u);
      var bc=bi%3===2?"255,170,150":"255,205,110";
      bg.addColorStop(0,"rgba("+bc+",0.34)"); bg.addColorStop(0.65,"rgba("+bc+",0.16)");
      bg.addColorStop(1,"rgba("+bc+",0)");
      ctx.fillStyle=bg; circ(ctx,b[0]*u,b[1]*u,b[2]*u);
    });
    ctx.fillStyle="rgba(16,44,30,0.55)";
    [[-30,-24,150,64],[96,-40,130,58],[1010,-26,150,66],[884,-44,126,56]].forEach(function(e){
      ctx.beginPath(); ctx.ellipse(e[0]*u,e[1]*u,e[2]*u,e[3]*u,0,0,Math.PI*2); ctx.fill();
    });
    rnd=mulberry(283);
    for (i=0;i<36;i++){ /* light snow dust */
      ctx.fillStyle="rgba(255,255,255,"+(0.25+rnd()*0.5)+")";
      circ(ctx,rnd()*W,rnd()*H,(1.6+rnd()*2.6)*u);
    }
  }
  else if (scene==="shanghai"){
    /* the Bund at dusk: purple-pink sky, river, historic rooftops in front */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#33255e"); g.addColorStop(0.3,"#7a4478");
    g.addColorStop(0.5,"#c96a7e"); g.addColorStop(0.62,"#f2a06a"); g.addColorStop(1,"#2a2a52");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,251,46,0.22);
    glow(ctx,W*0.62,780*u,380*u,"#ffb35c",0.55);
    cloud(ctx,180*u,330*u,0.8,u);
    cloud(ctx,850*u,270*u,0.65,u);
    /* Lujiazui across the river */
    skylineRow(ctx,W,790*u,u,257,"#3a2c5e",120,300);
    /* Shanghai Tower, twisting */
    ctx.fillStyle="#4a3a72";
    ctx.beginPath();
    ctx.moveTo(806*u,790*u); ctx.quadraticCurveTo(812*u,560*u,842*u,368*u);
    ctx.quadraticCurveTo(868*u,560*u,882*u,790*u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(142,202,230,0.85)"; ctx.lineWidth=3*u;
    for (i=0;i<6;i++){
      ctx.beginPath(); ctx.moveTo(812*u,716*u-i*58*u);
      ctx.quadraticCurveTo(846*u,686*u-i*58*u,878*u,716*u-i*58*u); ctx.stroke();
    }
    /* Jin Mao, stepped */
    ctx.fillStyle="#54427c";
    ctx.fillRect(716*u,580*u,70*u,210*u);
    ctx.fillRect(729*u,492*u,44*u,96*u);
    ctx.fillRect(740*u,424*u,22*u,76*u);
    ctx.beginPath(); ctx.moveTo(740*u,424*u); ctx.lineTo(751*u,356*u); ctx.lineTo(762*u,424*u); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffd98a";
    for (i=0;i<5;i++) ctx.fillRect(728*u,612*u+i*36*u,46*u,14*u);
    /* Oriental Pearl Tower, the focus */
    var px=560*u;
    ctx.strokeStyle="#8a4a7a"; ctx.lineWidth=12*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(px,790*u); ctx.lineTo(px,352*u); ctx.stroke();
    ctx.lineWidth=8*u;
    ctx.beginPath(); ctx.moveTo(px-66*u,790*u); ctx.quadraticCurveTo(px-28*u,640*u,px-11*u,586*u); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px+66*u,790*u); ctx.quadraticCurveTo(px+28*u,640*u,px+11*u,586*u); ctx.stroke();
    [[636,80],[452,56]].forEach(function(sph){
      var sg=ctx.createRadialGradient(px-sph[1]*u*0.35,(sph[0]-sph[1]*0.35)*u,8*u,px,sph[0]*u,sph[1]*u*1.15);
      sg.addColorStop(0,"#ffd6ec"); sg.addColorStop(0.45,"#e0529a"); sg.addColorStop(1,"#7a1f5e");
      ctx.fillStyle=sg; circ(ctx,px,sph[0]*u,sph[1]*u);
      ctx.strokeStyle="rgba(255,214,236,0.85)"; ctx.lineWidth=3*u;
      ctx.beginPath(); ctx.arc(px,sph[0]*u,sph[1]*u,0,Math.PI*2); ctx.stroke();
      glow(ctx,px,sph[0]*u,sph[1]*u*1.7,"#ef476f",0.42);
    });
    ctx.strokeStyle="#e0529a"; ctx.lineWidth=6*u;
    ctx.beginPath(); ctx.moveTo(px,402*u); ctx.lineTo(px,352*u); ctx.stroke();
    sparkle(ctx,px,336*u,16*u,"#ffd166",1);
    /* the Huangpu, lower half */
    waterBand(ctx,W,790*u,1190*u,u,263,"#4a3a72","#1c2450");
    [[px,"#ef476f"],[844*u,"#8ecae6"],[W*0.16,"#ffd98a"]].forEach(function(rf){
      var rfg=ctx.createLinearGradient(0,796*u,0,1180*u);
      rfg.addColorStop(0,rf[1]); rfg.addColorStop(1,"rgba(255,255,255,0)");
      ctx.save(); ctx.globalAlpha=0.36; ctx.fillStyle=rfg;
      ctx.beginPath();
      ctx.moveTo(rf[0]-30*u,796*u); ctx.lineTo(rf[0]+30*u,796*u);
      ctx.lineTo(rf[0]+54*u,1180*u); ctx.lineTo(rf[0]-54*u,1180*u);
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    /* river cruise boat, left */
    var bx3=120*u, by=1006*u;
    ctx.fillStyle="rgba(255,255,255,0.32)";
    ctx.beginPath(); ctx.ellipse(bx3+140*u,by+52*u,200*u,16*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#7a1f2b";
    ctx.beginPath(); ctx.moveTo(bx3,by); ctx.lineTo(bx3+284*u,by);
    ctx.lineTo(bx3+248*u,by+46*u); ctx.lineTo(bx3+34*u,by+46*u); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#fdf6e0"; ctx.fillRect(bx3+34*u,by-52*u,216*u,52*u);
    ctx.fillRect(bx3+66*u,by-94*u,152*u,44*u);
    ctx.fillStyle="#ffd98a";
    for (i=0;i<8;i++) ctx.fillRect(bx3+52*u+i*26*u,by-38*u,16*u,24*u);
    for (i=0;i<6;i++) ctx.fillRect(bx3+82*u+i*26*u,by-82*u,16*u,22*u);
    for (i=0;i<18;i++){
      ctx.fillStyle=["#ffd166","#ef476f","#8ecae6"][i%3];
      circ(ctx,bx3+40*u+i*12.4*u,by-102*u-Math.sin(i/17*Math.PI)*18*u,4.8*u);
    }
    /* Bund rooftops in the foreground, cropped by the frame */
    var bund=[[0,300,196],[196,240,176],[372,318,206],[578,262,186],[764,306,236]];
    bund.forEach(function(b,idx){
      var bx2=b[0]*u, bw2=b[1]*u, bh=b[2]*u, btop=H-bh;
      ctx.fillStyle=idx%2?"#5a3a2c":"#6e4630";
      ctx.fillRect(bx2,btop,bw2,bh+4*u);
      ctx.fillStyle="#3d2417"; ctx.fillRect(bx2-6*u,btop-18*u,bw2+12*u,20*u);
      ctx.fillStyle="rgba(255,255,255,0.85)"; ctx.fillRect(bx2-6*u,btop-24*u,bw2+12*u,8*u);
      if (idx===2){ /* customs house clock tower rising from the row */
        ctx.fillStyle="#6e4630"; ctx.fillRect(bx2+bw2/2-34*u,btop-150*u,68*u,136*u);
        ctx.fillStyle="#3d2417";
        ctx.beginPath(); ctx.moveTo(bx2+bw2/2-42*u,btop-148*u);
        ctx.lineTo(bx2+bw2/2,btop-214*u); ctx.lineTo(bx2+bw2/2+42*u,btop-148*u);
        ctx.closePath(); ctx.fill();
        glow(ctx,bx2+bw2/2,btop-104*u,54*u,"#ffd98a",0.6);
        ctx.fillStyle="#fdf3d8"; circ(ctx,bx2+bw2/2,btop-104*u,25*u);
        ctx.strokeStyle="#26312a"; ctx.lineWidth=4*u; ctx.lineCap="round";
        ctx.beginPath(); ctx.moveTo(bx2+bw2/2,btop-104*u); ctx.lineTo(bx2+bw2/2,btop-122*u);
        ctx.moveTo(bx2+bw2/2,btop-104*u); ctx.lineTo(bx2+bw2/2+14*u,btop-97*u); ctx.stroke();
      }
      if (idx===4){ /* domed roof */
        ctx.fillStyle="#2e5a4a";
        ctx.beginPath(); ctx.arc(bx2+bw2/2,btop-16*u,62*u,Math.PI,0); ctx.fill();
        ctx.strokeStyle="#e3b94e"; ctx.lineWidth=4*u; ctx.lineCap="round";
        ctx.beginPath(); ctx.moveTo(bx2+bw2/2,btop-78*u); ctx.lineTo(bx2+bw2/2,btop-116*u); ctx.stroke();
        sparkle(ctx,bx2+bw2/2,btop-128*u,13*u,"#ffd166",1);
      }
      ctx.fillStyle="#ffd98a";
      for (var wy=btop+34*u;wy<H-36*u;wy+=52*u)
        for (var wx=bx2+22*u;wx<bx2+bw2-36*u;wx+=48*u){
          ctx.globalAlpha=0.85; ctx.fillRect(wx,wy,24*u,34*u);
        }
      ctx.globalAlpha=1;
      for (var lx2=0;lx2<8;lx2++){
        ctx.fillStyle=["#ffd166","#ef476f","#95d5b2"][lx2%3];
        circ(ctx,bx2+18*u+lx2*(bw2-36*u)/7,btop+8*u+Math.sin(lx2/7*Math.PI)*14*u,5*u);
      }
    });
    lamppost(ctx,84*u,1210*u,210*u,u);
    lamppost(ctx,W-84*u,1210*u,210*u,u);
  }
  else if (scene==="canada"){
    /* Banff: peaks, pine shore, and the lake mirroring it all */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#062338"); g.addColorStop(0.36,"#14586e");
    g.addColorStop(0.58,"#3d7d94"); g.addColorStop(1,"#0d3a52");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,271,120,0.36);
    moon(ctx,W*0.88,H*0.07,38*u,u);
    [[0.07,"rgba(110,255,190,0.24)"],[0.13,"rgba(140,220,255,0.17)"],[0.19,"rgba(190,150,255,0.13)"]].forEach(function(b){
      ctx.fillStyle=b[1];
      ctx.beginPath(); ctx.moveTo(0,H*b[0]);
      ctx.bezierCurveTo(W*0.3,H*(b[0]-0.07),W*0.62,H*(b[0]+0.08),W,H*(b[0]-0.03));
      ctx.lineTo(W,H*(b[0]+0.055));
      ctx.bezierCurveTo(W*0.62,H*(b[0]+0.155),W*0.3,H*(b[0]+0.01),0,H*(b[0]+0.085));
      ctx.closePath(); ctx.fill();
    });
    /* the Rockies across the middle */
    mountain(ctx,-180*u,884*u,620*u,560*u,"#2e4a63",u);
    mountain(ctx,W-440*u,884*u,620*u,620*u,"#274257",u);
    mountain(ctx,W*0.18,900*u,640*u,440*u,"#3d5f78",u);
    /* pine forest along the shore */
    ctx.fillStyle="#123a34";
    ctx.beginPath(); ctx.moveTo(0,884*u);
    ctx.quadraticCurveTo(W*0.5,846*u,W,884*u);
    ctx.lineTo(W,936*u); ctx.lineTo(0,936*u); ctx.closePath(); ctx.fill();
    for (i=0;i<14;i++) pine(ctx,W*(0.01+i*0.075),922*u,(96+((i*47)%70))*u,"#0f322c",true);
    /* the lake, lower half, holding the reflection */
    var lg=ctx.createLinearGradient(0,930*u,0,H);
    lg.addColorStop(0,"#2a6b84"); lg.addColorStop(0.5,"#17455e"); lg.addColorStop(1,"#0a2c42");
    ctx.fillStyle=lg; ctx.fillRect(0,930*u,W,H-930*u);
    ctx.save(); ctx.globalAlpha=0.34;
    ctx.translate(0,1860*u); ctx.scale(1,-1);
    mountain(ctx,-180*u,884*u,620*u,560*u,"#5d94a8",u);
    mountain(ctx,W-440*u,884*u,620*u,620*u,"#4a7d94",u);
    mountain(ctx,W*0.18,900*u,640*u,440*u,"#6d9db0",u);
    ctx.restore();
    rnd=mulberry(277);
    for (i=0;i<120;i++){
      ctx.strokeStyle=["#95d5b2","#8ecae6","#ffffff","#ffd98a"][i%4];
      ctx.globalAlpha=0.14+rnd()*0.4; ctx.lineWidth=(2+rnd()*3)*u; ctx.lineCap="round";
      var lx3=rnd()*W, ly3=946*u+rnd()*(H-986*u);
      ctx.beginPath(); ctx.moveTo(lx3,ly3); ctx.lineTo(lx3+(24+rnd()*90)*u,ly3); ctx.stroke();
    }
    ctx.globalAlpha=1;
    /* moonlight path on the water */
    var mg=ctx.createLinearGradient(0,936*u,0,H);
    mg.addColorStop(0,"rgba(255,246,214,0.5)"); mg.addColorStop(1,"rgba(255,246,214,0)");
    ctx.fillStyle=mg;
    ctx.beginPath();
    ctx.moveTo(W*0.84,936*u); ctx.lineTo(W*0.92,936*u);
    ctx.lineTo(W*0.99,H); ctx.lineTo(W*0.77,H);
    ctx.closePath(); ctx.fill();
    /* log cabin on the left shore */
    var cbx=44*u, cby=952*u;
    ctx.fillStyle="#5a3a22"; ctx.fillRect(cbx,cby-138*u,204*u,138*u);
    ctx.strokeStyle="rgba(0,0,0,0.35)"; ctx.lineWidth=3*u;
    for (i=1;i<5;i++){ ctx.beginPath(); ctx.moveTo(cbx,cby-i*28*u); ctx.lineTo(cbx+204*u,cby-i*28*u); ctx.stroke(); }
    ctx.fillStyle="#3d2417";
    ctx.beginPath(); ctx.moveTo(cbx-22*u,cby-136*u); ctx.lineTo(cbx+102*u,cby-232*u);
    ctx.lineTo(cbx+226*u,cby-136*u); ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,0.96)"; ctx.lineWidth=13*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(cbx-16*u,cby-140*u); ctx.lineTo(cbx+102*u,cby-232*u);
    ctx.lineTo(cbx+220*u,cby-140*u); ctx.stroke();
    ctx.fillStyle="#6e4a34"; ctx.fillRect(cbx+150*u,cby-224*u,32*u,70*u);
    ctx.fillStyle="rgba(255,255,255,0.85)";
    circ(ctx,cbx+168*u,cby-242*u,12*u); circ(ctx,cbx+186*u,cby-268*u,16*u); circ(ctx,cbx+208*u,cby-298*u,20*u);
    glow(ctx,cbx+54*u,cby-80*u,68*u,"#ffca7a",0.65);
    ctx.fillStyle="#ffd98a"; ctx.fillRect(cbx+26*u,cby-110*u,56*u,60*u);
    ctx.strokeStyle="#3d2417"; ctx.lineWidth=4*u; ctx.strokeRect(cbx+26*u,cby-110*u,56*u,60*u);
    ctx.beginPath(); ctx.moveTo(cbx+54*u,cby-110*u); ctx.lineTo(cbx+54*u,cby-50*u); ctx.stroke();
    ctx.fillStyle="#4a2c14"; ctx.fillRect(cbx+120*u,cby-110*u,54*u,110*u);
    wreathRing(ctx,cbx+147*u,cby-76*u,22*u,u,281);
    bow(ctx,cbx+147*u,cby-50*u,0.34*u);
    /* cabin light reflected in the lake */
    ctx.save(); ctx.globalAlpha=0.4;
    var cgr=ctx.createLinearGradient(0,956*u,0,1240*u);
    cgr.addColorStop(0,"#ffca7a"); cgr.addColorStop(1,"rgba(255,202,122,0)");
    ctx.fillStyle=cgr;
    ctx.beginPath();
    ctx.moveTo(cbx+30*u,956*u); ctx.lineTo(cbx+170*u,956*u);
    ctx.lineTo(cbx+206*u,1240*u); ctx.lineTo(cbx-6*u,1240*u);
    ctx.closePath(); ctx.fill(); ctx.restore();
    /* wooden dock reaching into the lake */
    ctx.fillStyle="#4a3421";
    ctx.beginPath();
    ctx.moveTo(330*u,962*u); ctx.lineTo(420*u,962*u);
    ctx.lineTo(478*u,1180*u); ctx.lineTo(300*u,1180*u);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(0,0,0,0.4)"; ctx.lineWidth=3*u;
    for (i=1;i<6;i++){
      var dy3=962*u+i*36*u, dw3=45*u+i*14*u;
      ctx.beginPath(); ctx.moveTo(375*u-dw3,dy3); ctx.lineTo(375*u+dw3,dy3); ctx.stroke();
    }
    ctx.fillStyle="rgba(255,255,255,0.9)";
    ctx.beginPath(); ctx.moveTo(330*u,962*u); ctx.lineTo(420*u,962*u);
    ctx.lineTo(428*u,992*u); ctx.lineTo(322*u,992*u); ctx.closePath(); ctx.fill();
    decoratedTree(ctx,W-88*u,968*u,320*u,283);
    pine(ctx,W-206*u,958*u,210*u,"#14532d",true);
    reindeer(ctx,W*0.66,962*u,0.52*u,"#10262e");
    /* snowy banks in the near corners */
    ctx.fillStyle="#eef7fa";
    ctx.beginPath(); ctx.moveTo(0,H); ctx.lineTo(0,H-120*u);
    ctx.quadraticCurveTo(190*u,H-196*u,360*u,H-84*u);
    ctx.quadraticCurveTo(440*u,H-30*u,470*u,H); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W,H); ctx.lineTo(W,H-150*u);
    ctx.quadraticCurveTo(W-210*u,H-224*u,W-380*u,H-96*u);
    ctx.quadraticCurveTo(W-450*u,H-36*u,W-480*u,H); ctx.closePath(); ctx.fill();
    pine(ctx,58*u,H-8*u,250*u,"#14532d",true);
    gift(ctx,W-190*u,H-96*u,100*u,76*u,"#a31621","#e3b94e");
  }
  else if (scene==="australia"){
    /* Sydney summer Christmas: Opera House in front, bridge behind */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#1d8fd6"); g.addColorStop(0.4,"#6dbdea");
    g.addColorStop(0.68,"#bde8f5"); g.addColorStop(1,"#fdf3d8");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    glow(ctx,88*u,92*u,180*u,"#fff2b0",0.9);
    ctx.fillStyle="#ffd94d"; circ(ctx,88*u,92*u,44*u);
    ctx.strokeStyle="rgba(255,190,40,0.9)"; ctx.lineWidth=7*u; ctx.lineCap="round";
    for (i=0;i<8;i++){
      var sa=i/8*Math.PI*2;
      ctx.beginPath();
      ctx.moveTo(88*u+Math.cos(sa)*58*u,92*u+Math.sin(sa)*58*u);
      ctx.lineTo(88*u+Math.cos(sa)*80*u,92*u+Math.sin(sa)*80*u);
      ctx.stroke();
    }
    cloud(ctx,760*u,140*u,1.0,u);
    cloud(ctx,852*u,316*u,0.6,u);
    cloud(ctx,120*u,420*u,0.62,u);
    /* faint city skyline behind the bridge */
    skylineRow(ctx,W,760*u,u,293,"rgba(90,140,180,0.55)",120,300);
    /* Harbour Bridge behind everything */
    ctx.strokeStyle="#33506b"; ctx.lineWidth=19*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(-40*u,730*u);
    ctx.quadraticCurveTo(W/2,190*u,W+40*u,730*u); ctx.stroke();
    ctx.lineWidth=7*u; ctx.strokeStyle="rgba(51,80,107,0.85)";
    for (i=1;i<13;i++){
      var bt=i/13, bxx=W*bt;
      var byy=(1-bt)*(1-bt)*730*u+2*(1-bt)*bt*190*u+bt*bt*730*u;
      ctx.beginPath(); ctx.moveTo(bxx,byy); ctx.lineTo(bxx,762*u); ctx.stroke();
    }
    ctx.fillStyle="#41637f"; ctx.fillRect(0,748*u,W,28*u);
    ctx.fillStyle="#8a7a63";
    ctx.fillRect(6*u,646*u,62*u,196*u); ctx.fillRect(W-68*u,646*u,62*u,196*u);
    ctx.fillStyle="#a31621";
    ctx.beginPath(); ctx.moveTo(6*u,646*u); ctx.lineTo(37*u,598*u); ctx.lineTo(68*u,646*u); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(W-68*u,646*u); ctx.lineTo(W-37*u,598*u); ctx.lineTo(W-6*u,646*u); ctx.closePath(); ctx.fill();
    /* harbour water */
    waterBand(ctx,W,776*u,1200*u,u,307,"#1d9ec4","#0d6b96");
    /* sailboats */
    [[170,920,1],[330,1010,0.72]].forEach(function(sb){
      var sbx=sb[0]*u, sby=sb[1]*u, ss=sb[2];
      ctx.fillStyle="#ffffff";
      ctx.beginPath(); ctx.moveTo(sbx,sby-150*u*ss); ctx.lineTo(sbx,sby-14*u*ss);
      ctx.lineTo(sbx+80*u*ss,sby-14*u*ss); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#ef476f";
      ctx.beginPath(); ctx.moveTo(sbx-9*u*ss,sby-126*u*ss); ctx.lineTo(sbx-9*u*ss,sby-14*u*ss);
      ctx.lineTo(sbx-60*u*ss,sby-14*u*ss); ctx.closePath(); ctx.fill();
      ctx.strokeStyle="#5a4038"; ctx.lineWidth=6*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(sbx,sby-158*u*ss); ctx.lineTo(sbx,sby+6*u*ss); ctx.stroke();
      ctx.fillStyle="#7a1f2b";
      ctx.beginPath(); ctx.moveTo(sbx-76*u*ss,sby); ctx.lineTo(sbx+98*u*ss,sby);
      ctx.lineTo(sbx+72*u*ss,sby+34*u*ss); ctx.lineTo(sbx-48*u*ss,sby+34*u*ss); ctx.closePath(); ctx.fill();
    });
    /* Opera House, big in the foreground */
    var ox=400*u, obase=1276*u;
    ctx.fillStyle="#b8a888"; ctx.fillRect(ox-30*u,obase-44*u,620*u,52*u);
    ctx.fillStyle="#c9b896"; ctx.fillRect(ox-44*u,obase-66*u,648*u,28*u);
    [[0,190,330],[118,156,452],[228,126,368],[326,96,262],[410,70,178]].forEach(function(sail){
      var sx=ox+sail[0]*u, sw=sail[1]*u, sh=sail[2]*u;
      var sgr=ctx.createLinearGradient(sx,obase-sh,sx+sw,obase);
      sgr.addColorStop(0,"#ffffff"); sgr.addColorStop(1,"#e0d4ba");
      ctx.fillStyle=sgr;
      ctx.beginPath();
      ctx.moveTo(sx,obase-58*u);
      ctx.quadraticCurveTo(sx+sw*0.06,obase-sh,sx+sw*0.74,obase-sh*0.95);
      ctx.quadraticCurveTo(sx+sw*0.68,obase-sh*0.4,sx+sw,obase-58*u);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle="rgba(140,120,90,0.55)"; ctx.lineWidth=2.6*u; ctx.stroke();
      ctx.strokeStyle="rgba(140,120,90,0.38)"; ctx.lineWidth=2*u;
      ctx.beginPath(); ctx.moveTo(sx+sw*0.74,obase-sh*0.95);
      ctx.quadraticCurveTo(sx+sw*0.5,obase-sh*0.45,sx+sw*0.56,obase-58*u); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx+sw*0.74,obase-sh*0.95);
      ctx.quadraticCurveTo(sx+sw*0.3,obase-sh*0.5,sx+sw*0.3,obase-58*u); ctx.stroke();
    });
    wreathRing(ctx,ox+196*u,obase-210*u,42*u,u,311);
    bow(ctx,ox+196*u,obase-162*u,0.52*u);
    /* beach sweeping in from the bottom left */
    ctx.fillStyle="#f7e3ae";
    ctx.beginPath(); ctx.moveTo(0,H); ctx.lineTo(0,1120*u);
    ctx.quadraticCurveTo(300*u,1180*u,470*u,1300*u);
    ctx.quadraticCurveTo(560*u,1360*u,600*u,H);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle="rgba(255,255,255,0.9)"; ctx.lineWidth=10*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(0,1128*u);
    ctx.quadraticCurveTo(300*u,1188*u,470*u,1308*u); ctx.stroke();
    /* beach umbrella + surfboard in a Santa hat */
    ctx.strokeStyle="#8a5a34"; ctx.lineWidth=8*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(120*u,H-14*u); ctx.lineTo(158*u,H-216*u); ctx.stroke();
    for (i=0;i<6;i++){
      ctx.fillStyle=i%2?"#fdf6e0":"#e05260";
      ctx.beginPath(); ctx.moveTo(158*u,H-216*u);
      ctx.arc(158*u,H-216*u,132*u,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);
      ctx.closePath(); ctx.fill();
    }
    ctx.save(); ctx.translate(338*u,H-132*u); ctx.rotate(0.3);
    ctx.fillStyle="#2ec4b6";
    ctx.beginPath(); ctx.ellipse(0,0,38*u,132*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#fdf6e0";
    ctx.beginPath(); ctx.ellipse(0,0,17*u,116*u,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#a31621";
    ctx.beginPath(); ctx.moveTo(-34*u,-108*u); ctx.quadraticCurveTo(6*u,-176*u,58*u,-142*u);
    ctx.quadraticCurveTo(24*u,-116*u,34*u,-98*u); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#ffffff"; circ(ctx,60*u,-140*u,14*u);
    rr(ctx,-38*u,-112*u,76*u,18*u,9*u); ctx.fill();
    ctx.restore();
    /* decorated palm at the left edge */
    ctx.strokeStyle="#8a5a34"; ctx.lineWidth=16*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(26*u,H-6*u);
    ctx.quadraticCurveTo(6*u,H-210*u,66*u,H-300*u); ctx.stroke();
    ctx.strokeStyle="#1d8a5a"; ctx.lineWidth=11*u;
    for (i=0;i<7;i++){
      var pa=-Math.PI*0.98+i*0.34;
      ctx.beginPath(); ctx.moveTo(66*u,H-300*u);
      ctx.quadraticCurveTo(66*u+Math.cos(pa)*104*u,H-300*u+Math.sin(pa)*72*u-28*u,
        66*u+Math.cos(pa)*162*u,H-300*u+Math.sin(pa)*104*u+48*u);
      ctx.stroke();
      ctx.fillStyle=["#e05260","#ffd166","#4cc9f0"][i%3];
      circ(ctx,66*u+Math.cos(pa)*142*u,H-300*u+Math.sin(pa)*92*u+32*u,11*u);
    }
    gift(ctx,196*u,H-96*u,96*u,74*u,"#a31621","#ffd166");
    personSil(ctx,452*u,H-18*u,112*u,"#7a4a34",u);
  }
  else if (scene==="usa"){
    /* Rockefeller Center: one giant tree, the rink below */
    g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"#0a1a3e"); g.addColorStop(0.5,"#24406e"); g.addColorStop(1,"#4a6b96");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,313,90,0.34);
    moon(ctx,W*0.09,H*0.06,36*u,u);
    /* side buildings, kept quiet */
    litBuilding(ctx,-30*u,1240*u,190*u,760*u,"#16294e",u,317);
    litBuilding(ctx,W-160*u,1240*u,190*u,820*u,"#14264a",u,331);
    /* the Rockefeller slab behind the tree */
    var rx4=316*u, rw4=368*u;
    ctx.fillStyle="#2c4470"; ctx.fillRect(rx4,300*u,rw4,940*u);
    ctx.fillStyle="#22365c"; ctx.fillRect(rx4+44*u,238*u,rw4-88*u,70*u);
    ctx.fillStyle="#ffd98a";
    rnd=mulberry(337);
    for (var wy4=340*u;wy4<1200*u;wy4+=46*u)
      for (var wx4=rx4+26*u;wx4<rx4+rw4-40*u;wx4+=44*u)
        if (rnd()>0.34){ ctx.globalAlpha=0.5+rnd()*0.5; ctx.fillRect(wx4,wy4,22*u,28*u); }
    ctx.globalAlpha=1;
    ctx.fillStyle="#e05260"; circ(ctx,W/2,222*u,8*u);
    glow(ctx,W/2,222*u,44*u,"#e05260",0.65);
    /* snow-covered plaza */
    snowGround(ctx,W,H,u,1210*u,"#eaf3ff");
    /* THE tree */
    glow(ctx,W/2,820*u,430*u,"#ffd166",0.4);
    decoratedTree(ctx,W/2,1246*u,830*u,347);
    gift(ctx,W/2-252*u,H-190*u,118*u,90*u,"#a31621","#e3b94e");
    gift(ctx,W/2+146*u,H-182*u,106*u,82*u,"#14532d","#ffd166");
    gift(ctx,W/2-96*u,H-160*u,92*u,70*u,"#1d3a6e","#fdf3d8");
    /* flags ringing the rink */
    for (i=0;i<9;i++){
      var fax=(96+i*101)*u, fay=1262*u+Math.sin(i/8*Math.PI)*26*u;
      ctx.strokeStyle="#8a7a63"; ctx.lineWidth=5*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(fax,fay); ctx.lineTo(fax,fay-96*u); ctx.stroke();
      ctx.fillStyle=["#a31621","#e3b94e","#14532d","#fdf3d8"][i%4];
      ctx.beginPath(); ctx.moveTo(fax,fay-96*u); ctx.lineTo(fax+44*u,fay-82*u);
      ctx.lineTo(fax,fay-68*u); ctx.closePath(); ctx.fill();
    }
    /* the ice rink with skaters */
    ctx.fillStyle="rgba(222,242,252,0.98)";
    ctx.beginPath(); ctx.ellipse(W/2,H-72*u,372*u,66*u,0,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle="rgba(140,180,215,0.85)"; ctx.lineWidth=3.4*u;
    ctx.beginPath(); ctx.ellipse(W/2,H-72*u,318*u,50*u,0,0,Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(W/2,H-72*u,220*u,34*u,0,0,Math.PI*2); ctx.stroke();
    skater(ctx,300*u,H-78*u,0.92,"#a31621",u);
    skater(ctx,452*u,H-52*u,1.05,"#1d3a6e",u);
    skater(ctx,612*u,H-84*u,0.88,"#14532d",u);
    skater(ctx,724*u,H-56*u,0.98,"#7a1f5e",u);
    skater(ctx,196*u,H-56*u,0.8,"#b98a2f",u);
    lamppost(ctx,84*u,H-16*u,310*u,u);
    lamppost(ctx,W-84*u,H-16*u,310*u,u);
  }
}

/* ================= decorations overlay ================= */
function drawDecorations(ctx,W,H){
  var u=Math.min(W,H)/1000, rnd, i;
  if (OCC_ID==="birthday") drawBdayDecorations(ctx,W,H,u);
  if (OCC_ID==="thankyou") drawTyDecorations(ctx,W,H,u);
  if (OCC_ID==="newyear") drawNyDecorations(ctx,W,H,u);
  if (OCC_ID==="cny"||OCC_ID==="solstice") drawCnyDecorations(ctx,W,H,u);
  if (OCC_ID==="anniversary") drawAnnDecorations(ctx,W,H,u);
  if (state.deco.baubles){
    rnd=mulberry(71);
    var cols=[["#e05260","#8c1220"],["#f2c14e","#a97c1f"],["#3fa7a0","#14524e"],["#e8e3d5","#a89f88"],["#b01e28","#5d0a14"]];
    var n=7;
    for (i=0;i<n;i++){
      var x=W*(0.08+0.84*(i/(n-1)))+(rnd()-0.5)*26*u;
      var len=(58+rnd()*128)*u, r=(23+rnd()*14)*u;
      ctx.strokeStyle="rgba(227,185,78,0.85)"; ctx.lineWidth=2*u;
      ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,len); ctx.stroke();
      ctx.fillStyle="#c9971f"; ctx.fillRect(x-8*u,len,16*u,11*u);
      var c=cols[i%cols.length];
      var g=ctx.createRadialGradient(x-r*0.35,len+11*u+r*0.6,r*0.15,x,len+11*u+r,r*1.15);
      g.addColorStop(0,"#ffffff"); g.addColorStop(0.25,c[0]); g.addColorStop(1,c[1]);
      ctx.fillStyle=g; circ(ctx,x,len+11*u+r,r);
      ctx.fillStyle="rgba(255,255,255,0.75)";
      ctx.beginPath(); ctx.ellipse(x-r*0.38,len+11*u+r*0.62,r*0.2,r*0.32,-0.5,0,Math.PI*2); ctx.fill();
    }
  }
  if (state.deco.ribbon){
    bow(ctx,88*u,86*u,1.0*u);
    bow(ctx,W-88*u,86*u,1.0*u);
  }
  if (state.deco.stars){
    rnd=mulberry(83);
    for (i=0;i<24;i++) sparkle(ctx,rnd()*W,rnd()*H,(6+rnd()*14)*u,"#ffd98a",0.3+rnd()*0.6);
  }
  if (state.deco.snow){
    rnd=mulberry(97);
    for (i=0;i<64;i++){
      var x2=rnd()*W, y2=rnd()*H;
      if (i%3===0) snowflake(ctx,x2,y2,(8+rnd()*12)*u,0.45+rnd()*0.5);
      else { ctx.fillStyle="rgba(255,255,255,"+(0.35+rnd()*0.55)+")"; circ(ctx,x2,y2,(1.8+rnd()*3.2)*u); }
    }
  }
}

/* ================= birthday edition: shared motifs ================= */
var BD_PARTY=["#ef476f","#ffd166","#06d6a0","#4cc9f0","#b388eb","#ff8fab","#f78c6b"];
var BD_BALLOON=[["#ff5d8f","#b3124a"],["#ffd166","#c98d00"],["#4cc9f0","#1b6f9e"],
  ["#b388eb","#6a3fb5"],["#06d6a0","#03845f"],["#ff9f68","#c4521a"],["#f15bb5","#9b1c6e"]];
function bdBalloon(ctx,x,y,rx,col,u,knotTo){
  var ry=rx*1.2;
  if (knotTo){
    ctx.strokeStyle="rgba(255,255,255,0.75)"; ctx.lineWidth=1.8*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(x,y+ry+10*u);
    ctx.quadraticCurveTo((x+knotTo[0])/2+(x<knotTo[0]?-24:24)*u,(y+ry+knotTo[1])/2,knotTo[0],knotTo[1]);
    ctx.stroke();
  }
  var g=ctx.createRadialGradient(x-rx*0.38,y-ry*0.42,rx*0.1,x,y,ry*1.12);
  g.addColorStop(0,"#ffffff"); g.addColorStop(0.24,col[0]); g.addColorStop(1,col[1]);
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=col[1];
  ctx.beginPath(); ctx.moveTo(x-8*u*(rx/60),y+ry+11*u); ctx.lineTo(x+8*u*(rx/60),y+ry+11*u);
  ctx.lineTo(x,y+ry-3*u); ctx.closePath(); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.7)";
  ctx.beginPath(); ctx.ellipse(x-rx*0.4,y-ry*0.42,rx*0.17,ry*0.28,-0.45,0,Math.PI*2); ctx.fill();
}
function bdConfettiField(ctx,W,H,u,seed,n,cols,y0,y1,alpha){
  var rnd=mulberry(seed), i;
  for (i=0;i<n;i++){
    var x=rnd()*W, y=(y0+rnd()*(y1-y0))*H, a=rnd()*Math.PI, kind=rnd();
    ctx.save(); ctx.translate(x,y); ctx.rotate(a);
    ctx.globalAlpha=(alpha||1)*(0.55+rnd()*0.45);
    ctx.fillStyle=cols[i%cols.length];
    if (kind<0.55) ctx.fillRect(-7*u,-3.5*u,14*u,7*u);
    else if (kind<0.8){ ctx.beginPath(); ctx.arc(0,0,(3+rnd()*3.5)*u,0,Math.PI*2); ctx.fill(); }
    else {
      ctx.strokeStyle=cols[i%cols.length]; ctx.lineWidth=3*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(-12*u,0); ctx.bezierCurveTo(-4*u,-9*u,4*u,9*u,12*u,0); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.globalAlpha=1;
}
function bdBunting(ctx,x1,x2,y,sag,u,seed,cols,size){
  var n=Math.max(6,Math.round((x2-x1)/(64*u*(size||1)))), i;
  ctx.strokeStyle="rgba(90,60,70,0.7)"; ctx.lineWidth=2.2*u;
  ctx.beginPath(); ctx.moveTo(x1,y); ctx.quadraticCurveTo((x1+x2)/2,y+sag*2,x2,y); ctx.stroke();
  for (i=0;i<n;i++){
    var t=(i+0.5)/n, x=x1+(x2-x1)*t, yy=(1-t)*(1-t)*y+2*(1-t)*t*(y+sag*2)+t*t*y;
    var w=26*u*(size||1), h=44*u*(size||1);
    ctx.fillStyle=cols[(i+seed)%cols.length];
    ctx.beginPath(); ctx.moveTo(x-w,yy); ctx.lineTo(x+w,yy); ctx.lineTo(x,yy+h); ctx.closePath(); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,0.28)";
    ctx.beginPath(); ctx.moveTo(x-w,yy); ctx.lineTo(x-w*0.2,yy); ctx.lineTo(x-w*0.1,yy+h*0.55); ctx.closePath(); ctx.fill();
  }
}
function bdCandle(ctx,x,baseY,h,w,col,u,flame){
  ctx.fillStyle=col; rr(ctx,x-w/2,baseY-h,w,h,w*0.3); ctx.fill();
  ctx.save(); rr(ctx,x-w/2,baseY-h,w,h,w*0.3); ctx.clip();
  ctx.strokeStyle="rgba(255,255,255,0.75)"; ctx.lineWidth=w*0.28;
  for (var s=-h;s<h;s+=w*1.1){ ctx.beginPath(); ctx.moveTo(x-w,baseY-h+s); ctx.lineTo(x+w,baseY-h+s+w*1.3); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle="#3a2a20"; ctx.lineWidth=2.4*u;
  ctx.beginPath(); ctx.moveTo(x,baseY-h); ctx.lineTo(x,baseY-h-9*u); ctx.stroke();
  if (flame!==false){
    var fy=baseY-h-12*u;
    glow(ctx,x,fy-10*u,70*u,"rgba(255,200,90,0.9)",0.55);
    ctx.fillStyle="#ffb63c";
    ctx.beginPath(); ctx.moveTo(x,fy-36*u);
    ctx.quadraticCurveTo(x+15*u,fy-8*u,x,fy+3*u); ctx.quadraticCurveTo(x-15*u,fy-8*u,x,fy-36*u); ctx.fill();
    ctx.fillStyle="#fff4c2";
    ctx.beginPath(); ctx.moveTo(x,fy-22*u);
    ctx.quadraticCurveTo(x+7*u,fy-6*u,x,fy+1*u); ctx.quadraticCurveTo(x-7*u,fy-6*u,x,fy-22*u); ctx.fill();
  }
}
/* one cake tier with a wavy drip of icing over its top edge */
function bdTier(ctx,cx,top,w,h,body,shade,icing,u,seed){
  var x=cx-w/2, rnd=mulberry(seed), i;
  var g=ctx.createLinearGradient(x,0,x+w,0);
  g.addColorStop(0,shade); g.addColorStop(0.22,body); g.addColorStop(0.7,body); g.addColorStop(1,shade);
  ctx.fillStyle=g; rr(ctx,x,top,w,h,14*u); ctx.fill();
  ctx.fillStyle=icing;
  ctx.beginPath(); ctx.moveTo(x,top+10*u);
  var n=Math.round(w/(46*u));
  for (i=0;i<n;i++){
    var sx=x+w*i/n, ex=x+w*(i+1)/n, d=(20+rnd()*42)*u;
    ctx.lineTo(sx,top+12*u);
    ctx.quadraticCurveTo(sx+2*u,top+d,(sx+ex)/2,top+d+6*u);
    ctx.quadraticCurveTo(ex-2*u,top+d,ex,top+12*u);
  }
  ctx.lineTo(x+w,top+10*u); ctx.lineTo(x+w,top); ctx.lineTo(x,top); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx,top+4*u,w/2,14*u,0,0,Math.PI*2); ctx.fill();
  /* sprinkles */
  for (i=0;i<Math.round(w/(14*u));i++){
    var px=x+18*u+rnd()*(w-36*u), py=top+56*u+rnd()*(h-76*u);
    ctx.save(); ctx.translate(px,py); ctx.rotate(rnd()*Math.PI);
    ctx.fillStyle=BD_PARTY[i%BD_PARTY.length]; ctx.globalAlpha=0.9;
    rr(ctx,-6*u,-2*u,12*u,4*u,2*u); ctx.fill(); ctx.restore();
  }
  ctx.globalAlpha=1;
}
function bdCupcake(ctx,cx,baseY,s,u,frost,wrap){
  ctx.save(); ctx.translate(cx,baseY); ctx.scale(s,s);
  ctx.fillStyle=wrap;
  ctx.beginPath(); ctx.moveTo(-58*u,-70*u); ctx.lineTo(58*u,-70*u); ctx.lineTo(44*u,0); ctx.lineTo(-44*u,0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,0.4)"; ctx.lineWidth=3*u;
  for (var i=-4;i<=4;i++){ ctx.beginPath(); ctx.moveTo(i*13*u,-70*u); ctx.lineTo(i*10*u,0); ctx.stroke(); }
  ctx.fillStyle=frost;
  ctx.beginPath(); ctx.ellipse(0,-82*u,66*u,26*u,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0,-108*u,50*u,24*u,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0,-130*u,30*u,18*u,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.45)";
  ctx.beginPath(); ctx.ellipse(-22*u,-112*u,16*u,7*u,-0.3,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#d7263d"; circ(ctx,0,-150*u,12*u);
  ctx.restore();
}

/* ================= birthday covers (v2) ================= */
/* Each cover has a static painting (bg, cached per size) and, for animated
   covers, an fx(ctx,W,H,u,tm) layer drawn every frame on top of it: candle
   flames, fireworks, disco lights, bobbing balloons. COVER_T is the time in
   seconds; still renders (thumbnails, PNG) use a fixed, nice-looking moment. */
var COVER_T=1.6;
var BD_BG_CACHE={};
function bdEll(ctx,x,y,rx,ry,rot,color){ ctx.fillStyle=color; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2); ctx.fill(); }

/* a living candle flame; (x,y) is the tip of the wick */
function bdFlame(ctx,x,y,u,tm,seed,s){
  s=s||1;
  var f=1+0.14*Math.sin(tm*11+seed*1.7)+0.07*Math.sin(tm*23.3+seed*3.1);
  var sway=(Math.sin(tm*5.3+seed)*3.2+Math.sin(tm*13.1+seed*2)*1.4)*u*s;
  var h=46*u*s*f, w=14*u*s;
  glow(ctx,x,y-h*0.45,(95+14*Math.sin(tm*9+seed))*u*s,"rgba(255,186,84,0.95)",0.42);
  glow(ctx,x,y-h*0.4,34*u*s,"rgba(255,236,170,1)",0.55);
  var g=ctx.createLinearGradient(0,y-h,0,y+4*u*s);
  g.addColorStop(0,"rgba(255,120,30,0.0)"); g.addColorStop(0.25,"#ff9a2e"); g.addColorStop(0.7,"#ffcf5a"); g.addColorStop(1,"#ffe9a8");
  ctx.fillStyle=g;
  ctx.beginPath(); ctx.moveTo(x+sway,y-h);
  ctx.bezierCurveTo(x+w*1.3,y-h*0.45,x+w,y+2*u*s,x,y+4*u*s);
  ctx.bezierCurveTo(x-w,y+2*u*s,x-w*1.3,y-h*0.45,x+sway,y-h);
  ctx.fill();
  ctx.fillStyle="rgba(255,255,235,0.95)";
  ctx.beginPath(); ctx.moveTo(x+sway*0.5,y-h*0.55);
  ctx.bezierCurveTo(x+w*0.55,y-h*0.25,x+w*0.45,y+1*u*s,x,y+2*u*s);
  ctx.bezierCurveTo(x-w*0.45,y+1*u*s,x-w*0.55,y-h*0.25,x+sway*0.5,y-h*0.55);
  ctx.fill();
  bdEll(ctx,x,y+1*u*s,4.5*u*s,6*u*s,0,"rgba(90,140,255,0.55)");
}
/* falling confetti overlay for covers */
function bdCoverConfetti(ctx,W,H,u,tm,n,cols,alpha){
  var rnd=mulberry(4711), i;
  for (i=0;i<n;i++){
    var x0=rnd(), y0=rnd(), sp=0.03+rnd()*0.04, ph=rnd()*6.28, sw=0.6+rnd()*1.2, w=(8+rnd()*8)*u, h=(4+rnd()*3)*u;
    var y=(((y0+tm*sp)%1.06)-0.03)*H, x=(x0+Math.sin(tm*sw+ph)*0.015)*W;
    ctx.save(); ctx.translate(x,y); ctx.rotate(tm*2+ph); ctx.scale(1,Math.cos(tm*2.7+ph));
    ctx.globalAlpha=alpha||0.9; ctx.fillStyle=cols[i%cols.length]; ctx.fillRect(-w/2,-h/2,w,h); ctx.restore();
  }
  ctx.globalAlpha=1;
}

var BDAY_SCENES={

  /* ---- black & gold chocolate drip cake, flickering candles ---- */
  bdNoirCake:{ animated:true,
    bg:function(ctx,W,H,u){
      var g=ctx.createRadialGradient(W/2,760*u,60*u,W/2,760*u,H*0.85);
      g.addColorStop(0,"#2a1f17"); g.addColorStop(0.5,"#120d0a"); g.addColorStop(1,"#050403");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      var rnd=mulberry(3131), i;
      for (i=0;i<26;i++) glow(ctx,rnd()*W,rnd()*H*0.75,(20+rnd()*70)*u,"rgba(230,180,90,0.9)",0.05+rnd()*0.1);
      for (i=0;i<140;i++){ ctx.fillStyle="rgba(232,196,120,"+(0.15+rnd()*0.5)+")"; circ(ctx,rnd()*W,rnd()*H*0.8,(0.6+rnd()*1.6)*u); }
      /* marble table */
      g=ctx.createLinearGradient(0,1150*u,0,H);
      g.addColorStop(0,"#3a3632"); g.addColorStop(1,"#141210");
      ctx.fillStyle=g; ctx.fillRect(0,1150*u,W,H-1150*u);
      ctx.strokeStyle="rgba(255,255,255,0.10)"; ctx.lineWidth=2*u;
      for (i=0;i<9;i++){ var vx=rnd()*W; ctx.beginPath(); ctx.moveTo(vx,1150*u);
        ctx.bezierCurveTo(vx+80*u,1230*u,vx-60*u,1300*u,vx+(rnd()-0.5)*300*u,H); ctx.stroke(); }
      ctx.fillStyle="rgba(255,230,180,0.18)"; ctx.fillRect(0,1150*u,W,3*u);
      /* gold stand */
      g=ctx.createLinearGradient(220*u,0,780*u,0);
      g.addColorStop(0,"#8a6a2c"); g.addColorStop(0.45,"#f3d68a"); g.addColorStop(0.6,"#c99a3e"); g.addColorStop(1,"#6e5222");
      ctx.fillStyle=g;
      ctx.beginPath(); ctx.ellipse(W/2,1120*u,300*u,30*u,0,0,Math.PI*2); ctx.fill();
      ctx.fillRect(W/2-22*u,1120*u,44*u,60*u);
      ctx.beginPath(); ctx.ellipse(W/2,1182*u,110*u,16*u,0,0,Math.PI*2); ctx.fill();
      /* cake body */
      var x0=270*u, x1=730*u, top=600*u, bot=1112*u;
      g=ctx.createLinearGradient(x0,0,x1,0);
      g.addColorStop(0,"#1c110b"); g.addColorStop(0.3,"#3b261a"); g.addColorStop(0.55,"#4a3021"); g.addColorStop(1,"#170e09");
      ctx.fillStyle=g; rr(ctx,x0,top,x1-x0,bot-top,18*u); ctx.fill();
      /* subtle layer lines */
      ctx.strokeStyle="rgba(0,0,0,0.25)"; ctx.lineWidth=3*u;
      [780,940].forEach(function(yy){ ctx.beginPath(); ctx.moveTo(x0+8*u,yy*u); ctx.lineTo(x1-8*u,yy*u); ctx.stroke(); });
      /* gold leaf on the right side */
      for (i=0;i<30;i++){
        var lx=(590+rnd()*130)*u, ly=(720+Math.pow(rnd(),0.8)*360)*u, ls=(4+rnd()*13)*u;
        var lg=ctx.createLinearGradient(lx-ls,ly-ls,lx+ls,ly+ls);
        lg.addColorStop(0,"#fff0b8"); lg.addColorStop(0.5,"#e2b552"); lg.addColorStop(1,"#a77b2a");
        ctx.fillStyle=lg; ctx.beginPath();
        for (var k=0;k<6;k++){ var a=k/6*6.28+rnd()*0.6, rd=ls*(0.5+rnd()*0.6); ctx.lineTo(lx+Math.cos(a)*rd,ly+Math.sin(a)*rd); }
        ctx.closePath(); ctx.fill();
      }
      /* ganache drip */
      ctx.fillStyle="#140804";
      ctx.beginPath(); ctx.moveTo(x0,top+14*u);
      var n=9;
      for (i=0;i<n;i++){
        var sx=x0+(x1-x0)*i/n, ex=x0+(x1-x0)*(i+1)/n, d=(40+rnd()*110)*u;
        ctx.lineTo(sx,top+18*u);
        ctx.quadraticCurveTo(sx+4*u,top+d,(sx+ex)/2,top+d+12*u);
        ctx.quadraticCurveTo(ex-4*u,top+d,ex,top+18*u);
      }
      ctx.lineTo(x1,top); ctx.lineTo(x0,top); ctx.closePath(); ctx.fill();
      /* glossy highlights on the drips */
      var rh=mulberry(55);
      ctx.strokeStyle="rgba(255,225,190,0.22)"; ctx.lineWidth=4*u; ctx.lineCap="round";
      for (i=0;i<n;i++){ var hx=x0+(x1-x0)*(i+0.35)/n; ctx.beginPath(); ctx.moveTo(hx,top+24*u); ctx.lineTo(hx,top+(36+rh()*40)*u); ctx.stroke(); }
      bdEll(ctx,W/2,top+2*u,(x1-x0)/2,22*u,0,"#1c0d06");
      ctx.strokeStyle="rgba(255,220,170,0.28)"; ctx.lineWidth=3*u;
      ctx.beginPath(); ctx.ellipse(W/2,top+2*u,(x1-x0)/2-10*u,16*u,0,Math.PI*1.05,Math.PI*1.6); ctx.stroke();
      /* gold spheres, cherries, macaron */
      [[-150,-6,16],[-110,4,11],[150,-4,15],[120,6,10],[-30,8,9]].forEach(function(p){
        var gg=ctx.createRadialGradient(W/2+p[0]*u-p[2]*0.4*u,top+p[1]*u-p[2]*0.4*u,1,W/2+p[0]*u,top+p[1]*u,p[2]*u);
        gg.addColorStop(0,"#fff4c8"); gg.addColorStop(0.5,"#e2b552"); gg.addColorStop(1,"#8a6522");
        ctx.fillStyle=gg; circ(ctx,W/2+p[0]*u,top+p[1]*u,p[2]*u);
      });
      [[40,-14],[78,-8]].forEach(function(p){
        bdEll(ctx,W/2+p[0]*u,top+p[1]*u,17*u,16*u,0,"#5b0f1a");
        ctx.fillStyle="rgba(255,255,255,0.5)"; circ(ctx,W/2+p[0]*u-5*u,top+p[1]*u-6*u,4*u);
        ctx.strokeStyle="#3b2a14"; ctx.lineWidth=2.4*u; ctx.beginPath(); ctx.moveTo(W/2+p[0]*u,top+(p[1]-15)*u);
        ctx.quadraticCurveTo(W/2+(p[0]+8)*u,top+(p[1]-45)*u,W/2+(p[0]+22)*u,top+(p[1]-52)*u); ctx.stroke();
      });
      /* candles */
      [[-70,150],[0,190],[70,150]].forEach(function(c){
        var cx=W/2+c[0]*u, ch=c[1]*u, cw=16*u, by=top-4*u;
        var cg=ctx.createLinearGradient(cx-cw/2,0,cx+cw/2,0);
        cg.addColorStop(0,"#d8cfc0"); cg.addColorStop(0.4,"#fffaf0"); cg.addColorStop(1,"#bdb3a3");
        ctx.fillStyle=cg; ctx.fillRect(cx-cw/2,by-ch,cw,ch);
        ctx.strokeStyle="#d9ae4f"; ctx.lineWidth=3*u;
        for (var s=0;s<ch;s+=30*u){ ctx.beginPath(); ctx.moveTo(cx-cw/2,by-s); ctx.lineTo(cx+cw/2,by-s-12*u); ctx.stroke(); }
        ctx.strokeStyle="#2a1d14"; ctx.lineWidth=2.4*u;
        ctx.beginPath(); ctx.moveTo(cx,by-ch); ctx.lineTo(cx,by-ch-10*u); ctx.stroke();
      });
    },
    fx:function(ctx,W,H,u,tm){
      var top=600*u;
      /* warm light breathing on the cake top */
      glow(ctx,W/2,top-40*u,(380+20*Math.sin(tm*7))*u,"rgba(255,180,80,0.9)",0.16+0.03*Math.sin(tm*9));
      [[-70,150,1],[0,190,2],[70,150,3]].forEach(function(c){
        bdFlame(ctx,W/2+c[0]*u,top-4*u-c[1]*u-10*u,u,tm,c[2],1.05);
      });
      /* embers drifting up */
      for (var i=0;i<14;i++){
        var ph=(tm*0.35+i/14)%1, ex=W/2+((i%3)-1)*70*u+Math.sin(tm*2+i)*26*u*ph, ey=top-230*u-ph*420*u;
        ctx.fillStyle="rgba(255,206,120,"+(0.75*(1-ph))+")"; circ(ctx,ex,ey,(2.6-1.6*ph)*u);
      }
    }
  },

  /* ---- night sky full of bursting fireworks ---- */
  bdFireworks:{ animated:true,
    bg:function(ctx,W,H,u){
      var g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#05061a"); g.addColorStop(0.55,"#1a1243"); g.addColorStop(0.82,"#4a1f5e"); g.addColorStop(1,"#14081e");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      starField(ctx,W,H,u,5150,140,0.7);
      /* soft clouds catching the light */
      var rnd=mulberry(77), i;
      for (i=0;i<6;i++) wcBlob(ctx,rnd()*W,(820+rnd()*160)*u,(200+rnd()*160)*u,(40+rnd()*30)*u,"rgba(255,140,200,0.07)",i*9+3,0.4);
      /* hills + lake */
      ctx.fillStyle="#0d0820";
      ctx.beginPath(); ctx.moveTo(0,1080*u);
      ctx.bezierCurveTo(200*u,1010*u,330*u,1050*u,470*u,1040*u);
      ctx.bezierCurveTo(640*u,1025*u,760*u,980*u,W,1050*u);
      ctx.lineTo(W,1150*u); ctx.lineTo(0,1150*u); ctx.closePath(); ctx.fill();
      g=ctx.createLinearGradient(0,1140*u,0,H);
      g.addColorStop(0,"#241445"); g.addColorStop(1,"#07040f");
      ctx.fillStyle=g; ctx.fillRect(0,1140*u,W,H-1140*u);
      ctx.strokeStyle="rgba(255,255,255,0.06)"; ctx.lineWidth=2*u;
      for (i=0;i<40;i++){ var lx=rnd()*W, ly=(1160+rnd()*230)*u; ctx.beginPath(); ctx.moveTo(lx,ly); ctx.lineTo(lx+(20+rnd()*60)*u,ly); ctx.stroke(); }
      /* tiny lantern lights along the shore */
      for (i=0;i<26;i++){ var px=rnd()*W, py=(1100+rnd()*40)*u; glow(ctx,px,py,10*u,"rgba(255,200,120,1)",0.5); ctx.fillStyle="#ffd98a"; circ(ctx,px,py,1.8*u); }
    },
    fx:function(ctx,W,H,u,tm){
      var cols=[["#ff4d8d","#ffd1e3"],["#ffd166","#fff4c8"],["#4cc9f0","#d6f6ff"],["#b388eb","#efe1ff"],["#06d6a0","#d2fff0"],["#ff9f43","#ffe2c2"]];
      var P=3.0, shells=6, k;
      ctx.save(); ctx.globalCompositeOperation="lighter";
      for (k=0;k<shells;k++){
        var tt=tm+k*P/shells+0.4, cyc=Math.floor(tt/P), a=tt-cyc*P;
        var r=mulberry(9000+k*131+cyc*17);
        var bx=(0.12+0.76*r())*W, by=(0.20+0.38*r())*H, R=(150+r()*130)*u, col=cols[Math.floor(r()*cols.length)];
        var rise=0.7;
        if (a<rise){
          var p=a/rise, e=1-Math.pow(1-p,2), sy=1100*u, cy=sy+(by-sy)*e, sx=bx+(1-e)*30*u;
          var tg=ctx.createLinearGradient(0,cy,0,cy+110*u);
          tg.addColorStop(0,"rgba(255,230,180,0.9)"); tg.addColorStop(1,"rgba(255,230,180,0)");
          ctx.strokeStyle=tg; ctx.lineWidth=3*u; ctx.beginPath(); ctx.moveTo(sx,cy); ctx.lineTo(sx+8*u,cy+110*u); ctx.stroke();
          ctx.fillStyle="#fff3d0"; circ(ctx,sx,cy,3.4*u);
          continue;
        }
        var b=(a-rise)/(P-rise);
        var ex=1-Math.pow(1-Math.min(1,b*1.7),3), fade=b<0.45?1:Math.max(0,1-(b-0.45)/0.55);
        if (b<0.12) glow(ctx,bx,by,R*1.3,col[0],0.5*(1-b/0.12));
        glow(ctx,bx,by,R*1.05*ex,col[0],0.12*fade);
        var n=56, i;
        for (i=0;i<n;i++){
          var ang=i/n*Math.PI*2+(r()-0.5)*0.08, spd=0.82+r()*0.18;
          var rr=R*ex*spd, drop=b*b*90*u;
          var px=bx+Math.cos(ang)*rr, py=by+Math.sin(ang)*rr+drop;
          var qx=bx+Math.cos(ang)*rr*0.72, qy=by+Math.sin(ang)*rr*0.72+drop*0.7;
          ctx.strokeStyle=col[0]; ctx.globalAlpha=0.55*fade; ctx.lineWidth=2.4*u;
          ctx.beginPath(); ctx.moveTo(qx,qy); ctx.lineTo(px,py); ctx.stroke();
          var tw=b>0.5 ? (Math.sin(tm*40+i*1.7)>0?1:0.25) : 1;
          ctx.globalAlpha=fade*tw; ctx.fillStyle=col[1]; circ(ctx,px,py,3*u);
        }
        /* inner ring */
        for (i=0;i<22;i++){
          var a2=i/22*Math.PI*2, r2=R*0.45*ex;
          ctx.globalAlpha=0.8*fade; ctx.fillStyle=col[0];
          circ(ctx,bx+Math.cos(a2)*r2,by+Math.sin(a2)*r2+b*b*60*u,2.6*u);
        }
        /* shimmering reflection on the lake: broken horizontal strokes */
        ctx.strokeStyle=col[0]; ctx.lineCap="round";
        for (i=0;i<14;i++){
          var ry=1165*u+i*16*u, rw=R*ex*(0.55-i*0.025)*(0.7+0.3*Math.sin(tm*3+i*1.9));
          ctx.globalAlpha=0.22*fade*(1-i/14); ctx.lineWidth=(5-i*0.2)*u;
          ctx.beginPath(); ctx.moveTo(bx-rw+Math.sin(tm*2+i)*8*u,ry); ctx.lineTo(bx+rw+Math.sin(tm*2+i)*8*u,ry); ctx.stroke();
        }
        ctx.globalAlpha=1;
      }
      ctx.restore();
    }
  },

  /* ---- disco: mirror ball, sweeping beams, light-up dance floor ---- */
  bdDisco:{ animated:true,
    bg:function(ctx,W,H,u){
      var g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#0a0414"); g.addColorStop(0.6,"#1a0830"); g.addColorStop(1,"#07020c");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      /* back wall curtain folds */
      for (var i=0;i<14;i++){
        var x=i*W/13;
        var cg=ctx.createLinearGradient(x-40*u,0,x+40*u,0);
        cg.addColorStop(0,"rgba(120,30,140,0)"); cg.addColorStop(0.5,"rgba(120,30,140,0.18)"); cg.addColorStop(1,"rgba(120,30,140,0)");
        ctx.fillStyle=cg; ctx.fillRect(x-40*u,0,80*u,980*u);
      }
      ctx.strokeStyle="rgba(220,220,240,0.7)"; ctx.lineWidth=2*u;
      ctx.beginPath(); ctx.moveTo(W/2,0); ctx.lineTo(W/2,300*u); ctx.stroke();
    },
    fx:function(ctx,W,H,u,tm){
      var cx=W/2, cy=440*u, R=150*u, i, j;
      var cols=["#ff3fa4","#38d9ff","#ffe14d","#9b5cff","#3dffa8","#ff8a3d"];
      ctx.save(); ctx.globalCompositeOperation="lighter";
      /* beams from the ball */
      for (i=0;i<10;i++){
        var a=i/10*Math.PI*2+tm*0.45, len=1500*u, wd=0.06;
        var bg2=ctx.createLinearGradient(cx,cy,cx+Math.cos(a)*len,cy+Math.sin(a)*len);
        bg2.addColorStop(0,"rgba(255,255,255,0)");
        bg2.addColorStop(0.15,cols[i%cols.length]);
        bg2.addColorStop(1,"rgba(0,0,0,0)");
        ctx.globalAlpha=0.16; ctx.fillStyle=bg2;
        ctx.beginPath(); ctx.moveTo(cx,cy);
        ctx.lineTo(cx+Math.cos(a-wd)*len,cy+Math.sin(a-wd)*len);
        ctx.lineTo(cx+Math.cos(a+wd)*len,cy+Math.sin(a+wd)*len); ctx.closePath(); ctx.fill();
      }
      /* stage spotlights sweeping from the floor corners */
      [[0,1,0],[W,-1,1.7]].forEach(function(s){
        var sa=-Math.PI/2+s[1]*(0.35+0.3*Math.sin(tm*0.9+s[2]));
        var sg=ctx.createLinearGradient(s[0],H,s[0]+Math.cos(sa)*1300*u,H+Math.sin(sa)*1300*u);
        sg.addColorStop(0,"rgba(255,255,255,0.35)"); sg.addColorStop(1,"rgba(255,255,255,0)");
        ctx.globalAlpha=0.5; ctx.fillStyle=sg;
        ctx.beginPath(); ctx.moveTo(s[0],H);
        ctx.lineTo(s[0]+Math.cos(sa-0.12)*1400*u,H+Math.sin(sa-0.12)*1400*u);
        ctx.lineTo(s[0]+Math.cos(sa+0.12)*1400*u,H+Math.sin(sa+0.12)*1400*u); ctx.closePath(); ctx.fill();
      });
      /* light spots wheeling round the room */
      var rnd=mulberry(606);
      for (i=0;i<70;i++){
        var rad=(230+rnd()*700)*u, a0=rnd()*6.28, sz=(5+rnd()*11)*u, c=cols[i%cols.length];
        var aa=a0+tm*0.45, sx=cx+Math.cos(aa)*rad, sy=cy+Math.sin(aa)*rad*0.85;
        if (sy>980*u) continue;
        ctx.globalAlpha=0.55+0.45*Math.sin(tm*6+i);
        glow(ctx,sx,sy,sz*2.6,c,0.5); ctx.fillStyle="#ffffff"; circ(ctx,sx,sy,sz*0.35);
      }
      ctx.restore();
      ctx.globalAlpha=1;
      /* dance floor in perspective, tiles lighting in a beat */
      var vy=640*u, fy=980*u, rows=6, colsN=8, beat=Math.floor(tm*2.6);
      var xAt=function(yy,ii){ var k=(yy-vy)/(H-vy); return cx+((ii/colsN)-0.5)*W*2.1*k; };
      for (j=0;j<rows;j++){
        var t0=j/rows, t1=(j+1)/rows;
        var y0=fy+(H-fy)*Math.pow(t0,1.35), y1=fy+(H-fy)*Math.pow(t1,1.35);
        for (i=0;i<colsN;i++){
          var hsh=mulberry(i*31+j*7+beat*101)();
          var lit=hsh>0.45, c2=cols[(i+j+beat)%cols.length];
          ctx.fillStyle=lit?c2:"#1c0f2b"; ctx.globalAlpha=lit?0.78:1;
          ctx.beginPath(); ctx.moveTo(xAt(y0,i),y0); ctx.lineTo(xAt(y0,i+1),y0); ctx.lineTo(xAt(y1,i+1),y1); ctx.lineTo(xAt(y1,i),y1); ctx.closePath(); ctx.fill();
          ctx.globalAlpha=1; ctx.strokeStyle="rgba(10,4,18,0.85)"; ctx.lineWidth=(2+j*0.8)*u; ctx.stroke();
          if (lit){
            var mx=(xAt(y0,i)+xAt(y1,i+1))/2, my=(y0+y1)/2;
            ctx.globalAlpha=0.35; ctx.fillStyle="#ffffff";
            ctx.beginPath(); ctx.ellipse(mx,my,(xAt(y0,i+1)-xAt(y0,i))*0.22,(y1-y0)*0.18,0,0,Math.PI*2); ctx.fill();
            ctx.globalAlpha=1;
          }
        }
      }
      var haze=ctx.createLinearGradient(0,fy-120*u,0,fy+40*u);
      haze.addColorStop(0,"rgba(255,63,164,0)"); haze.addColorStop(1,"rgba(255,63,164,0.18)");
      ctx.fillStyle=haze; ctx.fillRect(0,fy-120*u,W,160*u);
      /* the mirror ball */
      var bgx=ctx.createRadialGradient(cx-R*0.3,cy-R*0.35,R*0.1,cx,cy,R);
      bgx.addColorStop(0,"#e8e8f0"); bgx.addColorStop(1,"#4a4a5a");
      ctx.fillStyle=bgx; circ(ctx,cx,cy,R);
      var lats=12, lons=26, spin=tm*0.7;
      var P=function(la,lo){ return [cx+R*Math.cos(la)*Math.sin(lo), cy+R*Math.sin(la)]; };
      for (j=0;j<lats;j++){
        var la0=-Math.PI/2+j/lats*Math.PI, la1=-Math.PI/2+(j+1)/lats*Math.PI;
        for (i=0;i<lons;i++){
          var lo0=i/lons*Math.PI*2+spin, lo1=(i+1)/lons*Math.PI*2+spin;
          var mid=(lo0+lo1)/2;
          if (Math.cos(mid)<=0.02) continue;
          var p1=P(la0,lo0), p2=P(la0,lo1), p3=P(la1,lo1), p4=P(la1,lo0);
          var shade=0.35+0.55*Math.cos(mid)*Math.cos((la0+la1)/2);
          var flash=mulberry(j*97+i*13+Math.floor(tm*5))()>0.93;
          var v=Math.round(255*Math.min(1,shade));
          ctx.fillStyle=flash?"#ffffff":"rgb("+v+","+v+","+Math.min(255,v+14)+")";
          ctx.beginPath(); ctx.moveTo(p1[0],p1[1]); ctx.lineTo(p2[0],p2[1]); ctx.lineTo(p3[0],p3[1]); ctx.lineTo(p4[0],p4[1]); ctx.closePath(); ctx.fill();
          ctx.strokeStyle="rgba(20,20,30,0.55)"; ctx.lineWidth=1.2*u; ctx.stroke();
          if (flash) sparkle(ctx,(p1[0]+p3[0])/2,(p1[1]+p3[1])/2,26*u,"#ffffff",0.9);
        }
      }
      var rim=ctx.createRadialGradient(cx,cy,R*0.75,cx,cy,R);
      rim.addColorStop(0,"rgba(0,0,0,0)"); rim.addColorStop(1,"rgba(10,5,25,0.55)");
      ctx.fillStyle=rim; circ(ctx,cx,cy,R);
      sparkle(ctx,cx-R*0.45,cy-R*0.5,(30+10*Math.sin(tm*8))*u,"#ffffff",0.95);
    }
  },

  /* ---- loose watercolour wildflowers on white paper ---- */
  bdWildflowers:{
    bg:function(ctx,W,H,u){
      paper(ctx,W,H,u,"#fffdf9","#fbf5ec",9090);
      var rnd=mulberry(2468), i, k;
      var base=[W/2,1190*u];
      var pinks=["rgba(240,110,140,0.72)","rgba(225,70,105,0.68)","rgba(250,150,120,0.72)","rgba(205,55,95,0.68)"];
      var lilac=["rgba(160,115,220,0.68)","rgba(125,95,205,0.68)"];
      var greens=["rgba(110,150,100,0.6)","rgba(140,170,110,0.55)","rgba(90,130,95,0.6)"];
      var stems=[];
      for (i=0;i<24;i++){
        var a=-0.7+i/23*1.4+(rnd()-0.5)*0.1, len=(520+rnd()*300)*u;
        var tx=base[0]+Math.sin(a)*len*0.95, ty=base[1]-Math.cos(a)*len;
        stems.push({a:a,tx:tx,ty:ty,c:(base[0]+tx)/2+(rnd()-0.5)*60*u,kind:i%4});
      }
      /* stems first */
      stems.forEach(function(s){
        ctx.strokeStyle="rgba(96,135,90,0.7)"; ctx.lineWidth=3.2*u; ctx.lineCap="round";
        ctx.beginPath(); ctx.moveTo(base[0],base[1]); ctx.quadraticCurveTo(s.c,(base[1]+s.ty)/2,s.tx,s.ty); ctx.stroke();
      });
      /* leaves */
      for (i=0;i<44;i++){
        var s=stems[i%stems.length], t=0.2+rnd()*0.5;
        var lx=(1-t)*(1-t)*base[0]+2*(1-t)*t*s.c+t*t*s.tx, ly=(1-t)*(1-t)*base[1]+2*(1-t)*t*((base[1]+s.ty)/2)+t*t*s.ty;
        wcLeaf(ctx,lx,ly,(70+rnd()*60)*u,(16+rnd()*10)*u,s.a+(i%2?0.7:-0.7),greens[i%3],null,u);
      }
      /* blooms */
      stems.forEach(function(s,si){
        if (s.kind<2){
          /* salvia / lavender spike: petals stacked along the last third */
          for (k=0;k<14;k++){
            var t=0.62+k/14*0.38;
            var px=(1-t)*(1-t)*base[0]+2*(1-t)*t*s.c+t*t*s.tx, py=(1-t)*(1-t)*base[1]+2*(1-t)*t*((base[1]+s.ty)/2)+t*t*s.ty;
            var side=k%2?1:-1, sz=(24-k*0.9)*u;
            var col=s.kind?lilac[k%2]:pinks[(k+si)%4];
            wcBlob(ctx,px+side*sz*0.7,py,sz,sz*0.7,col,si*50+k,0.35);
          }
        } else if (s.kind===2){
          /* cosmos */
          var fx=s.tx, fy=s.ty, pr=(64+rnd()*22)*u, col2=pinks[si%4];
          for (k=0;k<7;k++){
            var a2=k/7*6.28+si;
            wcBlob(ctx,fx+Math.cos(a2)*pr*0.55,fy+Math.sin(a2)*pr*0.55,pr*0.5,pr*0.32,col2,si*9+k,0.3);
          }
          ctx.fillStyle="rgba(230,170,60,0.85)"; circ(ctx,fx,fy,pr*0.16);
        } else {
          /* small round buds */
          /* tulip-ish cup */
          var tc=["rgba(250,180,70,0.75)","rgba(240,110,90,0.72)","rgba(255,205,110,0.75)"][si%3];
          wcBlob(ctx,s.tx-14*u,s.ty+6*u,24*u,40*u,tc,si*3,0.2);
          wcBlob(ctx,s.tx+14*u,s.ty+6*u,24*u,40*u,tc,si*3+1,0.2);
          wcBlob(ctx,s.tx,s.ty,22*u,44*u,tc,si*3+2,0.2);
        }
      });
      /* fine ink outlines on a few petals, like the hand-painted cards */
      ctx.strokeStyle="rgba(60,40,40,0.55)"; ctx.lineWidth=1.6*u;
      for (i=0;i<9;i++){
        var s2=stems[(i*2)%stems.length];
        ctx.beginPath(); ctx.arc(s2.tx+(rnd()-0.5)*20*u,s2.ty+(rnd()-0.5)*30*u,(12+rnd()*16)*u,rnd()*3,rnd()*3+2.4); ctx.stroke();
      }
      splatter(ctx,W,H,u,321,["rgba(240,128,150,1)","rgba(176,140,220,1)","rgba(140,170,110,1)"],60,320,1300);
      /* twine bow */
      ctx.strokeStyle="#b48a5a"; ctx.lineWidth=5*u;
      ctx.beginPath(); ctx.ellipse(base[0]-34*u,base[1]-40*u,34*u,16*u,-0.3,0,6.28); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(base[0]+34*u,base[1]-40*u,34*u,16*u,0.3,0,6.28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(base[0],base[1]-40*u); ctx.quadraticCurveTo(base[0]-30*u,base[1]+10*u,base[0]-50*u,base[1]+60*u);
      ctx.moveTo(base[0],base[1]-40*u); ctx.quadraticCurveTo(base[0]+26*u,base[1]+10*u,base[0]+44*u,base[1]+64*u); ctx.stroke();
      ctx.strokeStyle="rgba(96,135,90,0.75)"; ctx.lineWidth=3.2*u;
      for (i=-3;i<=3;i++){ ctx.beginPath(); ctx.moveTo(base[0]+i*3*u,base[1]); ctx.lineTo(base[0]+i*9*u,base[1]+120*u); ctx.stroke(); }
    }
  },

  /* ---- Chinese ink wash: a cat beneath a plum branch ---- */
  bdInkCat:{
    bg:function(ctx,W,H,u){
      paper(ctx,W,H,u,"#f6f0e2","#ece3cf",5577);
      var rnd=mulberry(1357), i;
      /* misty washes */
      wcBlob(ctx,280*u,1080*u,360*u,120*u,"rgba(60,60,60,0.06)",11,0.4);
      wcBlob(ctx,760*u,1180*u,300*u,90*u,"rgba(60,60,60,0.05)",12,0.4);
      /* plum branch from the upper right */
      function brush(pts,w0,w1,alpha){
        for (var k=0;k<pts.length-1;k++){
          var t=k/(pts.length-1);
          ctx.strokeStyle="rgba(25,22,20,"+alpha+")"; ctx.lineWidth=(w0+(w1-w0)*t)*u; ctx.lineCap="round";
          ctx.beginPath(); ctx.moveTo(pts[k][0]*u,pts[k][1]*u); ctx.lineTo(pts[k+1][0]*u,pts[k+1][1]*u); ctx.stroke();
        }
      }
      brush([[1020,330],[900,400],[820,420],[700,500],[600,530],[520,610],[430,650]],34,8,0.85);
      brush([[820,420],[790,340],[740,300],[700,270]],18,5,0.8);
      brush([[700,500],[640,440],[560,430]],14,4,0.8);
      brush([[600,530],[600,600],[640,680]],10,3,0.75);
      brush([[900,400],[940,510],[920,590]],14,4,0.7);
      /* dry-brush texture on the trunk */
      ctx.strokeStyle="rgba(240,232,214,0.6)"; ctx.lineWidth=1.4*u;
      for (i=0;i<30;i++){ var bx=(700+rnd()*300)*u, by=(330+rnd()*200)*u; ctx.beginPath(); ctx.moveTo(bx,by); ctx.lineTo(bx-30*u,by+12*u); ctx.stroke(); }
      /* plum blossoms */
      var spots=[[700,270],[745,300],[640,440],[560,430],[600,600],[640,680],[520,620],[430,650],[940,510],[920,590],[790,340],[860,390],[470,640],[760,470],[980,350]];
      spots.forEach(function(p,k){
        var x=p[0]*u, y=p[1]*u, r=(k%3?20:26)*u;
        for (var q=0;q<5;q++){
          var a=q/5*6.28+k;
          ctx.fillStyle="rgba(200,30,45,"+(0.6+0.25*((q+k)%2))+")";
          circ(ctx,x+Math.cos(a)*r*0.62,y+Math.sin(a)*r*0.62,r*0.55);
        }
        ctx.fillStyle="rgba(255,230,200,0.9)"; circ(ctx,x,y,r*0.22);
        ctx.strokeStyle="rgba(40,20,20,0.8)"; ctx.lineWidth=1.3*u;
        for (q=0;q<6;q++){ var a3=q/6*6.28; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(a3)*r*0.5,y+Math.sin(a3)*r*0.5); ctx.stroke();
          ctx.fillStyle="rgba(40,20,20,0.9)"; circ(ctx,x+Math.cos(a3)*r*0.5,y+Math.sin(a3)*r*0.5,1.8*u); }
      });
      for (i=0;i<10;i++){ ctx.fillStyle="rgba(200,30,45,0.75)"; circ(ctx,(450+rnd()*520)*u,(300+rnd()*420)*u,(5+rnd()*4)*u); }
      /* rock */
      wcBlob(ctx,330*u,1180*u,250*u,95*u,"rgba(40,38,36,0.55)",21,0.3);
      wcBlob(ctx,300*u,1165*u,200*u,60*u,"rgba(40,38,36,0.25)",22,0.35);
      ctx.strokeStyle="rgba(20,18,16,0.8)"; ctx.lineWidth=5*u;
      ctx.beginPath(); ctx.moveTo(90*u,1220*u); ctx.quadraticCurveTo(200*u,1090*u,360*u,1100*u); ctx.quadraticCurveTo(520*u,1110*u,580*u,1215*u); ctx.stroke();
      /* the cat, sitting on the rock looking up at the blossoms */
      ctx.save(); ctx.translate(330*u,1150*u); ctx.scale(1.25,1.25); ctx.translate(-330*u,-1150*u);
      var cx=330*u, cy=960*u;
      /* tail */
      ctx.strokeStyle="rgba(18,16,15,0.92)"; ctx.lineWidth=30*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(cx+110*u,cy+150*u); ctx.bezierCurveTo(cx+250*u,cy+170*u,cx+270*u,cy+60*u,cx+200*u,cy+10*u); ctx.stroke();
      /* body: layered ink washes for a soft brush edge */
      wcBlob(ctx,cx,cy+60*u,150*u,140*u,"rgba(18,16,15,0.35)",31,0.12);
      wcBlob(ctx,cx,cy+60*u,138*u,128*u,"rgba(18,16,15,0.85)",32,0.08);
      /* white chest left as paper */
      wcBlob(ctx,cx+50*u,cy+70*u,48*u,72*u,"rgba(246,240,226,0.95)",33,0.15);
      /* head turned up and to the right */
      var hx=cx+60*u, hy=cy-110*u;
      wcBlob(ctx,hx,hy,92*u,82*u,"rgba(18,16,15,0.9)",34,0.06);
      ctx.fillStyle="rgba(18,16,15,0.92)";
      ctx.beginPath(); ctx.moveTo(hx-80*u,hy-30*u); ctx.lineTo(hx-62*u,hy-125*u); ctx.lineTo(hx-18*u,hy-70*u); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(hx+20*u,hy-72*u); ctx.lineTo(hx+78*u,hy-120*u); ctx.lineTo(hx+84*u,hy-20*u); ctx.closePath(); ctx.fill();
      /* muzzle + eyes */
      wcBlob(ctx,hx+22*u,hy+30*u,34*u,24*u,"rgba(246,240,226,0.95)",35,0.15);
      [[-18,-6],[48,-14]].forEach(function(e){
        bdEll(ctx,hx+e[0]*u,hy+e[1]*u,14*u,11*u,-0.3,"#d9b24a");
        bdEll(ctx,hx+e[0]*u+2*u,hy+e[1]*u,4*u,9*u,-0.3,"#111");
        ctx.fillStyle="#fff"; circ(ctx,hx+e[0]*u-3*u,hy+e[1]*u-4*u,2.4*u);
      });
      bdEll(ctx,hx+24*u,hy+18*u,6*u,4.5*u,0,"#c96a6a");
      ctx.strokeStyle="rgba(30,28,26,0.75)"; ctx.lineWidth=1.4*u;
      [[-1,-0.05],[-1,0.1],[1,-0.1],[1,0.06]].forEach(function(w){
        ctx.beginPath(); ctx.moveTo(hx+24*u+w[0]*20*u,hy+28*u); ctx.lineTo(hx+24*u+w[0]*90*u,hy+28*u+w[1]*120*u); ctx.stroke();
      });
      /* paws */
      bdEll(ctx,cx+30*u,cy+190*u,26*u,14*u,0,"rgba(18,16,15,0.9)");
      bdEll(ctx,cx+90*u,cy+192*u,26*u,14*u,0,"rgba(18,16,15,0.9)");
      ctx.restore();
      /* red seal */
      var sx=800*u, sy=1160*u, ss=96*u;
      ctx.fillStyle="#b3261e"; rr(ctx,sx,sy,ss,ss,8*u); ctx.fill();
      ctx.strokeStyle="#f6f0e2"; ctx.lineWidth=3*u; rr(ctx,sx+8*u,sy+8*u,ss-16*u,ss-16*u,4*u); ctx.stroke();
      ctx.fillStyle="#f6f0e2"; ctx.textAlign="center"; ctx.textBaseline="middle";
      ctx.font="900 "+(34*u)+"px 'Noto Serif TC',serif";
      ctx.fillText("生",sx+ss/2,sy+ss*0.32); ctx.fillText("辰",sx+ss/2,sy+ss*0.7);
    }
  },

  /* ---- watercolour floral wreath, title inside ---- */
  bdWreath:{
    bg:function(ctx,W,H,u){
      paper(ctx,W,H,u,"#fffefb","#f9f4ec",8642);
      var cx=W/2, cy=700*u, R=375*u, rnd=mulberry(97531), i;
      var greens=["rgba(70,120,110,0.65)","rgba(100,150,120,0.6)","rgba(60,100,120,0.6)","rgba(130,160,110,0.55)"];
      /* leaves all round, two layers */
      for (i=0;i<120;i++){
        var a=i/120*6.28+rnd()*0.05, rr2=R+(rnd()-0.5)*60*u;
        var x=cx+Math.cos(a)*rr2, y=cy+Math.sin(a)*rr2;
        wcLeaf(ctx,x,y,(65+rnd()*55)*u,(16+rnd()*10)*u,a+Math.PI/2+(i%2?0.9:-0.6)+Math.PI,greens[i%4],"rgba(240,250,240,0.4)",u);
      }
      /* blue hydrangea clusters + pink roses + small buds */
      var spots=[[-0.3,"b"],[0.1,"y"],[0.35,"p"],[0.9,"b"],[1.25,"y"],[1.6,"p"],[2.2,"b"],[2.5,"y"],[2.75,"p"],[3.3,"b"],[3.65,"y"],[3.9,"p"],[4.5,"b"],[4.8,"y"],[5.1,"p"],[5.7,"b"],[6.0,"p"]];
      spots.forEach(function(sp,k){
        var x=cx+Math.cos(sp[0])*R, y=cy+Math.sin(sp[0])*R;
        if (sp[1]==="b"){
          for (var q=0;q<14;q++){
            var ox=(rnd()-0.5)*100*u, oy=(rnd()-0.5)*100*u;
            wcBlob(ctx,x+ox,y+oy,(18+rnd()*9)*u,(18+rnd()*9)*u,["rgba(80,130,210,0.55)","rgba(120,160,230,0.5)","rgba(60,100,190,0.55)"][q%3],k*40+q,0.3);
            ctx.fillStyle="rgba(30,50,110,0.6)"; circ(ctx,x+ox,y+oy,2*u);
          }
        } else if (sp[1]==="p"){
          for (var l=0;l<4;l++) wcBlob(ctx,x,y,(62-l*13)*u,(56-l*12)*u,l%2?"rgba(240,140,160,0.6)":"rgba(220,90,120,0.55)",k*7+l,0.3);
          ctx.strokeStyle="rgba(150,40,70,0.5)"; ctx.lineWidth=2*u;
          ctx.beginPath(); ctx.arc(x,y,12*u,0.5,4.8); ctx.stroke();
        } else {
          for (var m=0;m<6;m++) wcBlob(ctx,x+Math.cos(m)*22*u,y+Math.sin(m)*22*u,13*u,9*u,"rgba(250,200,90,0.6)",k*5+m,0.3);
          ctx.fillStyle="rgba(200,120,40,0.8)"; circ(ctx,x,y,7*u);
        }
      });
      /* a little blue bird on the wreath */
      var bx=cx+R*0.62, by=cy-R*0.86;
      wcBlob(ctx,bx,by,42*u,28*u,"rgba(70,130,200,0.8)",777,0.15);
      wcBlob(ctx,bx+34*u,by-18*u,20*u,18*u,"rgba(70,130,200,0.85)",778,0.1);
      bdEll(ctx,bx+6*u,by+8*u,26*u,13*u,0.2,"rgba(250,240,230,0.85)");
      ctx.fillStyle="#e0a030"; ctx.beginPath(); ctx.moveTo(bx+52*u,by-20*u); ctx.lineTo(bx+66*u,by-16*u); ctx.lineTo(bx+52*u,by-12*u); ctx.fill();
      ctx.fillStyle="#1b1b1b"; circ(ctx,bx+40*u,by-22*u,3*u);
      ctx.fillStyle="rgba(50,90,160,0.85)"; ctx.beginPath(); ctx.moveTo(bx-38*u,by); ctx.lineTo(bx-74*u,by-12*u); ctx.lineTo(bx-66*u,by+10*u); ctx.fill();
      splatter(ctx,W,H,u,135,["rgba(80,130,210,1)","rgba(220,90,120,1)","rgba(100,150,120,1)"],50,200,1300);
      /* tiny sprigs at the bottom */

    }
  },

  /* ---- kawaii kitten in a party hat, cupcake candle flickering ---- */
  bdKitten:{ animated:true,
    bg:function(ctx,W,H,u){
      var g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#ffe7da"); g.addColorStop(1,"#ffd3c2");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      var rnd=mulberry(2020), i;
      for (i=0;i<70;i++){ ctx.fillStyle=["rgba(255,255,255,0.7)","rgba(255,170,190,0.5)","rgba(255,210,120,0.5)"][i%3]; circ(ctx,rnd()*W,rnd()*1150*u,(4+rnd()*7)*u); }
      bdBunting(ctx,-10*u,W+10*u,14*u,22*u,u,0,["#ff8fab","#ffd166","#8ecae6","#b5e48c","#cdb4db"],0.75);
      /* table cloth */
      ctx.fillStyle="#fff7f2"; ctx.fillRect(0,1210*u,W,H-1210*u);
      ctx.fillStyle="#ffb3c6";
      for (i=0;i<12;i++){ ctx.beginPath(); ctx.arc(i*90*u+45*u,1210*u,45*u,0,Math.PI); ctx.fill(); }
      var O="#f4a259", OD="#d97a2b", CR="#fff1e0", PK="#ffb3c1";
      var cx=420*u;
      /* tail */
      ctx.strokeStyle=O; ctx.lineWidth=46*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(cx+150*u,1150*u); ctx.bezierCurveTo(cx+300*u,1140*u,cx+310*u,980*u,cx+250*u,930*u); ctx.stroke();
      ctx.strokeStyle=OD; ctx.lineWidth=46*u;
      ctx.beginPath(); ctx.moveTo(cx+268*u,960*u); ctx.lineTo(cx+252*u,932*u); ctx.stroke();
      /* body */
      bdEll(ctx,cx,1060*u,200*u,175*u,0,O);
      bdEll(ctx,cx,1100*u,118*u,120*u,0,CR);
      /* paws */
      bdEll(ctx,cx-80*u,1205*u,52*u,34*u,0,CR); bdEll(ctx,cx+80*u,1205*u,52*u,34*u,0,CR);
      ctx.strokeStyle="rgba(200,120,90,0.5)"; ctx.lineWidth=2.4*u;
      [-1,1].forEach(function(s){ for (var t2=-1;t2<=1;t2++){ ctx.beginPath(); ctx.moveTo(cx+s*80*u+t2*14*u,1188*u); ctx.lineTo(cx+s*80*u+t2*14*u,1202*u); ctx.stroke(); } });
      /* ears */
      [[-1],[1]].forEach(function(e){
        var s=e[0];
        ctx.fillStyle=O; ctx.beginPath(); ctx.moveTo(cx+s*215*u,720*u); ctx.quadraticCurveTo(cx+s*215*u,560*u,cx+s*150*u,545*u); ctx.quadraticCurveTo(cx+s*95*u,600*u,cx+s*70*u,640*u); ctx.closePath(); ctx.fill();
        ctx.fillStyle=PK; ctx.beginPath(); ctx.moveTo(cx+s*190*u,690*u); ctx.quadraticCurveTo(cx+s*190*u,600*u,cx+s*152*u,590*u); ctx.quadraticCurveTo(cx+s*118*u,625*u,cx+s*102*u,650*u); ctx.closePath(); ctx.fill();
      });
      /* head */
      bdEll(ctx,cx,790*u,240*u,200*u,0,O);
      bdEll(ctx,cx,870*u,150*u,95*u,0,CR);
      /* forehead stripes */
      ctx.strokeStyle=OD; ctx.lineWidth=14*u; ctx.lineCap="round";
      [[-40,620,-30,690],[0,605,0,690],[40,620,30,690]].forEach(function(s){ ctx.beginPath(); ctx.moveTo(cx+s[0]*u,s[1]*u); ctx.lineTo(cx+s[2]*u,s[3]*u); ctx.stroke(); });
      [[-1],[1]].forEach(function(e){ var s=e[0]; ctx.beginPath(); ctx.moveTo(cx+s*235*u,760*u); ctx.lineTo(cx+s*190*u,770*u); ctx.moveTo(cx+s*235*u,810*u); ctx.lineTo(cx+s*195*u,812*u); ctx.stroke(); });
      /* eyes */
      [[-85],[85]].forEach(function(e){
        bdEll(ctx,cx+e[0]*u,790*u,32*u,38*u,0,"#2b1d16");
        ctx.fillStyle="#fff"; circ(ctx,cx+e[0]*u-10*u,776*u,11*u); circ(ctx,cx+e[0]*u+10*u,806*u,5*u);
      });
      bdEll(ctx,cx-150*u,860*u,38*u,22*u,0,"rgba(255,120,140,0.45)");
      bdEll(ctx,cx+150*u,860*u,38*u,22*u,0,"rgba(255,120,140,0.45)");
      /* nose + mouth */
      ctx.fillStyle="#ff7f96"; ctx.beginPath(); ctx.moveTo(cx-14*u,840*u); ctx.lineTo(cx+14*u,840*u); ctx.lineTo(cx,856*u); ctx.closePath(); ctx.fill();
      ctx.strokeStyle="#5a3a2e"; ctx.lineWidth=4*u;
      ctx.beginPath(); ctx.moveTo(cx,856*u); ctx.quadraticCurveTo(cx-6*u,880*u,cx-26*u,872*u); ctx.moveTo(cx,856*u); ctx.quadraticCurveTo(cx+6*u,880*u,cx+26*u,872*u); ctx.stroke();
      ctx.strokeStyle="rgba(90,58,46,0.55)"; ctx.lineWidth=2.4*u;
      [[-1,-8],[-1,6],[1,-8],[1,6]].forEach(function(w){ ctx.beginPath(); ctx.moveTo(cx+w[0]*70*u,850*u+w[1]*u); ctx.lineTo(cx+w[0]*170*u,840*u+w[1]*2.4*u); ctx.stroke(); });
      /* party hat */
      ctx.save(); ctx.translate(cx+70*u,600*u); ctx.rotate(0.28);
      ctx.fillStyle="#7bdff2"; ctx.beginPath(); ctx.moveTo(-70*u,40*u); ctx.lineTo(70*u,40*u); ctx.lineTo(0,-170*u); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.clip();
      ctx.fillStyle="#ff8fab"; for (var s3=-200;s3<80;s3+=50){ ctx.beginPath(); ctx.moveTo(-90*u,s3*u); ctx.lineTo(90*u,(s3-40)*u); ctx.lineTo(90*u,(s3-18)*u); ctx.lineTo(-90*u,(s3+22)*u); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle="#fff1a8"; rr(ctx,-76*u,32*u,152*u,18*u,9*u); ctx.fill();
      ctx.fillStyle="#ffd166"; circ(ctx,0,-176*u,22*u);
      ctx.restore();
      /* cupcake + candle */
      bdCupcake(ctx,800*u,1250*u,1.25,u,"#fff4f8","#ff8fab");
      ctx.fillStyle="#8ecae6"; ctx.fillRect(792*u,1012*u,16*u,72*u);
      ctx.strokeStyle="#fff"; ctx.lineWidth=4*u;
      for (var s4=0;s4<72;s4+=18){ ctx.beginPath(); ctx.moveTo(792*u,(1084-s4)*u); ctx.lineTo(808*u,(1076-s4)*u); ctx.stroke(); }
      ctx.strokeStyle="#333"; ctx.lineWidth=2.4*u; ctx.beginPath(); ctx.moveTo(800*u,1012*u); ctx.lineTo(800*u,1002*u); ctx.stroke();
    },
    fx:function(ctx,W,H,u,tm){
      bdFlame(ctx,800*u,1000*u,u,tm,5,0.9);
      bdCoverConfetti(ctx,W,H,u,tm,26,["#ff8fab","#ffd166","#8ecae6","#b5e48c","#cdb4db"],0.85);
    }
  },

  /* ---- shiba with balloons tied to the collar ---- */
  bdShiba:{ animated:true,
    bg:function(ctx,W,H,u){
      var g=ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#bfe9f5"); g.addColorStop(0.7,"#e8f7fb"); g.addColorStop(1,"#fff4e6");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      cloud(ctx,160*u,420*u,1.0*u,u); cloud(ctx,860*u,330*u,0.85*u,u); cloud(ctx,820*u,760*u,0.7*u,u);
      ctx.fillStyle="#bde0a8"; ctx.beginPath(); ctx.ellipse(W/2,H+120*u,W*0.9,300*u,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#a9d494"; ctx.beginPath(); ctx.ellipse(W*0.15,H+80*u,W*0.5,220*u,0,0,Math.PI*2); ctx.fill();
      var rnd=mulberry(31), i;
      for (i=0;i<18;i++){ var fx=rnd()*W, fy=(1220+rnd()*160)*u; ctx.fillStyle=["#fff","#ffd166","#ff8fab"][i%3]; for (var p=0;p<5;p++) circ(ctx,fx+Math.cos(p*1.26)*7*u,fy+Math.sin(p*1.26)*7*u,5*u); ctx.fillStyle="#f4a259"; circ(ctx,fx,fy,3.4*u); }
      var O="#e89a4f", OD="#c9773a", CR="#fff5e8", cx=W/2;
      /* curled tail */
      ctx.strokeStyle=O; ctx.lineWidth=50*u; ctx.lineCap="round";
      ctx.beginPath(); ctx.moveTo(cx+170*u,1130*u); ctx.bezierCurveTo(cx+290*u,1110*u,cx+290*u,990*u,cx+210*u,990*u); ctx.stroke();
      ctx.strokeStyle=CR; ctx.lineWidth=18*u;
      ctx.beginPath(); ctx.moveTo(cx+262*u,1060*u); ctx.bezierCurveTo(cx+275*u,1020*u,cx+250*u,1000*u,cx+222*u,1000*u); ctx.stroke();
      /* body */
      bdEll(ctx,cx,1140*u,210*u,170*u,0,O);
      bdEll(ctx,cx,1130*u,110*u,130*u,0,CR);
      bdEll(ctx,cx-85*u,1275*u,55*u,32*u,0,CR); bdEll(ctx,cx+85*u,1275*u,55*u,32*u,0,CR);
      /* ears */
      [-1,1].forEach(function(s){
        ctx.fillStyle=O; ctx.beginPath(); ctx.moveTo(cx+s*200*u,760*u); ctx.lineTo(cx+s*175*u,560*u); ctx.lineTo(cx+s*70*u,660*u); ctx.closePath(); ctx.fill();
        ctx.fillStyle=OD; ctx.beginPath(); ctx.moveTo(cx+s*180*u,730*u); ctx.lineTo(cx+s*168*u,610*u); ctx.lineTo(cx+s*100*u,670*u); ctx.closePath(); ctx.fill();
      });
      /* head */
      bdEll(ctx,cx,840*u,230*u,190*u,0,O);
      bdEll(ctx,cx-95*u,905*u,110*u,80*u,0.2,CR); bdEll(ctx,cx+95*u,905*u,110*u,80*u,-0.2,CR);
      bdEll(ctx,cx,930*u,110*u,70*u,0,CR);
      bdEll(ctx,cx-75*u,760*u,22*u,14*u,0,CR); bdEll(ctx,cx+75*u,760*u,22*u,14*u,0,CR);
      /* happy closed eyes */
      ctx.strokeStyle="#2b1d16"; ctx.lineWidth=10*u; ctx.lineCap="round";
      [-80,80].forEach(function(ex){ ctx.beginPath(); ctx.arc(cx+ex*u,820*u,26*u,Math.PI*1.15,Math.PI*1.85); ctx.stroke(); });
      bdEll(ctx,cx,880*u,26*u,18*u,0,"#2b1d16");
      ctx.fillStyle="rgba(255,255,255,0.6)"; circ(ctx,cx-8*u,874*u,5*u);
      ctx.strokeStyle="#2b1d16"; ctx.lineWidth=5*u;
      ctx.beginPath(); ctx.moveTo(cx,898*u); ctx.lineTo(cx,915*u); ctx.quadraticCurveTo(cx-20*u,940*u,cx-46*u,922*u);
      ctx.moveTo(cx,915*u); ctx.quadraticCurveTo(cx+20*u,940*u,cx+46*u,922*u); ctx.stroke();
      ctx.fillStyle="#ff7f96"; ctx.beginPath(); ctx.ellipse(cx,940*u,20*u,24*u,0,0,Math.PI); ctx.fill();
      bdEll(ctx,cx-150*u,890*u,34*u,20*u,0,"rgba(255,120,140,0.4)"); bdEll(ctx,cx+150*u,890*u,34*u,20*u,0,"rgba(255,120,140,0.4)");
      /* collar */
      ctx.fillStyle="#e63946"; rr(ctx,cx-150*u,1000*u,300*u,30*u,15*u); ctx.fill();
      var gg=ctx.createRadialGradient(cx-6*u,1050*u,2*u,cx,1056*u,24*u); gg.addColorStop(0,"#fff3b0"); gg.addColorStop(1,"#d9a22b");
      ctx.fillStyle=gg; circ(ctx,cx,1056*u,24*u);
      /* party hat */
      ctx.save(); ctx.translate(cx-60*u,650*u); ctx.rotate(-0.25);
      ctx.fillStyle="#ffd166"; ctx.beginPath(); ctx.moveTo(-64*u,30*u); ctx.lineTo(64*u,30*u); ctx.lineTo(0,-160*u); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#e63946"; [[-30,-20],[18,-60],[-6,-110],[30,4]].forEach(function(d){ circ(ctx,d[0]*u,d[1]*u,10*u); });
      ctx.fillStyle="#8ecae6"; circ(ctx,0,-166*u,20*u);
      ctx.restore();
    },
    fx:function(ctx,W,H,u,tm){
      var knot=[W/2+120*u,1012*u];
      var bs=[[700,330,78,0],[830,470,70,2],[620,500,64,1]];
      bs.forEach(function(b,i){
        var bx=(b[0]+Math.sin(tm*1.1+i*2)*16)*u, by=(b[1]+Math.sin(tm*1.5+i)*12)*u;
        ctx.strokeStyle="rgba(120,110,120,0.75)"; ctx.lineWidth=2*u;
        ctx.beginPath(); ctx.moveTo(knot[0],knot[1]);
        ctx.quadraticCurveTo((knot[0]+bx)/2+Math.sin(tm*1.3+i)*30*u,(knot[1]+by)/2+80*u,bx,by+b[2]*u*1.2+10*u); ctx.stroke();
        ctx.save(); ctx.translate(bx,by); ctx.rotate(Math.sin(tm*1.1+i*2)*0.06);
        bdBalloon(ctx,0,0,b[2]*u,BD_BALLOON[b[3]],u,null); ctx.restore();
      });
      bdCoverConfetti(ctx,W,H,u,tm,22,BD_PARTY,0.8);
    }
  }
};
/* ---- v1.7 illustrated covers: painted artwork + live overlay ----
   The art is loaded lazily the first time a cover needs it, so the
   Christmas pages never download it. Coordinates are in the 1000x1400
   cover space (u = W/1000). */
function bdDrawArt(ctx,W,H,sc){
  if (!sc.img){
    sc.img=new Image();
    sc.img.onload=function(){ try{ buildShowcase(); buildTplGrid(); redraw(); }catch(e){} };
    sc.img.src=ASSET_BASE+"img/"+sc.file+".webp";
  }
  ctx.fillStyle=sc.bgColor; ctx.fillRect(0,0,W,H);
  var img=sc.img;
  if (img.complete && img.naturalWidth){
    var k=Math.max(W/img.naturalWidth,H/img.naturalHeight), dw=img.naturalWidth*k, dh=img.naturalHeight*k;
    ctx.drawImage(img,(W-dw)/2,(H-dh)/2,dw,dh);
  }
}
/* twinkling glints scattered in a box */
function bdGlints(ctx,u,tm,seed,n,x0,y0,x1,y1,col,size){
  var r=mulberry(seed), i;
  for (i=0;i<n;i++){
    var x=(x0+(x1-x0)*r())*u, y=(y0+(y1-y0)*r())*u, ph=r()*6.28, sp=1.2+r()*2.2;
    var a=Math.max(0,Math.sin(tm*sp+ph)); a=a*a*a;
    if (a<0.03) continue;
    sparkle(ctx,x,y,(size||18)*u*(0.6+0.6*a),col,a*0.95);
  }
}
BDAY_SCENES.bdPaperCake={ animated:true, file:"bdPaperCake", bgColor:"#1d3a73",
  fx:function(ctx,W,H,u,tm){
    var xs=[347,420,496,569,646], i;
    for (i=0;i<xs.length;i++) bdFlame(ctx,xs[i]*u,388*u,u,tm,i*1.9+0.3,0.78);
    bdGlints(ctx,u,tm,311,14,40,40,960,330,"rgba(255,236,170,1)",20);
  } };
BDAY_SCENES.bdCupcake={ animated:true, file:"bdCupcake", bgColor:"#fbf3ec",
  fx:function(ctx,W,H,u,tm){
    bdFlame(ctx,504*u,614*u,u,tm,1.1,1.05);
    bdGlints(ctx,u,tm,517,18,60,360,940,1360,"rgba(214,170,80,1)",16);
  } };
BDAY_SCENES.bdPuppy={ animated:true, file:"bdPuppy", bgColor:"#f7f0e4",
  fx:function(ctx,W,H,u,tm){
    bdCoverConfetti(ctx,W,H,u,tm,34,["#f2b5c4","#f6d78b","#a8d5c2","#c9b8e8","#f7c59f"],0.8);
  } };
function bdHeart(ctx,x,y,r,c0,c1,a){
  ctx.save(); ctx.globalAlpha=a; ctx.translate(x,y);
  var g=ctx.createLinearGradient(-r,-r,r,r); g.addColorStop(0,c0); g.addColorStop(1,c1); ctx.fillStyle=g;
  ctx.beginPath(); ctx.moveTo(0,r*0.95);
  ctx.bezierCurveTo(-r*1.4,0,-r*0.9,-r*1.1,0,-r*0.45);
  ctx.bezierCurveTo(r*0.9,-r*1.1,r*1.4,0,0,r*0.95); ctx.fill();
  ctx.fillStyle="rgba(255,255,255,0.45)"; ctx.beginPath(); ctx.ellipse(-r*0.42,-r*0.42,r*0.22,r*0.13,-0.7,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
/* sleepy cats in a sunbeam: dust motes drifting in the light, slow glow */
BDAY_SCENES.bdSunCats={ animated:true, file:"bdSunCats", bgColor:"#f4e6cf",
  fx:function(ctx,W,H,u,tm){
    var pulse=0.5+0.5*Math.sin(tm*0.9);
    ctx.save(); ctx.globalCompositeOperation="lighter";
    glow(ctx,170*u,80*u,520*u,"rgba(255,226,160,1)",0.10+0.10*pulse);
    var r=mulberry(2024), i;
    for (i=0;i<46;i++){
      var bx=r(), by=r(), sp=0.008+r()*0.014, ph=r()*6.28, sz=(2+r()*4.5)*u;
      var y=((by - tm*sp)%1+1)%1, x=bx+Math.sin(tm*0.5+ph)*0.02;
      var X=(40+x*720)*u+y*160*u, Y=(60+y*900)*u;
      var a=(0.35+0.45*Math.max(0,Math.sin(tm*1.3+ph)))*(1-y*0.6);
      glow(ctx,X,Y,sz*3.2,"rgba(255,236,180,1)",a*0.45);
      ctx.globalAlpha=a; ctx.fillStyle="#fff6dc"; circ(ctx,X,Y,sz*0.5); ctx.globalAlpha=1;
    }
    ctx.restore();
  } };
/* rose-gold bouquet: gold hearts float up, bokeh breathes */
BDAY_SCENES.bdRoses={ animated:true, file:"bdRoses", bgColor:"#3a0d16",
  fx:function(ctx,W,H,u,tm){
    var r=mulberry(1402), i;
    ctx.save(); ctx.globalCompositeOperation="lighter";
    for (i=0;i<10;i++){
      var x=r()*W, y=r()*H, R=(30+r()*45)*u, ph=r()*6.28;
      glow(ctx,x,y,R,"rgba(255,170,130,1)",0.06+0.08*Math.max(0,Math.sin(tm*0.8+ph)));
    }
    ctx.restore();
    for (i=0;i<9;i++){
      var x0=0.06+r()*0.88, sp=0.035+r()*0.03, ph=r()*6.28, sz=(16+r()*14)*u;
      var p=((tm*sp+r())%1), y=H*(1.05-p*1.15), x=(x0+Math.sin(tm*0.9+ph)*0.025)*W;
      var a=p<0.12?p/0.12:(p>0.8?(1-p)/0.2:1);
      if (x0>0.25&&x0<0.75&&y>H*0.38) a*=0.35;
      bdHeart(ctx,x,y,sz,"#f6d7a6","#b8784a",0.85*a);
    }
    bdGlints(ctx,u,tm,733,16,40,500,960,1250,"rgba(255,240,215,1)",14);
  } };
BDAY_SCENES.bdFireworksArt={ animated:true, file:"bdFireworks", bgColor:"#070818",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,1060*u); ctx.clip();
    ctx.globalAlpha=0.9; BDAY_SCENES.bdFireworks.fx(ctx,W,H,u,tm+0.8);
    ctx.restore();
    bdGlints(ctx,u,tm,901,22,30,60,970,1250,"rgba(255,240,200,1)",14);
  } };


/* ================= thank-you edition (v1.8) ================= */
var TY_PETALS=[["#fbd0d4","#e58f9f"],["#fde3c8","#efa98a"],["#fff4e4","#ecd2ae"],["#f8bcc6","#d76f86"]];
/* anniversary uses deeper rose-red petals everywhere petals fall */
var ANN_PETALS=[["#f26a84","#a3173a"],["#f8b3c0","#d2486a"],["#e23a5a","#8e1028"],["#ffd3dc","#e2788f"]];
var PETAL_PAL=OCC_ID==="anniversary"?ANN_PETALS:TY_PETALS;
function tyPetal(ctx,x,y,r,rot,flip,col,a){
  ctx.save(); ctx.translate(x,y); ctx.rotate(rot); ctx.scale(1,flip); ctx.globalAlpha*=a;
  var g=ctx.createLinearGradient(-r,0,r,0); g.addColorStop(0,col[1]); g.addColorStop(1,col[0]); ctx.fillStyle=g;
  ctx.beginPath(); ctx.moveTo(-r,0);
  ctx.bezierCurveTo(-r*0.55,-r*0.72,r*0.65,-r*0.8,r*0.95,-r*0.16);
  ctx.quadraticCurveTo(r*0.76,0,r*0.95,r*0.16);
  ctx.bezierCurveTo(r*0.65,r*0.8,-r*0.55,r*0.72,-r,0); ctx.fill();
  ctx.restore();
}
/* petals drifting down; hush(x,y) fades them where text or faces sit */
function tyPetalFall(ctx,W,H,u,tm,seed,n,alpha,hush){
  var r=mulberry(seed), i;
  for (i=0;i<n;i++){
    var x0=r(), y0=r(), sp=0.028+r()*0.034, ph=r()*6.28, sw=0.5+r()*0.8, sz=(11+r()*11)*u, spin=0.5+r()*0.9;
    var y=(((y0+tm*sp)%1.1)-0.05), x=x0+Math.sin(tm*sw+ph)*0.035;
    tyPetal(ctx,x*W,y*H,sz,ph+tm*spin,0.45+0.5*Math.abs(Math.cos(tm*spin*1.4+ph)),PETAL_PAL[i%4],alpha*(hush?hush(x,y):1));
  }
}
function tyHeartRise(ctx,W,H,u,tm,seed,n,x0,x1,yTop,yBottom,c0,c1,alpha){
  var r=mulberry(seed), i;
  for (i=0;i<n;i++){
    var bx=x0+(x1-x0)*r(), sp=0.05+r()*0.05, off=r(), ph=r()*6.28, sz=(12+r()*13)*u;
    var p=(tm*sp+off)%1, a=p<0.15?p/0.15:(p>0.7?(1-p)/0.3:1);
    bdHeart(ctx,(bx+Math.sin(tm*0.9+ph)*0.022)*W,(yBottom+(yTop-yBottom)*p)*H,sz*(0.7+0.3*p),c0,c1,alpha*a);
  }
}
function tySteam(ctx,x,y,u,tm,ph){
  var k, n=40, w, g=ctx.createLinearGradient(0,y,0,y-250*u), a=0.75+0.25*Math.sin(tm*1.1+ph);
  g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(0.35,"rgba(255,255,255,"+(0.26*a).toFixed(3)+")"); g.addColorStop(1,"rgba(255,255,255,0)");
  ctx.save(); ctx.lineCap="butt"; ctx.lineJoin="round"; ctx.strokeStyle=g;
  for (w=0;w<4;w++){
    ctx.lineWidth=(30-w*7)*u; ctx.beginPath();
    for (k=0;k<=n;k++){ var q=k/n; ctx.lineTo(x+Math.sin(q*5.2-tm*1.5+ph)*(6+30*q)*u,y-q*250*u); }
    ctx.stroke();
  }
  ctx.restore();
}
BDAY_SCENES.tyBouquet={ animated:true, file:"tyBouquet", bgColor:"#1f4f45",
  fx:function(ctx,W,H,u,tm){
    tyPetalFall(ctx,W,H,u,tm,810,20,0.95,function(x,y){ return (y<0.19&&x>0.12&&x<0.88)?0.25:1; });
    bdGlints(ctx,u,tm,811,18,50,230,950,1330,"rgba(255,226,150,1)",17);
  } };
BDAY_SCENES.tyWreath={ animated:true, file:"tyWreath", bgColor:"#f8f0e2",
  fx:function(ctx,W,H,u,tm){
    tyPetalFall(ctx,W,H,u,tm,820,13,0.8,function(x,y){ return (y>0.4&&y<0.62&&x>0.2&&x<0.8)?0.15:1; });
    bdGlints(ctx,u,tm,821,20,90,250,910,1250,"rgba(207,159,69,1)",17);
  } };
BDAY_SCENES.tyEnvelope={ animated:true, file:"tyEnvelope", bgColor:"#e39a85",
  fx:function(ctx,W,H,u,tm){
    tyHeartRise(ctx,W,H,u,tm,830,12,0.14,0.86,0.17,0.60,"#fff3e2","#f4b7a6",0.92);
    bdGlints(ctx,u,tm,831,14,100,300,900,800,"rgba(255,244,214,1)",16);
  } };
BDAY_SCENES.tyTea={ animated:true, file:"tyTea", bgColor:"#f0cb95",
  fx:function(ctx,W,H,u,tm){
    tySteam(ctx,370*u,1056*u,u,tm,0); tySteam(ctx,425*u,1060*u,u,tm,2.1);
    bdGlints(ctx,u,tm,841,12,230,340,770,800,"rgba(255,250,225,1)",15);
  } };
BDAY_SCENES.tyTeacher={ animated:true, file:"tyTeacher", bgColor:"#f3d2a2",
  fx:function(ctx,W,H,u,tm){
    bdGlints(ctx,u,tm,851,20,110,120,890,560,"rgba(255,240,180,1)",17);
    /* chalk dust drifting off the board */
    var r=mulberry(852), i;
    for (i=0;i<26;i++){
      var x=r(), y=r(), ph=r()*6.28, sp=0.012+r()*0.02;
      ctx.globalAlpha=0.16+0.2*Math.max(0,Math.sin(tm+ph)); ctx.fillStyle="#ffffff";
      circ(ctx,(110+x*780+Math.sin(tm*0.6+ph)*14)*u,(120+((y+tm*sp)%1)*680)*u,(1.6+r()*2.4)*u);
    }
    ctx.globalAlpha=1;
  } };
BDAY_SCENES.tyBear={ animated:true, file:"tyBear", bgColor:"#b5dcdb",
  fx:function(ctx,W,H,u,tm){
    tyHeartRise(ctx,W,H,u,tm,860,5,0.06,0.25,0.20,0.78,"#ffc3c9","#e0606f",0.95);
    tyHeartRise(ctx,W,H,u,tm,862,5,0.75,0.94,0.20,0.78,"#ffc3c9","#e0606f",0.95);
    bdGlints(ctx,u,tm,861,12,60,220,940,620,"rgba(255,255,255,1)",15);
  } };
BDAY_SCENES.tyCitrus={ animated:true, file:"tyCitrus", bgColor:"#1a3358",
  fx:function(ctx,W,H,u,tm){
    bdGlints(ctx,u,tm,890,26,40,40,960,1360,"rgba(255,226,120,1)",17);
  } };
BDAY_SCENES.tyTropical={ animated:true, file:"tyTropical", bgColor:"#fbefdc",
  fx:function(ctx,W,H,u,tm){
    tyPetalFall(ctx,W,H,u,tm,891,14,0.9,function(x,y){ return (x>0.27&&x<0.73&&y>0.37&&y<0.71)?0.1:1; });
  } };
BDAY_SCENES.tyDog={ animated:true, file:"tyDog", bgColor:"#d9eef0",
  fx:function(ctx,W,H,u,tm){
    tyHeartRise(ctx,W,H,u,tm,892,7,0.86,0.98,0.40,0.66,"#ffc3c9","#e0606f",0.95);
    bdGlints(ctx,u,tm,893,10,80,60,940,320,"rgba(255,255,255,1)",15);
  } };
function drawTyDecorations(ctx,W,H,u){
  if (state.deco.petals) tyPetalFall(ctx,W,H,u,3.1,870,34,0.95,function(x,y){ return (y<0.19&&x>0.14&&x<0.86)?0.3:1; });
  if (state.deco.hearts){
    var r=mulberry(871), i;
    for (i=0;i<22;i++){
      var left=i%2===0, x=(left?0.03+r()*0.13:0.84+r()*0.13)*W, y=(0.03+0.94*((i+r()*0.8)/22))*H;
      bdHeart(ctx,x,y,(11+r()*13)*u,"#ffc3c9","#d9566f",0.9);
    }
  }
}
/* inner page: a paper-cut posy on the photo ring, small blossoms opposite */
var TY_POSY=null;
function tyPosy(){
  if (!TY_POSY){
    TY_POSY=new Image();
    TY_POSY.onload=function(){ try{ redraw(); }catch(e){} };
    TY_POSY.src=ASSET_BASE+"img/tyPosy.webp";
  }
  return TY_POSY.complete&&TY_POSY.naturalWidth?TY_POSY:null;
}
function drawTyInnerDecor(ctx,W,H,u,s){
  var im=tyPosy(); if (!im) return;
  var k=im.naturalHeight/im.naturalWidth;
  function put(cx,cy,w,rot){ ctx.save(); ctx.translate(cx,cy); ctx.rotate(rot); ctx.drawImage(im,-w/2,-w*k/2,w,w*k); ctx.restore(); }
  put(s.x+s.w-72*u,s.y+s.h-96*u,290*u,0.35);
  put(s.x+96*u,s.y+84*u,190*u,-2.5);
}
function drawFxPetals(ctx,W,H,u,t){
  tyPetalFall(ctx,W,H,u,t,20261217,34,0.9,function(x,y){ return (x>0.15&&x<0.85&&y>0.06&&y<0.94)?(y>0.6?0.3:0.5):1; });
}
function drawFxHearts(ctx,W,H,u,t){
  tyHeartRise(ctx,W,H,u,t,881,8,0.06,0.15,0.03,0.98,"#ffc3c9","#d9566f",0.9);
  tyHeartRise(ctx,W,H,u,t,882,8,0.85,0.94,0.03,0.98,"#ffc3c9","#d9566f",0.9);
}


/* ================= anniversary edition (v1.12) ================= */
/* Covers are painted back layers (img/ann*.webp) plus live effects drawn here:
   falling rose petals, a shine across the gold rings and gold-foil frame,
   candle flames and champagne bubbles, shooting stars, the bobbing heart
   balloon (its own layer), rain on the umbrella street, falling heart leaves. */
function annRot(cx,cy,ang,x,y){ var c=Math.cos(ang), s=Math.sin(ang); return [cx+x*c-y*s, cy+x*s+y*c]; }
BDAY_SCENES.annRoseHeart={ animated:true, file:"annRoseHeart", bgColor:"#f6dcd6",
  fx:function(ctx,W,H,u,tm){
    tyPetalFall(ctx,W,H,u,tm,1201,18,0.9,function(x,y){ return (x>0.24&&x<0.76&&y>0.36&&y<0.66)?0.12:1; });
    bdGlints(ctx,u,tm,1202,16,120,260,880,1100,"rgba(255,246,230,1)",15);
  } };
BDAY_SCENES.annRings={ animated:true, file:"annRings", bgColor:"#3e1330",
  fx:function(ctx,W,H,u,tm){
    nyLayer(ctx,W,H,"annRingsGold");
    cnyShine(ctx,W,H,u,"annRingsGold",(tm%3.6)/1.5);
    var tw=Math.max(0,Math.sin(tm*2.3)); sparkle(ctx,312*u,660*u,(26+30*tw*tw)*u,"rgba(255,255,255,1)",0.4+0.6*tw*tw);
    bdGlints(ctx,u,tm,1211,18,180,560,820,1000,"rgba(255,236,190,1)",16);
    bdGlints(ctx,u,tm,1212,14,40,60,960,520,"rgba(255,210,225,1)",12);
  } };
BDAY_SCENES.annToast={ animated:true, file:"annToast", bgColor:"#2d1716",
  fx:function(ctx,W,H,u,tm){
    [[170,785],[255,880],[830,765],[745,890]].forEach(function(p,k){ bdFlame(ctx,p[0]*u,p[1]*u,u,tm,k*1.7+0.4,0.9); });
    /* bubbles inside the two tilted flutes */
    [[345,0.19,1221],[655,-0.19,1222]].forEach(function(g){
      var r=mulberry(g[2]), i;
      for (i=0;i<14;i++){
        var lx=(r()-0.5)*48, sp=0.25+r()*0.35, off=r(), p=(tm*sp+off)%1;
        var ly=-285-p*205, q=annRot(g[0]*u,1110*u,g[1],lx*u,ly*u);
        ctx.globalAlpha=0.75*(p<0.1?p/0.1:1)*(p>0.9?(1-p)/0.1:1); ctx.fillStyle="#fff8e0";
        circ(ctx,q[0],q[1],(1.6+r()*2.2)*u);
      }
    });
    ctx.globalAlpha=1;
    var c=Math.max(0,Math.sin(tm*1.9)); sparkle(ctx,500*u,560*u,(22+30*c*c)*u,"rgba(255,248,220,1)",0.35+0.65*c*c);
    bdGlints(ctx,u,tm,1223,12,40,120,960,340,"rgba(255,232,170,1)",13);
  } };
BDAY_SCENES.annMoon={ animated:true, file:"annMoon", bgColor:"#1c2160",
  fx:function(ctx,W,H,u,tm){
    bdGlints(ctx,u,tm,1231,34,20,20,980,980,"rgba(255,250,235,1)",11);
    /* a shooting star every 4.5 s */
    var p=(tm%4.5)/1.1;
    if (p<1){
      var x0=170*u, y0=170*u, x1=470*u, y1=330*u, x=x0+(x1-x0)*p, y=y0+(y1-y0)*p, a=Math.sin(p*Math.PI);
      var g=ctx.createLinearGradient(x-150*u,y-80*u,x,y); g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(1,"rgba(255,250,230,"+(0.9*a).toFixed(3)+")");
      ctx.strokeStyle=g; ctx.lineWidth=3*u; ctx.lineCap="round"; ctx.beginPath(); ctx.moveTo(x-150*u,y-80*u); ctx.lineTo(x,y); ctx.stroke();
      sparkle(ctx,x,y,12*u,"rgba(255,255,255,1)",a);
    }
    /* fireflies drifting over the hill */
    var r=mulberry(1232), i;
    for (i=0;i<16;i++){
      var fx=(40+r()*920+Math.sin(tm*0.5+i)*22)*u, fy=(1070+r()*280+Math.cos(tm*0.4+i*1.3)*14)*u, fa=0.3+0.7*Math.max(0,Math.sin(tm*1.6+i*2.1));
      glow(ctx,fx,fy,16*u,"rgba(255,242,168,1)",0.55*fa); ctx.globalAlpha=fa; ctx.fillStyle="#fff6c4"; circ(ctx,fx,fy,2.4*u);
    }
    ctx.globalAlpha=1;
  } };
BDAY_SCENES.annBalloon={ animated:true, file:"annBalloon", bgColor:"#fbe0c2",
  fx:function(ctx,W,H,u,tm){
    var im=nyImg("annBalloonShip");
    if (im){
      ctx.save(); ctx.translate(500*u,700*u+Math.sin(tm*1.1)*16*u); ctx.rotate(Math.sin(tm*0.8)*0.03); ctx.translate(-500*u,-700*u);
      ctx.drawImage(im,0,0,W,H); ctx.restore();
    }
    tyHeartRise(ctx,W,H,u,tm,1241,6,0.42,0.58,0.30,0.50,"#ffc3c9","#e0606f",0.85);
    bdGlints(ctx,u,tm,1242,12,60,200,940,1000,"rgba(255,255,255,1)",14);
  } };
BDAY_SCENES.annUmbrella={ animated:true, file:"annUmbrella", bgColor:"#4a5d80",
  fx:function(ctx,W,H,u,tm){
    var r=mulberry(1251), i;
    ctx.save(); ctx.lineCap="round";
    for (i=0;i<150;i++){
      var x0=r()*1.1-0.05, sp=1.1+r()*0.6, off=r(), len=(26+r()*30)*u, y=((off+tm*sp)%1.05-0.05)*H, x=(x0-0.08*((off+tm*sp)%1.05))*W;
      /* drops stop on the umbrella canopy */
      if (x>250*u&&x<740*u&&y>560*u&&y<1150*u) continue;
      ctx.strokeStyle="rgba(220,230,255,"+(0.22+r()*0.3).toFixed(3)+")"; ctx.lineWidth=(1.2+r()*1.3)*u;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-len*0.18,y+len); ctx.stroke();
    }
    /* ripples on the wet street */
    for (i=0;i<14;i++){
      var rx=(40+r()*920)*u, ry=(1010+r()*370)*u, rp=(tm*0.9+r())%1;
      ctx.strokeStyle="rgba(220,230,255,"+(0.4*(1-rp)).toFixed(3)+")"; ctx.lineWidth=1.6*u;
      ctx.beginPath(); ctx.ellipse(rx,ry,(4+30*rp)*u,(1.5+8*rp)*u,0,0,Math.PI*2); ctx.stroke();
    }
    /* drips off the umbrella rim */
    for (i=0;i<6;i++){
      var dx=(270+i*85)*u, dp=(tm*0.7+i*0.37)%1, dy=(610+Math.abs(i-2.5)*8)*u+dp*dp*540*u;
      ctx.fillStyle="rgba(225,235,255,"+(0.7*(1-dp)).toFixed(3)+")"; circ(ctx,dx,dy,2.6*u);
    }
    ctx.restore();
    glow(ctx,150*u,676*u,(120+8*Math.sin(tm*3))*u,"rgba(255,217,138,1)",0.18);
    glow(ctx,860*u,696*u,(120+8*Math.sin(tm*3+1))*u,"rgba(255,217,138,1)",0.18);
  } };
BDAY_SCENES.annLovebirds={ animated:true, file:"annLovebirds", bgColor:"#f2b7be",
  fx:function(ctx,W,H,u,tm){
    tyHeartRise(ctx,W,H,u,tm,1261,7,0.44,0.56,0.30,0.56,"#ffd0da","#e0506e",0.9);
    bdGlints(ctx,u,tm,1262,14,60,330,940,1200,"rgba(255,255,255,1)",14);
  } };
BDAY_SCENES.annGoldLeaf={ animated:true, file:"annGoldLeaf", bgColor:"#f6efe4",
  fx:function(ctx,W,H,u,tm){
    cnyShine(ctx,W,H,u,"annGoldLeafLines",(tm%4.2)/1.8);
    bdGlints(ctx,u,tm,1271,16,60,60,940,1340,"rgba(222,178,86,1)",14);
  } };
BDAY_SCENES.annTree={ animated:true, file:"annTree", bgColor:"#f6efe2",
  fx:function(ctx,W,H,u,tm){
    var r=mulberry(1281), i, cols=[["#f7a8b8","#e2546f"],["#ffc7d1","#ef7d95"],["#ef7d95","#d23a5a"]];
    for (i=0;i<16;i++){
      var x0=0.2+r()*0.6, y0=0.25+r()*0.35, sp=0.06+r()*0.05, off=r(), ph=r()*6.28, p=(tm*sp+off)%1;
      var x=(x0+Math.sin(tm*1.1+ph)*0.03+p*0.08)*W, y=(y0+p*(0.88-y0))*H, a=p<0.1?p/0.1:(p>0.85?(1-p)/0.15:1);
      ctx.save(); ctx.translate(x,y); ctx.rotate(Math.sin(tm*1.7+ph)*0.8);
      bdHeart(ctx,0,0,(9+r()*7)*u,cols[i%3][0],cols[i%3][1],0.95*a); ctx.restore();
    }
    bdGlints(ctx,u,tm,1282,12,160,150,840,860,"rgba(255,255,255,1)",14);
  } };
function drawAnnDecorations(ctx,W,H,u){
  if (state.deco.petals) tyPetalFall(ctx,W,H,u,3.1,1290,30,0.95,function(x,y){ return (x>0.2&&x<0.8&&y>0.05&&y<0.22)?0.3:1; });
  if (state.deco.hearts){
    var r=mulberry(1291), i;
    for (i=0;i<22;i++){
      var left=i%2===0, x=(left?0.03+r()*0.13:0.84+r()*0.13)*W, y=(0.03+0.94*((i+r()*0.8)/22))*H;
      bdHeart(ctx,x,y,(11+r()*13)*u,"#ff9fb2","#c41f45",0.92);
    }
  }
}
/* inner page: a rose posy on the photo ring, a few hearts opposite */
function drawAnnInnerDecor(ctx,W,H,u,s){
  var im=nyImg("annPosy");
  if (im){
    var k=im.naturalHeight/im.naturalWidth;
    ctx.save(); ctx.translate(s.x+s.w-70*u,s.y+s.h-80*u); ctx.rotate(-0.25); ctx.drawImage(im,-150*u,-150*u*k,300*u,300*u*k); ctx.restore();
    ctx.save(); ctx.translate(s.x+80*u,s.y+70*u); ctx.rotate(2.6); ctx.drawImage(im,-95*u,-95*u*k,190*u,190*u*k); ctx.restore();
  }
  bdHeart(ctx,W/2,s.y-24*u,22*u,"#ff9fb2","#c41f45",1);
  bdHeart(ctx,W/2-40*u,s.y-14*u,12*u,"#ffc3c9","#d9566f",0.9);
  bdHeart(ctx,W/2+40*u,s.y-14*u,12*u,"#ffc3c9","#d9566f",0.9);
}


/* ================= new year edition (v1.9) ================= */
/* Covers are a painted back layer (img/ny*.webp) plus live effects drawn
   here: fireworks, laser beams, the turning wheel, clock hands, neon flicker.
   Some covers add a transparent layer on top (crowd, numerals, neon tubes). */
var NY_IMG={};
function nyImg(name){
  var im=NY_IMG[name];
  if (!im){
    im=NY_IMG[name]=new Image();
    im.onload=function(){ try{ buildShowcase(); buildTplGrid(); redraw(); }catch(e){} };
    im.src=ASSET_BASE+"img/"+name+".webp";
  }
  return im.complete&&im.naturalWidth?im:null;
}
function nyLayer(ctx,W,H,name,alpha){
  var im=nyImg(name); if (!im) return;
  ctx.save(); if (alpha!==undefined) ctx.globalAlpha=alpha; ctx.drawImage(im,0,0,W,H); ctx.restore();
}
var NY_COLS=[["#ff4d8d","#ffd1e3"],["#ffd166","#fff4c8"],["#4cc9f0","#d6f6ff"],["#b388eb","#efe1ff"],["#06d6a0","#d2fff0"],["#ff9f43","#ffe2c2"]];
var NY_GOLD=[["#f2b544","#fff1c4"],["#ffd98a","#ffffff"],["#e8a33a","#ffe7b0"]];
/* one laser beam: faint wide haze + bright core, fading along its length */
function nyBeam(ctx,x,y,ang,len,col,w,a,flat){
  if (a<=0.01) return;
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang); ctx.globalAlpha=a;
  var g=ctx.createLinearGradient(0,0,len,0);
  g.addColorStop(0,col); g.addColorStop(0.7,col); g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=g;
  ctx.globalAlpha=a*0.18; ctx.fillRect(0,-w*3.5,len,w*7);
  ctx.globalAlpha=a*0.45; ctx.fillRect(0,-w*1.2,len,w*2.4);
  if (!flat){ ctx.globalAlpha=a; ctx.fillStyle="rgba(255,255,255,0.9)"; ctx.fillRect(0,-w*0.3,len*0.85,w*0.6); }
  ctx.restore();
}
/* fireworks: o = { seed, n, P, x0,x1, y0,y1 (fractions), launchY (px/u), rmin,rmax, cols, water (px/u), willow, hush(x,y) } */
function nyFireworks(ctx,W,H,u,tm,o){
  var P=o.P||3.2, n=o.n||5, k, i, cols=o.cols||NY_COLS;
  ctx.save(); ctx.globalCompositeOperation=o.flat?"source-over":"lighter"; ctx.lineCap="round";
  for (k=0;k<n;k++){
    var tt=tm+k*P/n+0.37, cyc=Math.floor(tt/P), a=tt-cyc*P;
    var r=mulberry((o.seed||1)*977+k*131+cyc*17);
    var bx=(o.x0+(o.x1-o.x0)*r())*W, by=(o.y0+(o.y1-o.y0)*r())*H;
    var R=((o.rmin||130)+r()*((o.rmax||260)-(o.rmin||130)))*u, col=cols[Math.floor(r()*cols.length)];
    var willow=o.willow||r()<0.22, ring=!willow&&r()<0.3;
    var hush=o.hush?o.hush(bx/W,by/H):1;
    var rise=o.launchY?0.7:0;
    if (a<rise){
      var p=a/rise, e=1-Math.pow(1-p,2), sy=o.launchY*u, cy=sy+(by-sy)*e, sx=bx+(1-e)*24*u;
      var tg=ctx.createLinearGradient(0,cy,0,cy+100*u);
      tg.addColorStop(0,"rgba(255,230,180,0.85)"); tg.addColorStop(1,"rgba(255,230,180,0)");
      ctx.globalAlpha=hush; ctx.strokeStyle=tg; ctx.lineWidth=3*u; ctx.beginPath(); ctx.moveTo(sx,cy); ctx.lineTo(sx+7*u,cy+100*u); ctx.stroke();
      ctx.fillStyle="#fff3d0"; circ(ctx,sx,cy,3.2*u);
      continue;
    }
    var b=(a-rise)/(P-rise);
    var ex=1-Math.pow(1-Math.min(1,b*1.8),3), fade=b<0.4?1:Math.max(0,1-(b-0.4)/0.6);
    ctx.globalAlpha=hush;
    if (o.flat) col=[col[0],col[0]];
    else {
      if (b<0.1) glow(ctx,bx,by,R*1.4,col[0],0.55*(1-b/0.1)*hush);
      glow(ctx,bx,by,R*1.05*ex,col[0],0.1*fade*hush);
    }
    var m=willow?44:58, gravity=(willow?220:90)*u;
    for (i=0;i<m;i++){
      var ang=i/m*Math.PI*2+(r()-0.5)*0.1, spd=ring?1:(0.7+r()*0.3);
      var rr=R*ex*spd, drop=b*b*gravity;
      var px=bx+Math.cos(ang)*rr, py=by+Math.sin(ang)*rr+drop;
      if (willow){
        /* long drooping golden trails */
        ctx.strokeStyle=col[0]; ctx.globalAlpha=0.5*fade*hush; ctx.lineWidth=2.2*u;
        ctx.beginPath(); ctx.moveTo(bx+Math.cos(ang)*rr*0.35,by+Math.sin(ang)*rr*0.35+drop*0.15);
        ctx.quadraticCurveTo(bx+Math.cos(ang)*rr*0.8,by+Math.sin(ang)*rr*0.8+drop*0.4,px,py); ctx.stroke();
      } else {
        var qx=bx+Math.cos(ang)*rr*0.7, qy=by+Math.sin(ang)*rr*0.7+drop*0.7;
        ctx.strokeStyle=col[0]; ctx.globalAlpha=0.55*fade*hush; ctx.lineWidth=2.3*u;
        ctx.beginPath(); ctx.moveTo(qx,qy); ctx.lineTo(px,py); ctx.stroke();
      }
      var tw=b>0.45?(Math.sin(tm*38+i*1.7)>0?1:0.25):1;
      ctx.globalAlpha=fade*tw*hush; ctx.fillStyle=col[1]; circ(ctx,px,py,(willow?2.4:2.9)*u);
    }
    if (!willow){
      for (i=0;i<20;i++){
        var a2=i/20*Math.PI*2, r2=R*0.42*ex;
        ctx.globalAlpha=0.8*fade*hush; ctx.fillStyle=col[0];
        circ(ctx,bx+Math.cos(a2)*r2,by+Math.sin(a2)*r2+b*b*50*u,2.4*u);
      }
    }
    if (o.water){
      ctx.strokeStyle=col[0];
      for (i=0;i<12;i++){
        var ry=(o.water+12+i*17)*u, rw=R*ex*(0.5-i*0.028)*(0.7+0.3*Math.sin(tm*3+i*1.9));
        ctx.globalAlpha=0.2*fade*(1-i/12)*hush; ctx.lineWidth=(5-i*0.25)*u;
        ctx.beginPath(); ctx.moveTo(bx-rw+Math.sin(tm*2+i)*8*u,ry); ctx.lineTo(bx+rw+Math.sin(tm*2+i)*8*u,ry); ctx.stroke();
      }
    }
  }
  ctx.restore();
}
/* a still firework burst for decorations */
function nyStaticBurst(ctx,x,y,R,col,u,seed){
  var r=mulberry(seed), i, n=22;
  ctx.save(); ctx.lineCap="round";
  glow(ctx,x,y,R*1.2,col[0],0.25);
  for (i=0;i<n;i++){
    var a=i/n*Math.PI*2+(r()-0.5)*0.12, l=R*(0.75+r()*0.25);
    ctx.strokeStyle=col[0]; ctx.globalAlpha=0.75; ctx.lineWidth=2.2*u;
    ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*l*0.35,y+Math.sin(a)*l*0.35); ctx.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l); ctx.stroke();
    ctx.globalAlpha=1; ctx.fillStyle=col[1]; circ(ctx,x+Math.cos(a)*l,y+Math.sin(a)*l,2.6*u);
  }
  ctx.restore();
}
function nyHue(h,l){ return "hsl("+Math.round(((h%360)+360)%360)+",100%,"+(l||60)+"%)"; }

/* 1. harbour: rooftop lasers + fireworks over the water */
BDAY_SCENES.nyHarbour={ animated:true, file:"nyHarbour", bgColor:"#060a1f",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,1000*u); ctx.clip();
    ctx.globalCompositeOperation="lighter";
    var src=[[307,446,"#5cff9a",0.0],[681,470,"#4fe3ff",1.7],[500,490,"#ff4fd8",3.1],[120,820,"#5cff9a",4.4],[880,800,"#ff4fd8",2.2]];
    src.forEach(function(s,k){
      for (var j=0;j<2;j++){
        var ang=-Math.PI/2+Math.sin(tm*(0.55+k*0.07)+s[3]+j*1.2)*0.62+(j?0.16:-0.16);
        nyBeam(ctx,s[0]*u,s[1]*u,ang,1300*u,s[2],2.2*u,0.5);
      }
      glow(ctx,s[0]*u,s[1]*u,26*u,s[2],0.8);
    });
    ctx.restore();
    nyFireworks(ctx,W,H,u,tm,{ seed:11, n:6, P:3.2, x0:0.1, x1:0.9, y0:0.17, y1:0.42, launchY:1000, rmin:120, rmax:230, water:1000,
      hush:function(x,y){ return y<0.16?0.4:1; } });
  } };
/* 2. riverside: fireworks behind a turning, colour-cycling observation wheel */
BDAY_SCENES.nyRiver={ animated:true, file:"nyRiver", bgColor:"#070a1c",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,1030*u); ctx.clip();
    nyFireworks(ctx,W,H,u,tm,{ seed:21, n:5, P:3.4, x0:0.12, x1:0.88, y0:0.16, y1:0.36, launchY:1030, rmin:120, rmax:220, water:1040 });
    ctx.restore();
    var cx=690*u, cy=700*u, R=292*u, rot=tm*0.12, i, n=32;
    ctx.save(); ctx.lineCap="round";
    ctx.strokeStyle="rgba(200,210,255,0.28)"; ctx.lineWidth=1.4*u;
    for (i=0;i<n;i++){ var a=rot+i/n*Math.PI*2; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R); ctx.stroke(); }
    ctx.globalCompositeOperation="lighter";
    for (i=0;i<96;i++){
      var a1=rot+i/96*Math.PI*2, a2=rot+(i+1)/96*Math.PI*2, col=nyHue(i/96*360+tm*70,62);
      ctx.strokeStyle=col; ctx.globalAlpha=0.35; ctx.lineWidth=10*u;
      ctx.beginPath(); ctx.arc(cx,cy,R,a1,a2); ctx.stroke();
      ctx.globalAlpha=0.95; ctx.lineWidth=3*u; ctx.beginPath(); ctx.arc(cx,cy,R,a1,a2); ctx.stroke();
      ctx.globalAlpha=0.5; ctx.lineWidth=2*u; ctx.beginPath(); ctx.arc(cx,cy,R*0.93,a1,a2); ctx.stroke();
    }
    ctx.globalCompositeOperation="source-over"; ctx.globalAlpha=1;
    for (i=0;i<n;i++){
      var a3=rot+i/n*Math.PI*2, px=cx+Math.cos(a3)*(R+12*u), py=cy+Math.sin(a3)*(R+12*u);
      ctx.fillStyle="#0c0d24"; ctx.beginPath(); ctx.ellipse(px,py+4*u,11*u,8*u,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="rgba(210,235,255,0.85)"; ctx.beginPath(); ctx.ellipse(px,py+3*u,7*u,4.5*u,0,0,Math.PI*2); ctx.fill();
    }
    ctx.fillStyle="#1a1c3a"; circ(ctx,cx,cy,16*u); glow(ctx,cx,cy,40*u,"rgba(200,220,255,1)",0.5);
    /* the wheel's colours rippling on the river */
    ctx.globalCompositeOperation="lighter";
    for (i=0;i<18;i++){
      var ry=(1050+i*18)*u, rw=(150-i*6)*u*(0.75+0.25*Math.sin(tm*2.4+i));
      ctx.globalAlpha=0.16*(1-i/18); ctx.strokeStyle=nyHue(tm*70+i*20,60); ctx.lineWidth=4*u;
      ctx.beginPath(); ctx.moveTo(cx-rw+Math.sin(tm*1.7+i)*10*u,ry); ctx.lineTo(cx+rw+Math.sin(tm*1.7+i)*10*u,ry); ctx.stroke();
    }
    ctx.restore();
  } };
/* 3. gold 2027: golden willows behind the numerals, a shine sweeping across */
var NY_SHINE=null;
BDAY_SCENES.nyGold={ animated:true, file:"nyGold", bgColor:"#07060c",
  fx:function(ctx,W,H,u,tm){
    nyFireworks(ctx,W,H,u,tm,{ seed:31, n:4, P:3.6, x0:0.18, x1:0.82, y0:0.25, y1:0.42, rmin:150, rmax:250, cols:NY_GOLD, willow:true,
      hush:function(x,y){ return 0.95; } });
    nyLayer(ctx,W,H,"nyGoldNum");
    var im=nyImg("nyGoldNum"), p=(tm%4.2)/1.4;
    if (im && p<1){
      if (!NY_SHINE||NY_SHINE.width!==W||NY_SHINE.height!==H){ NY_SHINE=document.createElement("canvas"); NY_SHINE.width=W; NY_SHINE.height=H; }
      var s=NY_SHINE.getContext("2d"); s.clearRect(0,0,W,H);
      s.globalCompositeOperation="source-over"; s.drawImage(im,0,0,W,H);
      s.globalCompositeOperation="source-in";
      var x=(-200+p*1400)*u, g=s.createLinearGradient(x-120*u,0,x+120*u,0);
      g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(0.5,"rgba(255,252,235,0.85)"); g.addColorStop(1,"rgba(255,255,255,0)");
      s.fillStyle=g; s.fillRect(0,0,W,H);
      ctx.save(); ctx.globalCompositeOperation="lighter"; ctx.drawImage(NY_SHINE,0,0); ctx.restore();
    }
    bdGlints(ctx,u,tm,32,14,180,640,820,960,"rgba(255,246,214,1)",20);
    /* falling gold glitter */
    var r=mulberry(33), i;
    for (i=0;i<40;i++){
      var x0=r(), sp=0.04+r()*0.05, ph=r()*6.28, y=((r()+tm*sp)%1.05)*H, x=(x0+Math.sin(tm*0.8+ph)*0.015)*W;
      var tw=0.4+0.6*Math.max(0,Math.sin(tm*5+ph*3));
      ctx.globalAlpha=tw*0.9; ctx.fillStyle=i%3?"#f6d58e":"#fff6dc"; circ(ctx,x,y,(1.4+r()*1.8)*u);
    }
    ctx.globalAlpha=1;
  } };
/* 4. laser concert: fans of beams from the stage, live LED wall, crowd in front */
BDAY_SCENES.nyStage={ animated:true, file:"nyStage", bgColor:"#05040e",
  fx:function(ctx,W,H,u,tm){
    var i, k, pal=["#ff2bd6","#2bf0ff","#5cff5c","#ffe14d","#ff5a3d","#8a6bff"];
    /* LED wall */
    ctx.save(); ctx.beginPath(); ctx.rect(236*u,696*u,528*u,328*u); ctx.clip();
    var h0=tm*40, g=ctx.createLinearGradient(236*u,696*u,764*u,1024*u);
    g.addColorStop(0,nyHue(h0+260,22)); g.addColorStop(1,nyHue(h0+320,16));
    ctx.fillStyle=g; ctx.fillRect(236*u,696*u,528*u,328*u);
    for (i=0;i<22;i++){
      var bh=(40+120*Math.abs(Math.sin(tm*(2+i*0.37)+i)))*u;
      ctx.fillStyle=nyHue(h0+i*12,55); ctx.globalAlpha=0.55;
      ctx.fillRect((244+i*24)*u,1018*u-bh,16*u,bh);
    }
    ctx.globalAlpha=1;
    var pulse=0.85+0.15*Math.sin(tm*6.3);
    ctx.font="900 "+(150*u)+"px 'Noto Sans TC',sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.shadowColor=nyHue(h0+180,60); ctx.shadowBlur=30*u; ctx.fillStyle="rgba(255,255,255,"+pulse.toFixed(3)+")";
    ctx.fillText("2027",500*u,850*u);
    ctx.shadowBlur=0;
    ctx.fillStyle="rgba(0,0,0,0.35)";
    for (i=0;i<82;i++) ctx.fillRect(236*u,(696+i*4)*u,528*u,1.3*u);
    ctx.restore();
    /* soft wash cones from the truss */
    ctx.save(); ctx.globalCompositeOperation="lighter";
    for (i=0;i<9;i++){
      var fx=(130+i*92)*u, sw=Math.sin(tm*0.9+i*0.8)*0.35, tip=[fx+Math.sin(sw)*520*u, 1100*u];
      var cg=ctx.createLinearGradient(fx,604*u,tip[0],tip[1]);
      cg.addColorStop(0,"rgba(200,180,255,0.22)"); cg.addColorStop(1,"rgba(200,180,255,0)");
      ctx.fillStyle=cg; ctx.beginPath(); ctx.moveTo(fx-5*u,604*u); ctx.lineTo(tip[0]-70*u,tip[1]); ctx.lineTo(tip[0]+70*u,tip[1]); ctx.lineTo(fx+5*u,604*u); ctx.closePath(); ctx.fill();
    }
    /* laser fans */
    var heads=[150,320,500,680,850], seg=Math.floor(tm/2.4);
    heads.forEach(function(x,k2){
      var col=pal[(k2+seg)%pal.length], base=-Math.PI/2+Math.sin(tm*0.8+k2*1.3)*0.55, spread=0.07+0.05*Math.sin(tm*0.6+k2);
      for (k=-3;k<=3;k++) nyBeam(ctx,x*u,1064*u,base+k*spread,1350*u,col,1.8*u,0.75);
      glow(ctx,x*u,1064*u,46*u,col,0.9);
    });
    /* crossing beams from the side towers */
    [[70,600,1],[930,600,-1]].forEach(function(s,k3){
      var ang=(s[2]>0?0:Math.PI)+s[2]*(0.35+0.3*Math.sin(tm*0.7+k3*2));
      for (k=0;k<3;k++) nyBeam(ctx,s[0]*u,(s[1]+k*12)*u,ang+s[2]*k*0.05,1200*u,pal[(seg+k3+3)%pal.length],1.5*u,0.55);
    });
    ctx.restore();
    nyLayer(ctx,W,H,"nyStageFront");
  } };
/* 5. synthwave: a grid rolling towards you, lasers to the horizon */
BDAY_SCENES.nySynth={ animated:true, file:"nySynth", bgColor:"#12052a",
  fx:function(ctx,W,H,u,tm){
    var vx=500*u, hy=880*u, i;
    ctx.save(); ctx.beginPath(); ctx.rect(0,hy,W,H-hy); ctx.clip();
    ctx.globalCompositeOperation="lighter"; ctx.lineCap="round";
    function grid(alpha,lw){
      ctx.globalAlpha=alpha; ctx.lineWidth=lw;
      ctx.strokeStyle="#ff4fd8";
      for (i=-16;i<=16;i++){ ctx.beginPath(); ctx.moveTo(vx+i*16*u,hy); ctx.lineTo(vx+i*190*u,H+40*u); ctx.stroke(); }
      var ph=(tm*0.9)%1;
      for (i=1;i<26;i++){
        var z=i-ph; if (z<=0.05) continue;
        var y=hy+430*u/z; if (y>H+10*u) continue;
        ctx.strokeStyle=i%2?"#ff4fd8":"#4fe3ff"; ctx.globalAlpha=alpha*Math.min(1,(y-hy)/(60*u));
        ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(W,y); ctx.stroke();
      }
    }
    grid(0.25,8*u); grid(0.9,2*u);
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation="lighter";
    /* sun breathing */
    glow(ctx,500*u,740*u,330*u,"rgba(255,170,90,1)",0.12+0.08*Math.sin(tm*1.4));
    /* lasers from the bottom corners to the horizon */
    var cols=["#4fe3ff","#ff4fd8","#b4ff4f"];
    [[0,1400],[1000,1400]].forEach(function(s,k){
      for (var j=0;j<3;j++){
        var tx=500+Math.sin(tm*0.7+k*2+j*1.1)*420, ang=Math.atan2((880-s[1]),(tx-s[0]));
        nyBeam(ctx,s[0]*u,s[1]*u,ang+(j-1)*0.04,Math.hypot(tx-s[0],880-s[1])*u,cols[(j+k)%3],1.8*u,0.6);
      }
    });
    /* a laser fan across the sky from the sun */
    for (i=0;i<9;i++){
      var a=-Math.PI/2+(i-4)*0.16+Math.sin(tm*0.5)*0.25;
      nyBeam(ctx,500*u,700*u,a,900*u,i%2?"#ff4fd8":"#4fe3ff",1.4*u,0.28+0.2*Math.sin(tm*2+i));
    }
    /* shooting stars */
    for (i=0;i<2;i++){
      var P=4.5, q=((tm+i*2.3)%P)/0.9; if (q>1) continue;
      var r=mulberry(500+Math.floor((tm+i*2.3)/P)*7+i), sx=(200+r()*600)*u, sy=(150+r()*250)*u;
      nyBeam(ctx,sx+q*260*u,sy+q*120*u,Math.PI+0.43,160*u,"#ffffff",1.4*u,(1-q)*0.9);
    }
    ctx.restore();
  } };
/* 6. laser tunnel: neon frames rushing past, beams spinning out of the centre */
BDAY_SCENES.nyTunnel={ animated:true,
  bg:function(ctx,W,H,u){
    var g=ctx.createRadialGradient(500*u,760*u,20*u,500*u,760*u,950*u);
    g.addColorStop(0,"#1c0b3a"); g.addColorStop(0.5,"#0a0618"); g.addColorStop(1,"#020107");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    starField(ctx,W,H,u,6060,120,1);
  },
  fx:function(ctx,W,H,u,tm){
    var vx=(500+Math.sin(tm*0.6)*40)*u, vy=(780+Math.cos(tm*0.45)*30)*u, i, N=16;
    ctx.save(); ctx.globalCompositeOperation="lighter"; ctx.lineJoin="round";
    /* spinning beams */
    for (i=0;i<20;i++){
      var a=i/20*Math.PI*2+tm*0.35;
      nyBeam(ctx,vx,vy,a,1100*u,i%2?"#ff3fd0":"#3fe4ff",1.4*u,0.3);
    }
    /* frames, nearest last */
    var ph=(tm*0.55)%1;
    for (i=N;i>=1;i--){
      var z=i-ph, s=1/(z*0.42); if (s>3.2) continue;
      var w=600*u*s, h=800*u*s, rot=(i+Math.floor(tm*0.55))*0.13+tm*0.1;
      var a2=Math.min(1,(3.2-s)/1.2)*Math.min(1,s*3);
      ctx.save(); ctx.translate(vx,vy); ctx.rotate(rot);
      ctx.strokeStyle=nyHue(200+i*24+tm*50,60);
      ctx.globalAlpha=a2*0.3; ctx.lineWidth=14*u*s; rr(ctx,-w/2,-h/2,w,h,60*u*s); ctx.stroke();
      ctx.globalAlpha=a2; ctx.lineWidth=3.2*u*s; rr(ctx,-w/2,-h/2,w,h,60*u*s); ctx.stroke();
      ctx.restore();
    }
    glow(ctx,vx,vy,160*u,"rgba(255,140,230,1)",0.55+0.2*Math.sin(tm*3));
    glow(ctx,vx,vy,40*u,"rgba(255,255,255,1)",0.9);
    ctx.restore();
  } };
/* 7. midnight clock: ten-second countdown, then the clock strikes twelve */
BDAY_SCENES.nyClock={ animated:true, file:"nyClock", bgColor:"#0a0b22",
  fx:function(ctx,W,H,u,tm){
    var cx=500*u, cy=800*u, R=310*u, P=12, lt=tm%P, boom=lt>=10?(lt-10):-1;
    /* fireworks behind the clock (masked off the dial) */
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,H); ctx.arc(cx,cy,R+6*u,0,Math.PI*2,true); ctx.clip("evenodd");
    nyFireworks(ctx,W,H,u,tm,{ seed:71, n:3, P:3.0, x0:0.12, x1:0.88, y0:0.2, y1:0.34, rmin:100, rmax:180,
      hush:function(x,y){ return y<0.17?0.4:0.85; } });
    if (boom>=0){
      var bp=[[150,420],[850,430],[120,1200],[880,1180],[500,250]];
      bp.forEach(function(p,k){
        var b=boom/2+k*0.03, col=NY_COLS[(k*2)%NY_COLS.length];
        if (b>1) return;
        var ex=1-Math.pow(1-Math.min(1,b*2),3), fade=b<0.4?1:1-(b-0.4)/0.6;
        ctx.save(); ctx.globalCompositeOperation="lighter";
        if (b<0.12) glow(ctx,p[0]*u,p[1]*u,260*u,col[0],0.6*(1-b/0.12));
        for (var i=0;i<40;i++){ var a=i/40*Math.PI*2, d=170*u*ex; ctx.globalAlpha=fade; ctx.fillStyle=col[1]; circ(ctx,p[0]*u+Math.cos(a)*d,p[1]*u+Math.sin(a)*d+b*b*60*u,3*u);
          ctx.strokeStyle=col[0]; ctx.globalAlpha=0.5*fade; ctx.lineWidth=2.2*u; ctx.beginPath(); ctx.moveTo(p[0]*u+Math.cos(a)*d*0.6,p[1]*u+Math.sin(a)*d*0.6); ctx.lineTo(p[0]*u+Math.cos(a)*d,p[1]*u+Math.sin(a)*d+b*b*60*u); ctx.stroke(); }
        ctx.restore();
      });
    }
    ctx.restore();
    /* countdown number on the dial */
    ctx.save(); ctx.textAlign="center"; ctx.textBaseline="middle";
    var sec=lt<10?Math.floor(lt)+Math.min(1,(lt%1)*9):10;
    if (lt<10){
      var num=10-Math.floor(lt), f=lt%1;
      ctx.font="700 "+((92+20*(1-f))*u)+"px 'Cormorant Garamond','Noto Serif TC',serif";
      ctx.globalAlpha=0.35+0.65*(1-f*0.7); ctx.fillStyle="#ffe7a8"; ctx.shadowColor="rgba(255,200,110,0.9)"; ctx.shadowBlur=20*u;
      ctx.fillText(String(num),cx,cy-92*u);
    } else {
      glow(ctx,cx,cy,R,"rgba(255,230,160,1)",0.5*Math.max(0,1-boom));
    }
    ctx.restore();
    /* hands: hour at 12, minute at 11:59 until midnight, second ticking 50→60 */
    function hand(angle,len,tail,w,col){
      ctx.save(); ctx.translate(cx,cy); ctx.rotate(angle);
      ctx.shadowColor="rgba(0,0,0,0.55)"; ctx.shadowBlur=8*u; ctx.shadowOffsetY=4*u;
      ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(-w,tail); ctx.lineTo(-w*0.45,-len); ctx.lineTo(0,-len-w*2.2); ctx.lineTo(w*0.45,-len); ctx.lineTo(w,tail); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    var minA=lt<10?-6*Math.PI/180:0;
    hand(-0.6*Math.PI/180,150*u,26*u,11*u,"#f3cf7a");
    hand(minA,215*u,30*u,8*u,"#f9e2a0");
    hand((50+sec)/60*Math.PI*2,232*u,46*u,2.6*u,"#ff6b8b");
    ctx.fillStyle="#f3cf7a"; circ(ctx,cx,cy,15*u); ctx.fillStyle="#7a4e14"; circ(ctx,cx,cy,5*u);
    bdGlints(ctx,u,tm,72,14,210,510,790,1090,"rgba(255,246,214,1)",16);
  } };
/* 8. neon on brick: power-on flicker, steady hum, a laser scanning the wall */
function nyFlick(t,seed){
  var x=Math.sin(t*61.7+seed*12.9)*Math.sin(t*23.3+seed*4.1);
  return x>0.82?0.25:(x<-0.9?0.6:1);
}
BDAY_SCENES.nyNeon={ animated:true, file:"nyNeon", bgColor:"#120d14",
  fx:function(ctx,W,H,u,tm){
    var P=9, lt=tm%P;
    function onAt(t0,seed){
      if (lt<t0) return 0;
      var d=lt-t0; if (d<0.7) return (Math.sin(d*90+seed)>0.1?1:0.15)*Math.min(1,d*3+0.2);
      return nyFlick(tm,seed)*(0.94+0.06*Math.sin(tm*120));
    }
    var deco=onAt(0.25,3), num=onAt(0.9,7);
    if (lt>6.2&&lt<6.55) num*=Math.sin(lt*140)>0?0.2:0.9;
    nyLayer(ctx,W,H,"nyNeonDeco",deco);
    nyLayer(ctx,W,H,"nyNeonNum",num);
    /* scanning lasers from the top corners hitting the wall */
    ctx.save(); ctx.globalCompositeOperation="lighter";
    [[0,0,"#ff3040",0],[1000,0,"#40ff70",2.2]].forEach(function(s){
      var tx=500+Math.sin(tm*0.9+s[3])*420, ty=820+Math.sin(tm*1.4+s[3])*360;
      var ang=Math.atan2(ty-s[1],tx-s[0]), len=Math.hypot(tx-s[0],ty-s[1]);
      nyBeam(ctx,s[0]*u,s[1]*u,ang,len*u,s[2],1.3*u,0.45);
      glow(ctx,tx*u,ty*u,28*u,s[2],0.9); ctx.fillStyle="#ffffff"; circ(ctx,tx*u,ty*u,2.6*u);
    });
    ctx.restore();
  } };
/* 9. mirror ball: turning beams, light spots sweeping the room, dance floor */
BDAY_SCENES.nyBall={ animated:true, file:"nyBall", bgColor:"#0d0618",
  fx:function(ctx,W,H,u,tm){
    var cx=500*u, cy=280*u, i, r;
    /* dance floor */
    ctx.save();
    var rows=[1000,1040,1092,1160,1250,1400], vpy=640;
    for (var ro=0;ro<rows.length-1;ro++){
      var y0=rows[ro], y1=rows[ro+1], w0=(y0-vpy)*0.42, w1=(y1-vpy)*0.42;
      for (var c=-6;c<6;c++){
        var lit=0.5+0.5*Math.sin(tm*3.2+c*1.7+ro*2.3+Math.floor(tm*1.5)*1.3);
        ctx.fillStyle=nyHue(c*40+ro*60+tm*40,55); ctx.globalAlpha=0.08+0.34*lit*lit;
        ctx.beginPath();
        ctx.moveTo((500+c*w0+2)*u,(y0+2)*u); ctx.lineTo((500+(c+1)*w0-2)*u,(y0+2)*u);
        ctx.lineTo((500+(c+1)*w1-2)*u,(y1-2)*u); ctx.lineTo((500+c*w1+2)*u,(y1-2)*u); ctx.closePath(); ctx.fill();
      }
    }
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation="lighter";
    /* beams */
    var cols=["#ff4fd8","#4fe3ff","#ffe14d","#8a6bff","#5cff9a"];
    for (i=0;i<10;i++){
      var a=tm*0.5+i/10*Math.PI*2, len=1500*u;
      var g=ctx.createLinearGradient(cx,cy,cx+Math.cos(a)*len,cy+Math.sin(a)*len);
      g.addColorStop(0,"rgba(255,255,255,0.32)"); g.addColorStop(0.15,cols[i%5]); g.addColorStop(1,"rgba(0,0,0,0)");
      ctx.globalAlpha=0.16; ctx.fillStyle=g;
      ctx.beginPath(); ctx.moveTo(cx,cy);
      ctx.lineTo(cx+Math.cos(a-0.05)*len,cy+Math.sin(a-0.05)*len); ctx.lineTo(cx+Math.cos(a+0.05)*len,cy+Math.sin(a+0.05)*len); ctx.closePath(); ctx.fill();
    }
    /* light spots drifting across the walls */
    r=mulberry(91);
    for (i=0;i<70;i++){
      var x=((r()+tm*0.05)%1)*W, y=(40+r()*920)*u, sz=(4+r()*7)*u, edge=Math.sin(x/W*Math.PI);
      ctx.globalAlpha=0.7*edge; ctx.fillStyle=i%4?"#ffffff":cols[i%5];
      ctx.beginPath(); ctx.ellipse(x,y,sz*(0.6+0.4*edge),sz,0,0,Math.PI*2); ctx.fill();
    }
    ctx.globalAlpha=1;
    glow(ctx,cx,cy,200*u,"rgba(220,210,255,1)",0.18+0.08*Math.sin(tm*2));
    ctx.restore();
    bdGlints(ctx,u,tm,92,16,380,160,620,400,"rgba(255,255,255,1)",18);
    bdCoverConfetti(ctx,W,H,u,tm,26,["#ffd166","#ff4fd8","#4fe3ff","#fff0c2","#b388eb"],0.8);
  } };

/* cover decorations (step 3 checkboxes) */
function drawNyDecorations(ctx,W,H,u){
  if (state.deco.bursts){
    nyStaticBurst(ctx,110*u,120*u,80*u,NY_GOLD[0],u,1);
    nyStaticBurst(ctx,W-110*u,150*u,64*u,NY_COLS[0],u,2);
    nyStaticBurst(ctx,W-120*u,H-130*u,72*u,NY_COLS[2],u,3);
    nyStaticBurst(ctx,120*u,H-150*u,60*u,NY_GOLD[1],u,4);
  }
  if (state.deco.confetti) bdConfettiField(ctx,W,H,u,4646,90,["#f2c66d","#fff0c2","#c8902e","#ff7ab8","#7ad7ff"],0,1,0.9);
  if (state.deco.streamers){
    [[0,0,1],[W,0,-1]].forEach(function(s,k){
      ctx.save(); ctx.translate(s[0],s[1]); ctx.scale(s[2],1);
      for (var j=0;j<3;j++){
        ctx.strokeStyle=["#f3cf7a","#ff7ab8","#7ad7ff"][j]; ctx.lineWidth=5*u; ctx.lineCap="round"; ctx.globalAlpha=0.9;
        ctx.beginPath();
        for (var q=0;q<=45;q++){ var x=(16+j*26+q*1.3+Math.sin(q*0.5+j)*10)*u, y=(q*6)*u; if (q) ctx.lineTo(x,y); else ctx.moveTo(x,y); }
        ctx.stroke();
      }
      ctx.restore();
    });
  }
}
/* inner page: small bursts beside the photo ring, a star on top */
function drawNyInnerDecor(ctx,W,H,u,s){
  nyStaticBurst(ctx,s.x+40*u,s.y+60*u,58*u,NY_GOLD[0],u,11);
  nyStaticBurst(ctx,s.x+s.w-30*u,s.y+s.h-70*u,70*u,NY_COLS[0],u,12);
  nyStaticBurst(ctx,s.x+s.w+10*u,s.y+120*u,40*u,NY_COLS[2],u,13);
  starShape(ctx,W/2,s.y-20*u,30*u,"#e0a93e",1);
  starShape(ctx,W/2,s.y-20*u,18*u,"#ffe39a",1);
}
/* inner page effects */
function nyInnerHush(x,y){ return (y>0.58&&y<0.84)?0.2:1; }
function drawFxFireworks(ctx,W,H,u,t){
  /* the inner page is light paper, so draw solid colours instead of adding light */
  var cols=OCC_ID==="cny"?[["#d62a2a"],["#e0a228"],["#e0602a"],["#c8161f"],["#d9a441"]]:[["#e0447e"],["#e0a228"],["#2aa7d6"],["#8a5cd6"],["#18b38a"]];
  nyFireworks(ctx,W,H,u,t,{ seed:41, n:3, P:2.8, x0:0.05, x1:0.13, y0:0.06, y1:0.92, rmin:50, rmax:72, cols:cols, flat:true, hush:nyInnerHush });
  nyFireworks(ctx,W,H,u,t+1.4,{ seed:42, n:3, P:2.8, x0:0.87, x1:0.95, y0:0.06, y1:0.92, rmin:50, rmax:72, cols:cols, flat:true, hush:nyInnerHush });
}
function drawFxLasers(ctx,W,H,u,t){
  /* beams sweep up the side margins and a scanner runs along the top border */
  ctx.save();
  var cols=["#e0309a","#1fa6d6","#2bb84a"];
  for (var j=0;j<3;j++){
    nyBeam(ctx,0,H,-Math.PI/2+0.025+(0.04+0.035*Math.sin(t*0.9+j*1.3))*(0.6+j*0.5),H*1.1,cols[j],1.8*u,0.55,true);
    nyBeam(ctx,W,H,-Math.PI/2-0.025-(0.04+0.035*Math.sin(t*0.9+j*1.3+2))*(0.6+j*0.5),H*1.1,cols[(j+1)%3],1.8*u,0.55,true);
  }
  var x=(0.5+0.42*Math.sin(t*1.3))*W;
  ctx.globalAlpha=0.7; ctx.fillStyle="#e0309a"; ctx.fillRect(60*u,45*u,W-120*u,2*u);
  glow(ctx,x,46*u,26*u,"rgba(224,48,154,1)",0.8); ctx.fillStyle="#ffffff"; ctx.globalAlpha=1; circ(ctx,x,46*u,3*u);
  ctx.restore();
}

/* ================= lunar new year edition (v1.10) ================= */
/* 2027 is the Year of the Goat (丁未). Covers are painted back layers
   (img/cny*.webp, drawn as original paper-cut / ink artwork) plus live
   effects: swaying lanterns, a shine across the gold 福, plum petals,
   red-and-gold fireworks, tumbling coins. */
var CNY_GOLD=[["#f2b544","#fff1c4"],["#ffd98a","#ffffff"],["#e8a33a","#ffe7b0"]];
var CNY_FIRE=[["#ff3b3b","#ffd0c4"],["#f2b544","#fff1c4"],["#ff7a3d","#ffe0c2"],["#ffd98a","#ffffff"]];
var CNY_PLUM=[["#f7b8c4","#d9344a"],["#fbd0d8","#e2536a"],["#ffe1e6","#ec7a8c"],["#f39aab","#c42239"]];
/* a red silk lantern hanging from (x,y): cord, gold caps, ribs, tassel.
   r = body radius; sway = angle in radians about the hanging point. */
function cnyLantern(ctx,x,y,cord,r,u,sway,tm,ph,fu){
  ctx.save(); ctx.translate(x,y); ctx.rotate(sway||0);
  ctx.strokeStyle="#d9a441"; ctx.lineWidth=Math.max(1.2,2.4*u*(r/(100*u)));
  ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,cord); ctx.stroke();
  var cy=cord+r*0.92+r*0.16, flick=0.85+0.15*Math.sin((tm||0)*7+(ph||0))*Math.sin((tm||0)*3.1+(ph||0)*2);
  glow(ctx,0,cy,r*2.6,"rgba(255,140,70,1)",0.32*flick);
  /* caps */
  ctx.fillStyle="#e0a93e";
  rr(ctx,-r*0.46,cord,r*0.92,r*0.22,r*0.05); ctx.fill();
  rr(ctx,-r*0.46,cy+r*0.72,r*0.92,r*0.22,r*0.05); ctx.fill();
  /* body */
  ctx.save(); ctx.translate(0,cy); ctx.scale(1,0.86);
  var g=ctx.createRadialGradient(-r*0.22,-r*0.2,r*0.05,0,0,r);
  g.addColorStop(0,"rgb(255,"+Math.round(170+30*flick)+",110)"); g.addColorStop(0.5,"#e3262e"); g.addColorStop(1,"#7e0a13");
  ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.fill();
  /* ribs */
  ctx.strokeStyle="rgba(120,10,18,0.55)"; ctx.lineWidth=Math.max(1,2*u*(r/(100*u)));
  [0.33,0.66].forEach(function(k){ ctx.beginPath(); ctx.ellipse(0,0,r*k,r,0,0,Math.PI*2); ctx.stroke(); });
  ctx.beginPath(); ctx.moveTo(0,-r); ctx.lineTo(0,r); ctx.stroke();
  ctx.restore();
  if (fu){
    ctx.fillStyle="#f6d27a"; ctx.globalAlpha=0.95; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.font=Math.round(r*0.95)+"px 'Ma Shan Zheng','Noto Serif TC',serif"; ctx.fillText("福",0,cy+r*0.04);
    ctx.globalAlpha=1;
  }
  /* tassel, swinging a little behind the body */
  var ty=cy+r*0.94, tw=Math.sin((tm||0)*1.6+(ph||0))*0.12;
  ctx.save(); ctx.translate(0,ty); ctx.rotate(tw);
  ctx.fillStyle="#e0a93e"; circ(ctx,0,r*0.08,r*0.09);
  ctx.strokeStyle="#c8161f"; ctx.lineWidth=Math.max(1,2.2*u*(r/(100*u)));
  for (var i=-4;i<=4;i++){ ctx.beginPath(); ctx.moveTo(i*r*0.02,r*0.14); ctx.lineTo(i*r*0.045,r*0.95); ctx.stroke(); }
  ctx.fillStyle="#e0a93e"; ctx.fillRect(-r*0.11,r*0.14,r*0.22,r*0.1);
  ctx.restore();
  ctx.restore();
}
/* gold flakes drifting down */
function cnyGlitter(ctx,W,H,u,tm,seed,n,hush){
  var r=mulberry(seed), i;
  for (i=0;i<n;i++){
    var x0=r(), sp=0.035+r()*0.05, ph=r()*6.28, y=((r()+tm*sp)%1.05)*H, x=(x0+Math.sin(tm*0.8+ph)*0.015)*W;
    var tw=0.4+0.6*Math.max(0,Math.sin(tm*5+ph*3)), h=hush?hush(x/W,y/H):1;
    ctx.globalAlpha=tw*0.9*h; ctx.fillStyle=i%3?"#f6d58e":"#fff6dc"; circ(ctx,x,y,(1.4+r()*1.8)*u);
  }
  ctx.globalAlpha=1;
}
/* a square-holed gold coin seen at an angle (spin = cos of its turn) */
function cnyCoin(ctx,x,y,r,spin,a){
  ctx.save(); ctx.translate(x,y); ctx.scale(Math.max(0.08,Math.abs(spin)),1); ctx.globalAlpha=a===undefined?1:a;
  var g=ctx.createLinearGradient(-r,-r,r,r); g.addColorStop(0,"#fff0b8"); g.addColorStop(0.45,"#f2c55c"); g.addColorStop(1,"#c98a24");
  ctx.fillStyle=g; circ(ctx,0,0,r);
  ctx.strokeStyle="#b8801f"; ctx.lineWidth=r*0.07; ctx.beginPath(); ctx.arc(0,0,r*0.82,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle="#8a5a12"; ctx.fillRect(-r*0.24,-r*0.24,r*0.48,r*0.48);
  ctx.fillStyle="#fbe7a8"; ctx.fillRect(-r*0.17,-r*0.17,r*0.34,r*0.34);
  ctx.restore();
}
/* sweep a soft shine across a transparent layer (only where it is painted) */
var CNY_SHINE=null;
function cnyShine(ctx,W,H,u,name,p){
  var im=nyImg(name); if (!im||p<0||p>1) return;
  if (!CNY_SHINE||CNY_SHINE.width!==W||CNY_SHINE.height!==H){ CNY_SHINE=document.createElement("canvas"); CNY_SHINE.width=W; CNY_SHINE.height=H; }
  var s=CNY_SHINE.getContext("2d"); s.clearRect(0,0,W,H);
  s.globalCompositeOperation="source-over"; s.drawImage(im,0,0,W,H);
  s.globalCompositeOperation="source-in";
  var x=(-250+p*1500)*u, g=s.createLinearGradient(x-110*u,x*0.4-60*u,x+110*u,x*0.4+60*u);
  g.addColorStop(0,"rgba(255,255,255,0)"); g.addColorStop(0.5,"rgba(255,250,228,0.9)"); g.addColorStop(1,"rgba(255,255,255,0)");
  s.fillStyle=g; s.fillRect(0,0,W,H);
  ctx.save(); ctx.globalCompositeOperation="lighter"; ctx.drawImage(CNY_SHINE,0,0); ctx.restore();
}
/* plum petals: drift + tumble */
function cnyPetals(ctx,W,H,u,tm,seed,n,alpha,hush){
  var r=mulberry(seed), i;
  for (i=0;i<n;i++){
    var x0=r(), y0=r(), sp=0.03+r()*0.035, ph=r()*6.28, sw=0.5+r()*0.8, sz=(9+r()*9)*u, spin=0.5+r()*0.9, col=CNY_PLUM[i%4];
    var y=((y0+tm*sp)%1.1-0.05)*H, x=(x0+Math.sin(tm*sw+ph)*0.03+tm*0.006)%1*W;
    var h=hush?hush(x/W,y/H):1;
    tyPetal(ctx,x,y,sz,tm*spin+ph,0.35+0.6*Math.abs(Math.cos(tm*1.3+ph)),col,alpha*h);
  }
}

/* 1. lanterns: three big lanterns sway from a gold beam above layered clouds */
BDAY_SCENES.cnyLanterns={ animated:true, file:"cnyLanterns", bgColor:"#7a0b14",
  fx:function(ctx,W,H,u,tm){
    [[205,190,98,0.0,false],[500,250,128,1.7,true],[795,170,92,3.1,false]].forEach(function(l){
      var sway=Math.sin(tm*1.05+l[3])*0.055+Math.sin(tm*2.3+l[3]*2)*0.012;
      cnyLantern(ctx,l[0]*u,74*u,l[1]*u,l[2]*u,u,sway,tm,l[3],l[4]);
    });
    bdGlints(ctx,u,tm,701,16,60,620,940,1060,"rgba(255,232,170,1)",18);
    cnyGlitter(ctx,W,H,u,tm,703,34,function(x,y){ return y>0.78?0.3:1; });
  } };
/* 2. paper-cut goat in a scalloped medallion */
BDAY_SCENES.cnyGoat={ animated:true, file:"cnyGoat", bgColor:"#8a0f18",
  fx:function(ctx,W,H,u,tm){
    /* a slow warm light turning around the medallion */
    ctx.save(); ctx.globalCompositeOperation="lighter";
    var a=tm*0.55; glow(ctx,(500+Math.cos(a)*385)*u,(790+Math.sin(a)*385)*u,90*u,"rgba(255,226,150,1)",0.45);
    ctx.restore();
    bdGlints(ctx,u,tm,711,14,60,330,940,1340,"rgba(255,238,190,1)",20);
    bdGlints(ctx,u,tm,712,6,330,560,700,960,"rgba(214,160,60,1)",14);
    cnyGlitter(ctx,W,H,u,tm,713,26,function(x,y){ var dx=x-0.5, dy=(y-0.564)*1.4; return dx*dx+dy*dy<0.15?0:1; });
  } };
/* 3. gold 福 on a red diamond: shine sweeps across, gold falls */
BDAY_SCENES.cnyFu={ animated:true, file:"cnyFu", bgColor:"#6a0910",
  fx:function(ctx,W,H,u,tm){
    nyLayer(ctx,W,H,"cnyFuMark");
    cnyShine(ctx,W,H,u,"cnyFuMark",(tm%3.8)/1.5);
    glow(ctx,500*u,600*u,430*u,"rgba(255,200,120,1)",0.07+0.05*Math.sin(tm*1.6));
    bdGlints(ctx,u,tm,721,18,80,200,920,1060,"rgba(255,240,200,1)",18);
    cnyGlitter(ctx,W,H,u,tm,723,40);
  } };
/* 4. ink plum branch, red sun, seal: petals drift down */
BDAY_SCENES.cnyPlum={ animated:true, file:"cnyPlum", bgColor:"#f8efdf",
  fx:function(ctx,W,H,u,tm){
    cnyPetals(ctx,W,H,u,tm,731,22,0.9,function(x,y){ return (y>0.5&&y<0.66&&x>0.12&&x<0.88)?0.35:1; });
    bdGlints(ctx,u,tm,732,8,90,40,860,520,"rgba(222,170,80,1)",14);
  } };
/* 5. spring night: red & gold fireworks over pagoda roofs, lantern string flickers */
var CNY_STRING=null;
BDAY_SCENES.cnyNight={ animated:true, file:"cnyNight", bgColor:"#120818",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.beginPath(); ctx.rect(0,0,W,960*u); ctx.clip();
    nyFireworks(ctx,W,H,u,tm,{ seed:741, n:5, P:3.3, x0:0.12, x1:0.88, y0:0.2, y1:0.45, launchY:1000, rmin:110, rmax:210, cols:CNY_FIRE,
      hush:function(x,y){ return y<0.24?0.55:1; } });
    ctx.restore();
    if (!CNY_STRING){ CNY_STRING=[]; for (var i=0;i<9;i++){ var t=(i+0.5)/9, q=1-t;
      CNY_STRING.push([q*q*q*-20+3*q*q*t*300+3*q*t*t*700+t*t*t*1020, q*q*q*1120+3*q*q*t*1230+3*q*t*t*1230+t*t*t*1120+26]); } }
    ctx.save(); ctx.globalCompositeOperation="lighter";
    CNY_STRING.forEach(function(p,k){
      var f=0.55+0.45*Math.sin(tm*5+k*1.9)*Math.sin(tm*2.3+k);
      glow(ctx,p[0]*u,p[1]*u,70*u,"rgba(255,120,60,1)",0.25+0.2*f);
    });
    ctx.restore();
  } };
/* 6. red packet: medallion glows, coins tumble down past it */
BDAY_SCENES.cnyPacket={ animated:true, file:"cnyPacket", bgColor:"#f6e3c8",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.globalCompositeOperation="lighter";
    glow(ctx,500*u,660*u,150*u,"rgba(255,214,120,1)",0.18+0.14*Math.sin(tm*2));
    ctx.restore();
    var r=mulberry(751), i;
    for (i=0;i<9;i++){
      var x=(0.08+r()*0.84)*W, sp=0.09+r()*0.06, ph=r(), rad=(16+r()*14)*u, y=((ph+tm*sp)%1.15-0.08)*H;
      if (x>270*u&&x<730*u&&y>400*u&&y<1120*u) continue; /* stays clear of the packet */
      cnyCoin(ctx,x,y,rad,Math.cos(tm*(2+r()*2)+ph*6),0.95);
    }
    bdGlints(ctx,u,tm,752,12,300,420,700,1100,"rgba(255,236,170,1)",18);
  } };

/* ---- v1.11: more goats — gold line ram, gold flower ram, flowing red ram, gold 2027, ink wash, watercolour sheep, gold line head ---- */
/* gold line ram walking on red: lines drawn live so a shine can run along them */
BDAY_SCENES.cnyGoldRam={ animated:true, file:"cnyGoldRam", bgColor:"#6a0810",
  fx:function(ctx,W,H,u,tm){
    nyLayer(ctx,W,H,"cnyGoldRamLines");
    cnyShine(ctx,W,H,u,"cnyGoldRamLines",(tm%4.0)/1.7);
    bdGlints(ctx,u,tm,801,16,60,300,940,1300,"rgba(255,236,180,1)",18);
    cnyGlitter(ctx,W,H,u,tm,802,26);
  } };
/* gold ram silhouette patterned with flowers, paper chrysanthemums behind */
BDAY_SCENES.cnyGoldFlower={ animated:true, file:"cnyGoldFlower", bgColor:"#8a0f18",
  fx:function(ctx,W,H,u,tm){
    cnyShine(ctx,W,H,u,"cnyGoldFlowerGoat",(tm%3.8)/1.6);
    bdGlints(ctx,u,tm,811,10,260,480,860,1060,"rgba(255,246,214,1)",18);
    cnyGlitter(ctx,W,H,u,tm,812,30);
  } };
/* flowing red ram head: silk ribbons ripple, warm light drifts */
BDAY_SCENES.cnyRedFlow={ animated:true, file:"cnyRedFlow", bgColor:"#ffeadb",
  fx:function(ctx,W,H,u,tm){
    ctx.save(); ctx.lineCap="round";
    for (var k=0;k<4;k++){
      ctx.strokeStyle=k%2?"rgba(255,236,200,0.55)":"rgba(255,255,255,0.45)"; ctx.lineWidth=(3-k*0.4)*u;
      ctx.beginPath();
      for (var x=-20;x<=1020;x+=20){
        var y=1080+k*55+42*Math.sin(x/170+tm*0.9+k*1.3)+10*Math.sin(x/60-tm*1.7);
        if (x===-20) ctx.moveTo(x*u,y*u); else ctx.lineTo(x*u,y*u);
      }
      ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation="lighter";
    glow(ctx,(640+Math.sin(tm*0.5)*60)*u,(560+Math.cos(tm*0.4)*40)*u,300*u,"rgba(255,170,120,1)",0.10);
    ctx.restore();
    cnyPetals(ctx,W,H,u,tm,821,10,0.8);
    bdGlints(ctx,u,tm,822,8,560,380,940,860,"rgba(255,255,255,1)",16);
  } };
/* brush-gold 2027 with a little gold ram on the zero */
BDAY_SCENES.cny2027={ animated:true, file:"cny2027", bgColor:"#7a0b14",
  fx:function(ctx,W,H,u,tm){
    nyFireworks(ctx,W,H,u,tm,{ seed:831, n:3, P:3.8, x0:0.15, x1:0.85, y0:0.2, y1:0.3, rmin:90, rmax:150, cols:CNY_GOLD, willow:true,
      hush:function(){ return 0.75; } });
    cnyShine(ctx,W,H,u,"cny2027Gold",(tm%4.0)/1.6);
    bdGlints(ctx,u,tm,832,14,150,560,860,1180,"rgba(255,246,214,1)",18);
    cnyGlitter(ctx,W,H,u,tm,833,34);
  } };
/* ink wash: mist drifts across, a few red plum petals */
BDAY_SCENES.cnyInk={ animated:true, file:"cnyInk", bgColor:"#f3ecdd",
  fx:function(ctx,W,H,u,tm){
    for (var k=0;k<3;k++){
      var y=(760+k*170)*u, x=((tm*(14+k*6)+k*380)%1600-300)*u;
      var g=ctx.createRadialGradient(x,y,10*u,x,y,320*u);
      g.addColorStop(0,"rgba(250,247,238,0.55)"); g.addColorStop(1,"rgba(250,247,238,0)");
      ctx.save(); ctx.translate(x,y); ctx.scale(1,0.28); ctx.translate(-x,-y);
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,320*u,0,Math.PI*2); ctx.fill(); ctx.restore();
    }
    cnyPetals(ctx,W,H,u,tm,771,8,0.8);
  } };
/* watercolour sheep: clouds drift, the bell glints, petals flutter */
BDAY_SCENES.cnyWoolly={ animated:true, file:"cnyWoolly", bgColor:"#fbf2e6",
  fx:function(ctx,W,H,u,tm){
    [[0.0,330,1.0,9],[0.45,470,0.75,13],[0.8,250,0.6,7]].forEach(function(c){
      var x=((c[0]+tm*c[3]/1400)%1.3-0.15)*W, y=c[1]*u, s=c[2]*u;
      ctx.save(); ctx.globalAlpha=0.75; ctx.fillStyle="#ffffff";
      ctx.beginPath(); ctx.arc(x,y,48*s,0,Math.PI*2); ctx.arc(x+58*s,y-18*s,62*s,0,Math.PI*2); ctx.arc(x+124*s,y+4*s,44*s,0,Math.PI*2); ctx.fill();
      ctx.restore();
    });
    var a=Math.max(0,Math.sin(tm*2.2)); sparkle(ctx,318*u,962*u,(10+18*a*a)*u,"#ffffff",0.4+0.6*a*a);
    cnyPetals(ctx,W,H,u,tm,781,10,0.85,function(x,y){ return y<0.5?0.4:1; });
  } };
/* gold line-art goat head: lines drawn live so a shine can sweep along them */
BDAY_SCENES.cnyGoldGoat={ animated:true, file:"cnyGoldGoat", bgColor:"#0b1230",
  fx:function(ctx,W,H,u,tm){
    nyLayer(ctx,W,H,"cnyGoldLines");
    cnyShine(ctx,W,H,u,"cnyGoldLines",(tm%4.2)/1.8);
    var e=Math.max(0,Math.sin(tm*1.7)); e=e*e*e;
    sparkle(ctx,424*u,692*u,(8+22*e)*u,"#fff3cf",0.3+0.7*e); sparkle(ctx,576*u,692*u,(8+22*e)*u,"#fff3cf",0.3+0.7*e);
    bdGlints(ctx,u,tm,791,22,60,60,940,1340,"rgba(255,240,200,1)",16);
  } };

/* ---- winter solstice scenes: steam over the bowl plus one live touch each ---- */
function dzSteam(ctx,u,tm,x,y,k){
  ctx.save(); ctx.filter="none";
  [[-150,0.2],[10,2.1],[165,4.0]].forEach(function(s){ ctx.globalAlpha=k; tySteam(ctx,x+s[0]*u,y,u,tm,s[1]); });
  ctx.restore();
}
BDAY_SCENES.dzFamily={ animated:true, file:"dzFamily", bgColor:"#fdeccb",
  fx:function(ctx,W,H,u,tm){
    dzSteam(ctx,u,tm,500*u,1175*u,0.95);
    /* snow falls outside the window only, clear of every face */
    var r=mulberry(1731), i;
    ctx.save(); ctx.fillStyle="#ffffff";
    for (i=0;i<22;i++){
      var fx=0.385+0.225*r(), p=(r()+tm*(0.05+r()*0.05))%1, fr=1.8+r()*2.6;
      ctx.globalAlpha=0.9*Math.min(1,p*8,(1-p)*8);
      circ(ctx,(fx+Math.sin(tm*0.8+i)*0.004)*W,(0.462+0.088*p)*H,fr*u);
    }
    ctx.restore();
  } };
BDAY_SCENES.dzRed={ animated:true, file:"dzRed", bgColor:"#6a0a10",
  fx:function(ctx,W,H,u,tm){
    dzSteam(ctx,u,tm,500*u,1010*u,0.8);
    cnyGlitter(ctx,W,H,u,tm,1701,30,function(x,y){ return y>0.66?0:0.8; });
    bdGlints(ctx,u,tm,1702,9,60,680,940,940,"rgba(255,226,150,1)",15);
  } };
BDAY_SCENES.dzNight={ animated:true, file:"dzNight", bgColor:"#12284f",
  fx:function(ctx,W,H,u,tm){
    dzSteam(ctx,u,tm,500*u,1010*u,0.8);
    var r=mulberry(1711), i;
    for (i=0;i<70;i++){
      var x0=r(), y0=r(), sp=0.03+r()*0.05, ph=r()*6.28, sz=1.6+r()*3.6;
      ctx.globalAlpha=0.35+r()*0.5; ctx.fillStyle="#ffffff";
      circ(ctx,((x0+Math.sin(tm*0.7+ph)*0.018+1)%1)*W,((y0+tm*sp)%1.04-0.02)*H,sz*u);
    }
    ctx.globalAlpha=1;
  } };
BDAY_SCENES.dzTable={ animated:true, file:"dzTable", bgColor:"#f3dfbf",
  fx:function(ctx,W,H,u,tm){
    dzSteam(ctx,u,tm,500*u,1080*u,0.7);
    cnyPetals(ctx,W,H,u,tm,1721,9,0.75,function(x,y){ return (y<0.42&&x>0.1&&x<0.9)?0.12:1; });
  } };

/* cover decorations (step 3 checkboxes) */
function drawCnyDecorations(ctx,W,H,u){
  if (state.deco.clouds){
    [[60,H/u-120,0.9,1],[W/u-60,H/u-130,0.85,-1],[90,170,0.6,1],[W/u-90,190,0.55,-1]].forEach(function(c){
      cnyCloud(ctx,c[0]*u,c[1]*u,c[2]*u,c[3]);
    });
  }
  if (state.deco.plum){
    cnySprig(ctx,40*u,H-60*u,u,1,-0.5);
    cnySprig(ctx,W-40*u,150*u,u,-1,0.5);
  }
  if (state.deco.coins){
    var r=mulberry(4747);
    for (var i=0;i<10;i++){ var x=(r()<0.5?0.03+r()*0.14:0.83+r()*0.14)*W, y=(0.2+r()*0.75)*H; cnyCoin(ctx,x,y,(14+r()*12)*u,0.4+r()*0.6,0.95); }
  }
  if (state.deco.lanterns){
    cnyLantern(ctx,110*u,0,90*u,46*u,u,0,COVER_T,0.3,false);
    cnyLantern(ctx,W-110*u,0,120*u,46*u,u,0,COVER_T,1.4,false);
  }
}
function cnyCloud(ctx,x,y,s,flip){
  ctx.save(); ctx.translate(x,y); ctx.scale(s*flip,s);
  var g=ctx.createLinearGradient(0,-50,0,30); g.addColorStop(0,"#fff0b8"); g.addColorStop(0.5,"#f2c55c"); g.addColorStop(1,"#c98a24");
  ctx.fillStyle=g; ctx.shadowColor="rgba(40,0,0,0.35)"; ctx.shadowBlur=8; ctx.shadowOffsetY=4;
  ctx.beginPath(); ctx.arc(0,0,30,0,Math.PI*2); ctx.arc(42,-14,36,0,Math.PI*2); ctx.arc(88,2,28,0,Math.PI*2); ctx.fill();
  ctx.fillRect(-10,0,110,30);
  ctx.restore();
}
/* a short ink twig with three blossoms */
function cnySprig(ctx,x,y,u,flip,rot){
  ctx.save(); ctx.translate(x,y); ctx.scale(flip,1); ctx.rotate(rot);
  ctx.strokeStyle="#3b2a22"; ctx.lineCap="round";
  ctx.lineWidth=9*u; ctx.beginPath(); ctx.moveTo(0,0); ctx.quadraticCurveTo(70*u,-10*u,150*u,10*u); ctx.stroke();
  ctx.lineWidth=5*u; ctx.beginPath(); ctx.moveTo(80*u,-2*u); ctx.quadraticCurveTo(110*u,-40*u,150*u,-55*u); ctx.stroke();
  [[150,10,22],[118,-38,18],[60,-4,16],[160,-56,12]].forEach(function(b,k){ cnyBlossom(ctx,b[0]*u,b[1]*u,b[2]*u,["#d9344a","#e2536a","#c42239","#ec7a8c"][k]); });
  ctx.restore();
}
function cnyBlossom(ctx,x,y,r,col){
  ctx.save(); ctx.translate(x,y); ctx.fillStyle=col;
  for (var i=0;i<5;i++){ var a=i/5*Math.PI*2; circ(ctx,Math.cos(a-Math.PI/2)*r*0.55,Math.sin(a-Math.PI/2)*r*0.55,r*0.5); }
  ctx.fillStyle="#f8d36a"; circ(ctx,0,0,r*0.22);
  ctx.restore();
}
/* inner page: a lantern pair above the photo ring, plum sprig lower right */
function drawCnyInnerDecor(ctx,W,H,u,s){
  cnyLantern(ctx,s.x+40*u,s.y-70*u,30*u,34*u,u,0,0,0.5,false);
  cnyLantern(ctx,s.x+s.w-40*u,s.y-70*u,30*u,34*u,u,0,0,1.2,false);
  cnySprig(ctx,s.x+s.w-80*u,s.y+s.h-20*u,u*0.85,1,-0.4);
  cnyBlossom(ctx,s.x+30*u,s.y+s.h-40*u,20*u,"#d9344a");
}
/* inner page effect: two little lanterns swing in the side margins */
function drawFxLanterns(ctx,W,H,u,t){
  cnyLantern(ctx,72*u,40*u,60*u+Math.sin(t*0.7)*4*u,30*u,u,Math.sin(t*1.2)*0.08,t,0.2,false);
  cnyLantern(ctx,W-72*u,40*u,110*u,30*u,u,Math.sin(t*1.2+1.4)*0.08,t,1.9,false);
}

/* ================= birthday decorations / inner page ================= */
function drawBdayDecorations(ctx,W,H,u){
  if (state.deco.bunting) bdBunting(ctx,-10*u,W+10*u,18*u,26*u,u,2,["#ff5d8f","#ffd166","#4cc9f0","#06d6a0","#b388eb"],0.8);
  if (state.deco.confetti) bdConfettiField(ctx,W,H,u,4545,90,BD_PARTY,0,1,0.9);
}
/* inner page corners: mini bunting across the top, confetti in the corners,
   a balloon trio beside the photo ring */
function drawBdayInnerDecor(ctx,W,H,u,s,tpl){
  bdBunting(ctx,70*u,W-70*u,62*u,10*u,u,1,["#ff8fab","#ffd166","#7ad1ff","#7ee0b8","#c5a3ff"],0.55);
  bdConfettiField(ctx,W*0.22,H,u,61,16,BD_PARTY,0.86,0.96,0.85);
  ctx.save(); ctx.translate(W*0.78,0); bdConfettiField(ctx,W*0.22,H,u,62,16,BD_PARTY,0.86,0.96,0.85); ctx.restore();
  var bx=s.x+s.w-20*u, by=s.y+s.h-150*u;
  bdBalloon(ctx,bx+10*u,by-40*u,38*u,BD_BALLOON[0],u,[bx+30*u,by+110*u]);
  bdBalloon(ctx,bx+70*u,by-10*u,34*u,BD_BALLOON[1],u,[bx+30*u,by+110*u]);
  bdBalloon(ctx,bx+40*u,by+30*u,32*u,BD_BALLOON[2],u,[bx+30*u,by+110*u]);
  bow(ctx,W/2,s.y-22*u,0.72*u,"#ff5d8f","#b3124a");
}
/* age badge on the cover: a rosette under the title, or the big gold ring
   in the middle of the confetti cover */
function drawAgeBadge(ctx,W,H,u,tpl,ornY){
  var age=(state.age||"").replace(/[^0-9]/g,"").slice(0,3);
  if (!age) return;
  ctx.save();
  ctx.textAlign="center"; ctx.textBaseline="middle";
  if (tpl.ageSpot==="ring"){
    ctx.font="600 "+((age.length>2?200:260)*u)+"px 'Cormorant Garamond','Noto Serif TC',serif";
    ctx.fillStyle="#fff1c1"; ctx.shadowColor="rgba(255,200,90,0.8)"; ctx.shadowBlur=30*u;
    ctx.fillText(age,W/2,740*u);
    ctx.shadowBlur=0;
    ctx.font=bodyFont(40*u,900); ctx.fillStyle="#e9c46a";
    ctx.fillText(tr("ageUnitRing"),W/2,900*u);
    ctx.restore(); return;
  }
  var cx=tpl.ageX?tpl.ageX*W:W/2, cy=tpl.ageY?tpl.ageY*H:ornY+92*u, r=64*u, i;
  ctx.shadowColor="rgba(0,0,0,0.28)"; ctx.shadowBlur=16*u; ctx.shadowOffsetY=6*u;
  ctx.fillStyle=tpl.accent;
  ctx.beginPath();
  for (i=0;i<=40;i++){ var a=i/40*Math.PI*2, rad=i%2?r*1.08:r*1.2; ctx.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad); }
  ctx.closePath(); ctx.fill();
  ctx.shadowColor="transparent";
  ctx.fillStyle="#ffffff"; circ(ctx,cx,cy,r*0.92);
  ctx.strokeStyle=tpl.accent; ctx.lineWidth=3*u; ctx.beginPath(); ctx.arc(cx,cy,r*0.8,0,Math.PI*2); ctx.stroke();
  ctx.fillStyle=tpl.accent;
  ctx.font="700 "+((age.length>2?46:58)*u)+"px 'Cormorant Garamond','Noto Serif TC',serif";
  ctx.fillText(age,cx,cy-8*u);
  ctx.font=bodyFont(tr("ageUnit").length>2?15*u:20*u,900); ctx.fillText(tr("ageUnit"),cx,cy+32*u);
  ctx.restore();
}

/* ================= birthday sample illustration (inner page placeholder) ================= */
function makeBdaySample(){
  var c=document.createElement("canvas"); c.width=1200; c.height=1050;
  var x=c.getContext("2d"), u=1.2, rnd=mulberry(12), i, g;
  g=x.createLinearGradient(0,0,0,1050);
  g.addColorStop(0,"#fde4ec"); g.addColorStop(0.7,"#fbeef3"); g.addColorStop(1,"#f6d7e2");
  x.fillStyle=g; x.fillRect(0,0,1200,1050);
  /* wall stripes */
  x.fillStyle="rgba(255,255,255,0.45)";
  for (i=0;i<16;i++) x.fillRect(i*80,0,34,780);
  bdBunting(x,-20,1220,40,50,1,0,["#ff5d8f","#ffd166","#4cc9f0","#06d6a0","#b388eb"],1.2);
  /* table */
  x.fillStyle="#ffffff"; x.fillRect(0,780,1200,270);
  x.fillStyle="#f3c3d2";
  for (i=0;i<15;i++){ x.beginPath(); x.arc(i*86+43,780,43,0,Math.PI); x.fill(); }
  /* balloons */
  bdBalloon(x,150,300,88,BD_BALLOON[0],1,[200,800]);
  bdBalloon(x,270,230,76,BD_BALLOON[2],1,[200,800]);
  bdBalloon(x,200,450,70,BD_BALLOON[1],1,[200,800]);
  bdBalloon(x,1040,280,90,BD_BALLOON[3],1,[990,800]);
  bdBalloon(x,920,210,72,BD_BALLOON[4],1,[990,800]);
  bdBalloon(x,990,440,70,BD_BALLOON[5],1,[990,800]);
  /* cake */
  glow(x,600,420,360,"rgba(255,200,110,0.9)",0.25);
  x.fillStyle="#e9dccf"; x.beginPath(); x.ellipse(600,800,300,34,0,0,Math.PI*2); x.fill();
  bdTier(x,600,560,480,240,"#f6b7c9","#d98aa3","#fff7f0",1,81);
  [-150,-50,50,150].forEach(function(dx,k){ bdCandle(x,600+dx,560,120,22,["#7ad1ff","#ffd166","#b388eb","#7ee0b8"][k],1); });
  gift(x,240,700,130,100,"#4cc9f0","#fff6d6");
  gift(x,860,690,140,110,"#ffd166","#ff5d8f");
  bdCupcake(x,410,800,0.7,1,"#fff4f8","#7b5cd6");
  bdCupcake(x,800,800,0.7,1,"#fff1c1","#2bb3a3");
  bdConfettiField(x,1200,1050,1,99,90,BD_PARTY,0.05,0.98,0.8);
  return c;
}

/* ================= birthday inner effect: falling confetti ================= */
var FX_CONFETTI=[];
(function(){
  var rnd=mulberry(20261216), i;
  for (i=0;i<64;i++){
    var edge=rnd()<0.6;
    FX_CONFETTI.push({
      x: edge ? (rnd()<0.5 ? rnd()*0.14 : 0.86+rnd()*0.14) : 0.08+rnd()*0.84,
      y: rnd(), w: 8+rnd()*8, h: 4+rnd()*4,
      speed: 0.035+rnd()*0.045, sway: 0.8+rnd()*1.4, spin: 1.5+rnd()*3,
      phase: rnd()*Math.PI*2, col: BD_PARTY[i%BD_PARTY.length]
    });
  }
})();
function drawFxConfetti(ctx,W,H,u,t){
  FX_CONFETTI.forEach(function(p){
    var y=(((p.y+t*p.speed)%1.08)-0.04)*H;
    var x=(p.x+Math.sin(t*p.sway+p.phase)*0.018)*W;
    var centre=(x>W*0.15&&x<W*0.85&&y>H*0.06&&y<H*0.94)?0.5:1;
    ctx.save(); ctx.translate(x,y); ctx.rotate(t*p.spin+p.phase);
    ctx.scale(1,Math.cos(t*p.spin*1.3+p.phase));
    ctx.globalAlpha=0.85*centre; ctx.fillStyle=p.col;
    ctx.fillRect(-p.w/2*u,-p.h/2*u,p.w*u,p.h*u);
    ctx.restore();
  });
}

/* ================= sample illustration ================= */
var sampleImg=null;
function makeSample(){
  var c=document.createElement("canvas"); c.width=1200; c.height=1050;
  var x=c.getContext("2d"), rnd=mulberry(9), i, g;
  /* warm room */
  g=x.createLinearGradient(0,0,0,1050);
  g.addColorStop(0,"#7a4a34"); g.addColorStop(0.65,"#96603f"); g.addColorStop(1,"#6e4230");
  x.fillStyle=g; x.fillRect(0,0,1200,1050);
  x.fillStyle="#5a3418"; x.fillRect(0,830,1200,220);
  x.strokeStyle="rgba(0,0,0,0.25)"; x.lineWidth=3;
  for (i=0;i<6;i++){ x.beginPath(); x.moveTo(0,868+i*36); x.lineTo(1200,868+i*36); x.stroke(); }
  /* rug */
  x.fillStyle="#8c2434";
  x.beginPath(); x.ellipse(600,955,470,86,0,0,Math.PI*2); x.fill();
  x.strokeStyle="#e3b94e"; x.lineWidth=5;
  x.beginPath(); x.ellipse(600,955,425,70,0,0,Math.PI*2); x.stroke();
  /* window with snowy night */
  x.fillStyle="#3d2417"; x.fillRect(96,96,430,560);
  g=x.createLinearGradient(0,110,0,640);
  g.addColorStop(0,"#0d2a52"); g.addColorStop(1,"#4a7cae");
  x.fillStyle=g; x.fillRect(116,116,390,520);
  x.fillStyle="#fff";
  for (i=0;i<70;i++){ x.globalAlpha=0.35+rnd()*0.65; circ(x,126+rnd()*370,126+rnd()*420,1.6+rnd()*2.6); }
  x.globalAlpha=1;
  moon(x,420,205,40,1);
  x.fillStyle="#eaf3ff";
  x.beginPath(); x.moveTo(116,636); x.quadraticCurveTo(280,540,420,590);
  x.quadraticCurveTo(480,612,506,596); x.lineTo(506,636); x.closePath(); x.fill();
  pine(x,185,622,210,"#123a4a",true);
  pine(x,455,628,165,"#16324f",true);
  house(x,255,632,150,120,"#8a5a44","#5d1420",0.85,99);
  x.strokeStyle="#3d2417"; x.lineWidth=14;
  x.beginPath(); x.moveTo(311,116); x.lineTo(311,636); x.moveTo(116,376); x.lineTo(506,376); x.stroke();
  x.fillStyle="#a31621"; x.fillRect(78,78,466,26);
  wreathRing(x,311,300,64,0.9,123);
  bow(x,311,366,0.72);
  /* fireplace right */
  x.fillStyle="#6e3a2e"; x.fillRect(880,470,290,380);
  x.strokeStyle="rgba(0,0,0,0.3)"; x.lineWidth=3;
  for (i=1;i<8;i++){ x.beginPath(); x.moveTo(880,470+i*48); x.lineTo(1170,470+i*48); x.stroke(); }
  x.fillStyle="#4a2c14"; x.fillRect(862,438,326,36);
  garlandSwag(x,886,1164,486,34,0.9,131);
  x.fillStyle="#1c0d08"; rr(x,945,585,165,265,78); x.fill();
  glow(x,1027,790,190,"#ff9a3c",0.8);
  for (i=0;i<8;i++){
    var fx=1027+(rnd()-0.5)*105, fh=85+rnd()*95;
    x.fillStyle=["#ff7b2e","#ffa53c","#ffd166"][i%3]; x.globalAlpha=0.9;
    x.beginPath(); x.moveTo(fx-19,838);
    x.quadraticCurveTo(fx-22,838-fh*0.55,fx,838-fh);
    x.quadraticCurveTo(fx+22,838-fh*0.55,fx+19,838);
    x.closePath(); x.fill();
  }
  x.globalAlpha=1;
  x.fillStyle="#2e1a0e"; x.fillRect(945,828,168,26);
  /* stockings */
  [930,1120].forEach(function(sx,idx){
    x.fillStyle=idx?"#14532d":"#a31621";
    x.beginPath();
    x.moveTo(sx-22,520); x.lineTo(sx+22,520); x.lineTo(sx+22,592);
    x.quadraticCurveTo(sx+54,608,sx+46,636);
    x.quadraticCurveTo(sx+38,658,sx+4,648);
    x.lineTo(sx-22,638); x.closePath(); x.fill();
    x.fillStyle="#fdf3d8"; x.fillRect(sx-24,504,48,20);
  });
  /* big tree centre-left */
  decoratedTree(x,665,905,760,909);
  gift(x,505,845,118,88,"#a31621","#e3b94e");
  gift(x,640,862,104,74,"#1d3a6e","#fdf3d8");
  gift(x,760,848,96,70,"#14532d","#ffd166");
  gift(x,150,862,110,78,"#7a1f2b","#fdf3d8");
  /* cat on rug */
  x.fillStyle="#2b2b30";
  x.beginPath(); x.ellipse(355,948,74,34,0,0,Math.PI*2); x.fill();
  circ(x,292,922,30);
  x.beginPath(); x.moveTo(272,902); x.lineTo(266,872); x.lineTo(290,890); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(300,894); x.lineTo(308,864); x.lineTo(322,890); x.closePath(); x.fill();
  x.strokeStyle="#2b2b30"; x.lineWidth=15; x.lineCap="round";
  x.beginPath(); x.moveTo(424,940); x.quadraticCurveTo(486,918,478,862); x.stroke();
  x.fillStyle="#ffd166"; circ(x,283,920,4); circ(x,301,920,4);
  x.fillStyle="#a31621"; x.fillRect(272,942,42,11);
  /* string lights across top */
  var cols=["#ffd166","#ef476f","#8ecae6","#95d5b2","#ffb703"];
  x.strokeStyle="rgba(30,18,10,0.85)"; x.lineWidth=3.4;
  x.beginPath(); x.moveTo(-10,26); x.quadraticCurveTo(600,150,1210,26); x.stroke();
  for (i=1;i<17;i++){
    var t=i/17, bx=1200*t, by=(1-t)*(1-t)*26+2*(1-t)*t*150+t*t*26;
    glow(x,bx,by+20,34,cols[i%5],0.65);
    x.fillStyle=cols[i%5]; circ(x,bx,by+20,9);
    x.fillStyle="#2b1a0c"; x.fillRect(bx-4,by,8,11);
  }
  sampleImg=c;
}

/* ================= two-page card layout ================= */
var PAGE_W=1000, PAGE_H=1400;
function innerSlot(W,H){
  var u=Math.min(W,H)/1000;
  /* big circular photo frame — the photo is the hero of the inner page */
  return {x:150*u,y:104*u,w:700*u,h:700*u,shape:"circle"};
}
function slotPhoto(){
  if (state.photos.length){
    var p=state.photos[0];
    if (p.video && p.img.readyState<2) return null;
    return p.img;
  }
  return sampleImg;
}
function mainVideo(){ return state.photos.length && state.photos[0].video ? state.photos[0].img : null; }
/* Only the main clip plays, and only while the inside page is showing. */
function syncVideos(){
  state.photos.forEach(function(p,idx){
    if (!p.video) return;
    var shouldPlay = idx===0 && state.page==="inner" && !document.hidden;
    if (recording) return;
    if (shouldPlay){ if (p.img.paused){ var pr=p.img.play(); if (pr && pr.catch) pr.catch(function(){}); } }
    else if (!p.img.paused) p.img.pause();
  });
}
function clipSlot(ctx,s){
  ctx.beginPath();
  ctx.arc(s.x+s.w/2,s.y+s.h/2,s.w/2,0,Math.PI*2);
  ctx.clip();
}
function circlePath(ctx,s,pad){
  ctx.beginPath();
  ctx.arc(s.x+s.w/2,s.y+s.h/2,s.w/2+pad,0,Math.PI*2);
}
function drawSlotPhoto(ctx,s){
  var img=slotPhoto(), t=state.transforms[0]||freshT();
  ctx.save();
  clipSlot(ctx,s);
  ctx.fillStyle="#e9e2cf"; ctx.fillRect(s.x,s.y,s.w,s.h);
  if (img){
    var iw=img.videoWidth||img.naturalWidth||img.width, ih=img.videoHeight||img.naturalHeight||img.height;
    var swapped=(Math.round(t.rot/90)%2!==0);
    var ew=swapped?ih:iw, eh=swapped?iw:ih;
    var sc=Math.max(s.w/ew,s.h/eh)*t.zoom;
    ctx.translate(s.x+s.w/2+t.ox*s.w, s.y+s.h/2+t.oy*s.h);
    ctx.rotate(t.rot*Math.PI/180);
    ctx.drawImage(img,-iw*sc/2,-ih*sc/2,iw*sc,ih*sc);
  }
  ctx.restore();
}
function fitHeadline(ctx,text,maxW,baseSize,u){
  var size=baseSize;
  ctx.font=headlineFont(size);
  while (ctx.measureText(text).width>maxW && size>26*u){ size-=4*u; ctx.font=headlineFont(size); }
  return size;
}
/* "To" line: adds a colon after Chinese, a comma after Latin, unless typed */
function toText(){
  var v=(state.to||"").trim(); if (!v) return "";
  if (/[：:，,。.!！~～…]$/.test(v)) return v;
  return /[\u3400-\u9fff\uf900-\ufaff]$/.test(v)?v+"：":v+",";
}
function wrapText(ctx,text,maxW){
  /* CJK breaks between any two characters; Latin text breaks between words
     (a single word wider than the line still breaks by character). */
  var lines=[], cur="";
  var tokens=text.match(/\n|\s+|[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]|[^\s\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]+/g)||[];
  tokens.forEach(function(tok){
    if (tok==="\n"){ lines.push(cur); cur=""; return; }
    if (/^\s+$/.test(tok)){ if (cur) cur+=" "; return; }
    /* Chinese closing punctuation never starts a line: let it hang */
    if (cur && /^[，。！？、；：）」』》]$/.test(tok)){ cur+=tok; return; }
    if (ctx.measureText(cur+tok).width<=maxW || !cur){
      if (ctx.measureText(tok).width>maxW && !cur){
        tok.split("").forEach(function(ch){
          if (ctx.measureText(cur+ch).width>maxW && cur){ lines.push(cur); cur=ch; } else cur+=ch;
        });
      } else cur+=tok;
    } else { lines.push(cur.replace(/\s+$/,"")); cur=tok; }
  });
  if (cur) lines.push(cur.replace(/\s+$/,""));
  return lines;
}
function ornament(ctx,cx,y,u,color){
  ctx.strokeStyle=color; ctx.lineWidth=2.2*u; ctx.lineCap="round";
  ctx.beginPath(); ctx.moveTo(cx-150*u,y); ctx.lineTo(cx-26*u,y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx+26*u,y); ctx.lineTo(cx+150*u,y); ctx.stroke();
  ctx.save(); ctx.translate(cx,y); ctx.rotate(Math.PI/4);
  ctx.fillStyle=color; ctx.fillRect(-8*u,-8*u,16*u,16*u); ctx.restore();
  ctx.fillStyle=color; circ(ctx,cx-168*u,y,4*u); circ(ctx,cx+168*u,y,4*u);
}

/* ---------- poster cover: every word on the one picture ----------
   Title, ornament, To line, message, sender and signature are fitted
   between the title and poster.bottom, stepping down in size until they
   fit. Group cards keep the messages inside, so there it is title only. */
function posterFont(size){ return "700 "+size+"px 'LXGW WenKai TC','Noto Serif TC',serif"; }
function renderPoster(ctx,W,H,u,tpl,title){
  var P=tpl.poster, group=document.body.classList.contains("gz-mode");
  var msg=group?"":(state.message||"").trim(), sender=group?"":(state.sender||"").trim(), to=group?"":toText();
  var hasSign=!group&&signHasInk(), cx=W/2, bottom=P.bottom*H, ty=P.y*H, g;
  ctx.save();
  ctx.textAlign="center"; ctx.textBaseline="middle";
  if (P.shade){
    g=ctx.createLinearGradient(0,0,0,bottom+110*u);
    g.addColorStop(0,"rgba("+P.shade+",0.30)"); g.addColorStop(0.55,"rgba("+P.shade+",0.62)");
    g.addColorStop(0.8,"rgba("+P.shade+",0.50)"); g.addColorStop(1,"rgba("+P.shade+",0)");
    ctx.fillStyle=g; ctx.fillRect(0,0,W,bottom+110*u);
  }
  /* find the largest layout that fits; a long message shrinks the title too */
  var L=[[46,72],[42,65],[38,58],[34,51],[30,45],[27,40],[25,36]], TS=[1,0.74], i, k, size, top, lines=[], fs, lh, signH=0, fits=false;
  var maxW=W-(msg.length>60?170:230)*u, full=fitHeadline(ctx,title,W-190*u,(state.font==="script"?196:164)*u,u);
  for (k=0;k<TS.length&&!fits;k++){
    size=full*TS[k];
    top=ty+Math.max(size*0.5,50*u)+(k?14:26)*u;
    for (i=k?3:0;i<L.length&&!fits;i++){
      if (!k&&i>4) break;
      fs=L[i][0]*u; lh=L[i][1]*u; signH=hasSign?Math.max(78*u,lh*1.7):0;
      ctx.font=posterFont(fs);
      lines=msg?wrapText(ctx,msg,maxW):[];
      fits=top+(k?48:62)*u+(to?lh:0)+lines.length*lh+(sender?lh*1.1:0)+signH-lh*0.5<=bottom;
    }
  }
  k=size<full?1:0;
  /* title: brushed metal / lacquer gradient */
  ctx.font=headlineFont(size);
  g=ctx.createLinearGradient(0,ty-size*0.55,0,ty+size*0.55);
  g.addColorStop(0,P.grad[0]); g.addColorStop(0.5,P.grad[1]); g.addColorStop(1,P.grad[2]);
  if (!tpl.light){ ctx.shadowColor="rgba(20,0,0,0.55)"; ctx.shadowBlur=22*u; ctx.shadowOffsetY=6*u; }
  ctx.fillStyle=g; ctx.fillText(title,cx,ty);
  ctx.shadowColor="transparent"; ctx.shadowBlur=0; ctx.shadowOffsetY=0;
  ornament(ctx,cx,top,u,tpl.accent);
  top+=(k?48:62)*u;
  if (!fits){
    var room=Math.max(1,Math.floor((bottom+lh*0.5-top-(to?lh:0)-(sender?lh*1.1:0)-signH)/lh));
    if (lines.length>room){ lines=lines.slice(0,room); lines[room-1]=lines[room-1].replace(/.$/,"")+"\u2026"; }
  }
  if (!tpl.light){ ctx.shadowColor="rgba(10,0,0,0.6)"; ctx.shadowBlur=10*u; ctx.shadowOffsetY=2*u; }
  var y=top; ctx.font=posterFont(fs);
  if (to){ ctx.fillStyle=tpl.light?tpl.text:tpl.accent; ctx.fillText(to,cx,y); y+=lh; }
  ctx.fillStyle=tpl.sub;
  lines.forEach(function(line){ ctx.fillText(line,cx,y); y+=lh; });
  if (sender){ y+=lh*0.1; ctx.fillStyle=tpl.light?tpl.text:tpl.accent; ctx.fillText(sender,cx,y); y+=lh; }
  if (hasSign){
    /* dark ink would vanish on a dark scene: use the light text colour there */
    var key=state.signColor;
    if (tpl.light||key==="gold") drawSignature(ctx,cx,y-lh*0.42,380*u,signH,tpl.sub,u);
    else { SIGN_COLORS.poster=tpl.sub; drawSignature(ctx,cx,y-lh*0.42,380*u,signH,tpl.sub,u,null,"poster"); delete SIGN_COLORS.poster; }
  }
  ctx.restore();
}

/* ---------- page 1: cover (scenery + title only) ---------- */
var COVER_TITLE_Y={ wcTree:0.845, pugStocking:0.115, highlandDawn:0.105, penguinsSlope:0.10,
  polarBear:0.10, kittensGift:0.088, moonVillage:0.082, gingerbread:0.105, wcVillage:0.115,
  londonCity:0.11, londonThames:0.105, londonBridge:0.10,
  hongkong:0.125, hokkaido:0.125, tokyo:0.11,
  shanghai:0.125, canada:0.125, australia:0.125, usa:0.115,
  bdNoirCake:0.11, bdFireworks:0.105, bdDisco:0.10, bdWildflowers:0.10, bdInkCat:0.10, bdWreath:0.49,
  bdKitten:0.105, bdShiba:0.11,
  bdPaperCake:0.085, bdFireworksArt:0.10, bdCupcake:0.12, bdPuppy:0.13, bdSunCats:0.115, bdRoses:0.12,
  tyBouquet:0.105, tyWreath:0.505, tyEnvelope:0.15, tyTea:0.12, tyTeacher:0.25, tyBear:0.12,
  tyCitrus:0.475, tyTropical:0.525, tyDog:0.42,
  nyHarbour:0.10, nyRiver:0.10, nyGold:0.13, nyStage:0.10, nySynth:0.115, nyTunnel:0.115, nyClock:0.095, nyNeon:0.115, nyBall:0.565,
  cnyLanterns:0.535, cnyFu:0.835, cnyPacket:0.10, cnyGoat:0.115, cnyPlum:0.575, cnyNight:0.105,
  cnyInk:0.115, cnyWoolly:0.135, cnyGoldGoat:0.115,
  cnyGoldRam:0.105, cnyGoldFlower:0.10, cnyRedFlow:0.105, cny2027:0.10,
  annRoseHeart:0.50, annRings:0.12, annToast:0.115, annMoon:0.105, annBalloon:0.11, annUmbrella:0.115,
  annLovebirds:0.12, annGoldLeaf:0.42, annTree:0.905 };
function renderCover(ctx,W,H,tm){
  var tpl=tplDef(), u=Math.min(W,H)/1000;
  COVER_T=(tm===undefined||tm===null)?(tpl.stillT||1.6):tm;
  ctx.clearRect(0,0,W,H);
  drawScene(ctx,W,H,tpl.scene);
  drawDecorations(ctx,W,H);
  var title=(state.headline||"").trim()||t("defaultHeadline");
  if (tpl.poster){ renderPoster(ctx,W,H,u,tpl,title); return; }
  var ty=H*(COVER_TITLE_Y[tpl.scene]||0.315);
  /* Tokyo: tower owns the right side, so the title stacks at top-left.
     Moon village: the giant moon owns the top-right, title sits top-left. */
  var isTokyo=tpl.scene==="tokyo";
  var isMoonVillage=tpl.scene==="moonVillage";
  var stackTitle=isTokyo;
  var stackW=isTokyo?452*u:560*u;
  var titleX=isTokyo?62*u:(isMoonVillage?320*u:W/2);
  if (!tpl.light){
    var shadeX=isTokyo?292*u:(isMoonVillage?320*u:W/2), shadeY=stackTitle?ty+56*u:ty;
    var g=ctx.createRadialGradient(shadeX,shadeY,10*u,shadeX,shadeY,430*u);
    var dark = tpl.scene==="australia" ? "9,80,110" : (tpl.scene==="hokkaido" ? "255,255,255" : "4,18,32");
    g.addColorStop(0,"rgba("+dark+",0.52)");
    g.addColorStop(0.65,"rgba("+dark+",0.30)");
    g.addColorStop(1,"rgba("+dark+",0)");
    ctx.save(); ctx.translate(shadeX,shadeY); ctx.scale(1,0.52); ctx.translate(-shadeX,-shadeY);
    ctx.fillStyle=g; ctx.fillRect(0,shadeY-440*u,W,880*u); ctx.restore();
  }
  ctx.textAlign=isTokyo?"left":"center"; ctx.textBaseline="middle";
  var lines=[title], size;
  if (stackTitle){
    size=(isMoonVillage?122:(state.font==="script"?150:132))*u;
    while (size>52*u){
      ctx.font=headlineFont(size);
      var words=title.split(/\s+/), wrapped=[], curLine="";
      if (words.length>1){
        words.forEach(function(word){
          var trial=curLine?curLine+" "+word:word;
          if (ctx.measureText(trial).width<=stackW || !curLine) curLine=trial;
          else { wrapped.push(curLine); curLine=word; }
        });
        if (curLine) wrapped.push(curLine);
      } else wrapped=wrapText(ctx,title,stackW);
      lines=wrapped;
      var widest=0;
      lines.forEach(function(line){ widest=Math.max(widest,ctx.measureText(line).width); });
      if (lines.length<=2 && widest<=stackW) break;
      size-=6*u;
    }
    ctx.font=headlineFont(size);
  } else {
    size=fitHeadline(ctx,title,tpl.titleW?tpl.titleW*u:(isMoonVillage?584*u:W-210*u),(isMoonVillage?126:(state.font==="script"?150:132))*u,u);
    ctx.font=headlineFont(size);
  }
  ctx.shadowColor=(tpl.light||tpl.scene==="hokkaido")?"rgba(255,255,255,0.85)":"rgba(0,0,0,0.5)"; ctx.shadowBlur=tpl.light?8*u:18*u; ctx.shadowOffsetY=4*u;
  if (tpl.noHalo){ ctx.shadowColor="transparent"; ctx.shadowBlur=0; ctx.shadowOffsetY=0; }
  ctx.fillStyle=tpl.text;
  lines.forEach(function(line,li){ ctx.fillText(line,titleX,ty+li*size*0.94); });
  ctx.shadowColor="transparent"; ctx.shadowBlur=0; ctx.shadowOffsetY=0;
  var ornY=ty+(lines.length-1)*size*0.94+size*0.72;
  if (ornY<H-34*u && !tpl.noOrnament) ornament(ctx,isTokyo?232*u:titleX,ornY,u,tpl.accent);
  if (OCC.ageField) drawAgeBadge(ctx,W,H,u,tpl,ornY);
  /* no place name under the title: the picture already shows the city */
}

/* ---------- page 2: inner (photo + greetings, clean) ---------- */
function hollyCorner(ctx,x,y,u,fx,fy){
  ctx.save(); ctx.translate(x,y); ctx.scale(fx,fy);
  var greens=["#1d5c38","#26734a","#17452c"];
  for (var i=0;i<5;i++){
    ctx.save(); ctx.rotate(i*0.42-0.2); ctx.translate(34*u,0); ctx.rotate(0.5);
    ctx.fillStyle=greens[i%3];
    ctx.beginPath(); ctx.ellipse(0,0,10*u,30*u,0,0,Math.PI*2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle="#b01e28";
  circ(ctx,10*u,12*u,9*u); circ(ctx,30*u,24*u,7*u); circ(ctx,4*u,32*u,6.5*u);
  ctx.fillStyle="rgba(255,255,255,0.65)"; circ(ctx,7*u,9*u,2.6*u);
  ctx.restore();
}
/* ---------- handwritten signature ----------
   state.sign = strokes, each an array of [x,y] in pad units (0..1 wide,
   0..1/3 tall). Kept as points, not a bitmap, so it is redrawn sharp at
   any size (preview, PNG, video) and in the occasion's ink colour. */
var SIGN_COLORS={ navy:"#1f2f5c", gold:"gold", wine:"#7d1f35" };
/* the colour for the signature; gold is a metallic gradient across the box */
function signStroke(ctx,x0,y0,x1,y1,colorKey){
  var c=colorKey||state.signColor;
  if (c==="gold"){
    var g=ctx.createLinearGradient(x0,y0,x1,y1);
    g.addColorStop(0,"#9a6f12"); g.addColorStop(0.45,"#c9982e"); g.addColorStop(0.6,"#e2bc55"); g.addColorStop(1,"#a0751a");
    return g;
  }
  return SIGN_COLORS[c]||OCC.ink;
}
function signHasInk(){
  for (var i=0;i<state.sign.length;i++) if (state.sign[i].length) return true;
  return false;
}
function signStrokePath(ctx,pts,map){
  var p=map(pts[0]);
  ctx.beginPath(); ctx.moveTo(p[0],p[1]);
  if (pts.length===1){ ctx.lineTo(p[0]+0.01,p[1]); return; }
  for (var i=1;i<pts.length-1;i++){
    var a=map(pts[i]), b=map(pts[i+1]);
    ctx.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);
  }
  var l=map(pts[pts.length-1]); ctx.lineTo(l[0],l[1]);
}
function drawSignature(ctx,cx,top,maxW,maxH,color,u,strokes,colorKey){
  var S=strokes||state.sign;
  var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,i,j,pt;
  for (i=0;i<S.length;i++) for (j=0;j<S[i].length;j++){
    pt=S[i][j];
    if (pt[0]<x0) x0=pt[0]; if (pt[0]>x1) x1=pt[0];
    if (pt[1]<y0) y0=pt[1]; if (pt[1]>y1) y1=pt[1];
  }
  if (x0>x1) return;
  var bw=Math.max(x1-x0,0.02), bh=Math.max(y1-y0,0.02);
  var k=Math.min(maxW/bw,maxH/bh,maxW/0.55);   /* a tiny scribble is not blown up huge */
  var ox=cx-(x0+bw/2)*k, oy=top+maxH/2-(y0+bh/2)*k;
  var map=function(q){ return [ox+q[0]*k, oy+q[1]*k]; };
  ctx.save();
  ctx.strokeStyle=signStroke(ctx,ox+x0*k,oy+y0*k,ox+x1*k,oy+y1*k,colorKey); ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.lineWidth=Math.max(2.8*u,Math.min(6.8*u,k*0.0095));
  for (i=0;i<S.length;i++) if (S[i].length){ signStrokePath(ctx,S[i],map); ctx.stroke(); }
  ctx.restore();
}
function renderInner(ctx,W,H,fxTime){
  var tpl=tplDef(), u=Math.min(W,H)/1000;
  ctx.clearRect(0,0,W,H);
  var g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,"#fffdf7"); g.addColorStop(1,"#f7efdb");
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  /* quiet double border in the cover accent colour */
  ctx.strokeStyle=tpl.accent; ctx.lineWidth=3.4*u;
  ctx.strokeRect(38*u,38*u,W-76*u,H-76*u);
  ctx.lineWidth=1.2*u;
  ctx.strokeRect(54*u,54*u,W-108*u,H-108*u);
  if (OCC_ID==="christmas"){
    hollyCorner(ctx,86*u,86*u,u,1,1);
    hollyCorner(ctx,W-86*u,86*u,u,-1,1);
    hollyCorner(ctx,86*u,H-86*u,u,1,-1);
    hollyCorner(ctx,W-86*u,H-86*u,u,-1,-1);
  }
  /* the photo, large, in a circular frame with a gold/accent double ring */
  var s=innerSlot(W,H);
  ctx.save();
  ctx.shadowColor="rgba(38,49,42,0.28)"; ctx.shadowBlur=34*u; ctx.shadowOffsetY=14*u;
  ctx.fillStyle="#ffffff";
  circlePath(ctx,s,16*u); ctx.fill();
  ctx.restore();
  drawSlotPhoto(ctx,s);
  ctx.strokeStyle=tpl.accent; ctx.lineWidth=4.5*u;
  circlePath(ctx,s,16*u); ctx.stroke();
  ctx.lineWidth=1.6*u;
  circlePath(ctx,s,30*u); ctx.stroke();
  /* ribbon bow at the top of the ring, holly sprig at lower right */
  if (OCC_ID==="birthday") drawBdayInnerDecor(ctx,W,H,u,s,tpl);
  else if (OCC_ID==="thankyou") drawTyInnerDecor(ctx,W,H,u,s);
  else if (OCC_ID==="newyear") drawNyInnerDecor(ctx,W,H,u,s);
  else if (OCC_ID==="cny"||OCC_ID==="solstice") drawCnyInnerDecor(ctx,W,H,u,s);
  else if (OCC_ID==="anniversary") drawAnnInnerDecor(ctx,W,H,u,s);
  else {
    bow(ctx,W/2,s.y-22*u,0.72*u);
    hollySprig(ctx,s.x+s.w-52*u,s.y+s.h-58*u,0.72,u,777,-0.6);
  }
  if (OCC_ID!=="thankyou"&&OCC_ID!=="newyear"&&OCC_ID!=="cny"&&OCC_ID!=="solstice"&&OCC_ID!=="anniversary") sparkle(ctx,s.x+34*u,s.y+96*u,14*u,tpl.accent,0.95);
  /* greetings */
  var ink=OCC.ink, muted=OCC.muted, wine=OCC.inkHead;
  ctx.textAlign="center"; ctx.textBaseline="middle";
  /* Text block under the photo: headline, ornament, optional "To" line,
     message, sender. Long messages (or a "To" line) step down through
     tighter layouts so nothing is cut off; the last resort ends with "…". */
  var headline=(state.headline||"").trim(), msg=(state.message||"").trim(), sender=(state.sender||"").trim();
  var toLine=toText(), maxW=W-260*u, hasSign=signHasInk();
  /* a handwritten signature sits under the sender, so the text block must end higher */
  var bottom=(hasSign?(sender?1170:1220):1300)*u, signer=sender||hasSign;
  var LAYOUTS=[{y:932,hk:1,fs:39,lh:60,max:3},{y:918,hk:0.9,fs:35,lh:53,max:4},{y:908,hk:0.82,fs:32,lh:48,max:5},{y:900,hk:0.76,fs:29,lh:43,max:6}];
  var L, lines=[], hSize=0, i;
  for (i=0;i<LAYOUTS.length;i++){
    L=LAYOUTS[i];
    if (headline){ hSize=fitHeadline(ctx,headline,W-230*u,(state.font==="script"?118:104)*u*L.hk,u); }
    ctx.font=bodyFont(L.fs*u,500);
    lines=msg?wrapText(ctx,msg,maxW):[];
    var y=L.y*u+(headline?hSize*0.68+(L.hk<1?44:52)*u:0)+(toLine?L.lh*u*0.95:0);
    var end=y+Math.max(0,Math.min(lines.length,L.max)-1)*L.lh*u+(lines.length?L.lh*u+14*u:0);
    if (lines.length<=L.max && (!signer||end<=bottom) && (signer||end-L.lh*u<=bottom)) break;
  }
  if (lines.length>L.max){ lines=lines.slice(0,L.max); lines[L.max-1]=lines[L.max-1].replace(/.$/,"")+"…"; }
  var curY=L.y*u;
  if (headline){
    ctx.font=headlineFont(hSize); ctx.fillStyle=wine;
    ctx.fillText(headline,W/2,curY);
    curY+=hSize*0.68;
    ornament(ctx,W/2,curY,u,tpl.accent);
    curY+=(L.hk<1?44:52)*u;
  }
  if (toLine){
    ctx.font=bodyFont(L.fs*u,700); ctx.fillStyle=ink;
    ctx.fillText(toLine,W/2,curY); curY+=L.lh*u*0.95;
  }
  if (lines.length){
    ctx.font=bodyFont(L.fs*u,500); ctx.fillStyle=muted;
    lines.forEach(function(line){ ctx.fillText(line,W/2,curY); curY+=L.lh*u; });
    curY+=14*u;
  }
  if (sender){
    ctx.font=bodyFont(Math.max(L.fs,33)*u,700); ctx.fillStyle=ink;
    ctx.fillText(sender,W/2,curY);
  }
  if (hasSign){
    /* box under the sender line (or in its place); kept inside the inner border */
    var sTop=sender?curY+26*u:curY-30*u, sBot=Math.min(sTop+118*u,H-70*u);
    drawSignature(ctx,W/2,sTop,380*u,sBot-sTop,ink,u);
  }
  /* PNG / spread freeze one frame of the chosen effects */
  if (fxTime!==null && fxTime!==undefined) drawInnerFx(ctx,W,H,fxTime,1);
}

/* ================= inner-page special effects ================= */
/* Deterministic particle fields, drawn as an overlay on the static inner
   page. The same drawInnerFx drives the live preview animation, the video
   export (moving) and the PNG export (one frozen frame at t=2.4s).
   Particles stay mostly in the margins / at low opacity so the photo and
   greetings are never obscured. Counts are modest for phone GPUs. */
var FX_SNOW=[], FX_STARS=[], FX_BALLOONS=[];
(function(){
  var rnd=mulberry(20261214), i;
  for (i=0;i<72;i++){
    var edge=rnd()<0.55;
    FX_SNOW.push({
      x: edge ? (rnd()<0.5 ? rnd()*0.13 : 0.87+rnd()*0.13) : 0.08+rnd()*0.84,
      y: rnd(), r: 2+rnd()*4.6, flake: i%6===0,
      speed: 0.022+rnd()*0.038, sway: 0.5+rnd()*1.1,
      phase: rnd()*Math.PI*2, alpha: 0.30+rnd()*0.38
    });
  }
  for (i=0;i<38;i++){
    var edge2=rnd()<0.62;
    FX_STARS.push({
      x: edge2 ? (rnd()<0.5 ? 0.03+rnd()*0.11 : 0.86+rnd()*0.11) : 0.10+rnd()*0.80,
      y: rnd()<0.72 ? rnd()*0.62 : 0.62+rnd()*0.34,
      r: 6+rnd()*11, speed: 1.1+rnd()*1.8, phase: rnd()*Math.PI*2
    });
  }
  var cols=[["#c1273a","#7d1424"],["#e3a008","#9a6a04"],["#1d8a7a","#0f574d"],
            ["#e0529a","#9c2c63"],["#5b5bd6","#35358c"],["#e86a2a","#a03f10"],["#2a9d5c","#17633a"]];
  for (i=0;i<7;i++){
    var left=i%2===0;
    FX_BALLOONS.push({
      x: left ? 0.075+rnd()*0.045 : 0.88+rnd()*0.045,
      offset: i/7+rnd()*0.05, speed: 0.052+rnd()*0.016,
      sway: 0.7+rnd()*0.6, phase: rnd()*Math.PI*2,
      rx: 30+rnd()*9, col: cols[i%cols.length]
    });
  }
})();
function anyFx(){ return OCC.fx.some(function(f){ return state.fx[f.key]; }); }
function fxNames(){
  return OCC.fx.filter(function(f){ return state.fx[f.key]; }).map(function(f){ return f.label; });
}
function drawFxSnow(ctx,W,H,u,t){
  FX_SNOW.forEach(function(p){
    var y=(((p.y+t*p.speed)%1.08)-0.04)*H;
    var x=(p.x+Math.sin(t*p.sway+p.phase)*0.014)*W;
    /* gentler over the photo / text block in the middle */
    var centre=(x>W*0.15&&x<W*0.85&&y>H*0.06&&y<H*0.94)?0.55:1;
    if (p.flake){
      snowflake(ctx,x,y,p.r*2.1*u,p.alpha*centre);
      ctx.fillStyle="rgba(150,185,215,"+(p.alpha*0.35*centre)+")";
      circ(ctx,x,y,p.r*0.5*u);
    } else {
      ctx.fillStyle="rgba(165,198,226,"+(p.alpha*centre)+")";
      circ(ctx,x,y,p.r*u);
      ctx.fillStyle="rgba(255,255,255,"+(p.alpha*0.75*centre)+")";
      circ(ctx,x-p.r*0.25*u,y-p.r*0.25*u,p.r*0.55*u);
    }
  });
}
function drawFxStars(ctx,W,H,u,t){
  FX_STARS.forEach(function(p){
    var tw=0.5+0.5*Math.sin(t*p.speed+p.phase);
    var x=p.x*W, y=p.y*H;
    var centre=(x>W*0.16&&x<W*0.84&&y>H*0.08&&y<H*0.92)?0.5:1;
    glow(ctx,x,y,p.r*2.6*u,"#ffd98a",0.30*tw*centre);
    sparkle(ctx,x,y,p.r*(0.65+0.5*tw)*u,"#d9a93c",(0.25+0.65*tw)*centre);
  });
}
function fxBulb(ctx,x,y,u,color,bright){
  glow(ctx,x,y,30*u,color,0.16+0.5*bright);
  ctx.fillStyle="#3a2c18";
  ctx.fillRect(x-4.5*u,y-13*u,9*u,9*u);
  var g=ctx.createRadialGradient(x-3*u,y+1*u,1,x,y+6*u,13*u);
  g.addColorStop(0,"#ffffff"); g.addColorStop(0.35,color); g.addColorStop(1,color);
  ctx.save(); ctx.globalAlpha=0.55+0.45*bright; ctx.fillStyle=g;
  ctx.beginPath(); ctx.ellipse(x,y+6*u,8.5*u,11.5*u,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
}
function drawFxLights(ctx,W,H,u,t){
  var cols=["#e05260","#f2c14e","#3fa7a0","#ffd98a","#e0529a","#7ec8e3"];
  var idx=0, i, s;
  ctx.strokeStyle="rgba(58,44,24,0.75)"; ctx.lineWidth=2.4*u; ctx.lineCap="round";
  /* three warm swags across the top, inside the border */
  for (s=0;s<3;s++){
    var x1=W*(0.045+s*0.305), x2=W*(0.35+s*0.305), yTop=52*u, sag=42*u;
    ctx.beginPath(); ctx.moveTo(x1,yTop);
    ctx.quadraticCurveTo((x1+x2)/2,yTop+sag*2,x2,yTop); ctx.stroke();
    for (i=1;i<6;i++){
      var tt=i/6;
      var bx=(1-tt)*(1-tt)*x1+2*(1-tt)*tt*(x1+x2)/2+tt*tt*x2;
      var by=(1-tt)*(1-tt)*yTop+2*(1-tt)*tt*(yTop+sag*2)+tt*tt*yTop;
      var bright=0.5+0.5*Math.sin(t*2.6+idx*1.9);
      fxBulb(ctx,bx,by+13*u,u,cols[idx%cols.length],bright);
      idx++;
    }
  }
  /* strings down both sides, along the border */
  [46*u,W-46*u].forEach(function(x,side){
    ctx.beginPath();
    for (var y=150*u;y<=H-150*u;y+=26*u){
      var xx=x+Math.sin(y/(120*u)+side*2)*7*u;
      if (y===150*u) ctx.moveTo(xx,y); else ctx.lineTo(xx,y);
    }
    ctx.stroke();
    for (var y2=196*u;y2<=H-170*u;y2+=96*u){
      var bx2=x+Math.sin(y2/(120*u)+side*2)*7*u;
      var bright2=0.5+0.5*Math.sin(t*2.6+idx*1.9);
      fxBulb(ctx,bx2,y2,u,cols[idx%cols.length],bright2);
      idx++;
    }
  });
}
function drawFxBalloons(ctx,W,H,u,t){
  FX_BALLOONS.forEach(function(p){
    var prog=(p.offset+t*p.speed)%1.18;
    var y=H+150*u-prog*(H+330*u);
    var x=p.x*W+Math.sin(t*p.sway+p.phase)*17*u;
    var rx=p.rx*u, ry=rx*1.22, tilt=Math.sin(t*p.sway+p.phase)*0.07;
    ctx.save(); ctx.translate(x,y); ctx.rotate(tilt);
    /* wavy string */
    ctx.strokeStyle="rgba(90,80,60,0.65)"; ctx.lineWidth=2*u; ctx.lineCap="round";
    ctx.beginPath(); ctx.moveTo(0,ry+12*u);
    ctx.bezierCurveTo(14*u,ry+52*u,-14*u,ry+92*u,4*u,ry+138*u); ctx.stroke();
    var g=ctx.createRadialGradient(-rx*0.38,-ry*0.42,rx*0.12,0,0,ry*1.12);
    g.addColorStop(0,"#ffffff"); g.addColorStop(0.28,p.col[0]); g.addColorStop(1,p.col[1]);
    ctx.globalAlpha=0.94; ctx.fillStyle=g;
    ctx.beginPath(); ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha=1;
    ctx.fillStyle="rgba(255,255,255,0.75)";
    ctx.beginPath(); ctx.ellipse(-rx*0.38,-ry*0.44,rx*0.20,ry*0.30,-0.45,0,Math.PI*2); ctx.fill();
    /* knot */
    ctx.fillStyle=p.col[1];
    ctx.beginPath();
    ctx.moveTo(-7*u,ry+13*u); ctx.lineTo(7*u,ry+13*u); ctx.lineTo(0,ry-2*u);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  });
}
function drawInnerFx(ctx,W,H,t,alpha){
  if (!anyFx()) return;
  var u=Math.min(W,H)/1000;
  ctx.save();
  ctx.globalAlpha=(alpha===undefined?1:alpha);
  ctx.beginPath(); ctx.rect(0,0,W,H); ctx.clip();
  if (state.fx.stars) drawFxStars(ctx,W,H,u,t);
  if (state.fx.balloons) drawFxBalloons(ctx,W,H,u,t);
  if (state.fx.snow) drawFxSnow(ctx,W,H,u,t);
  if (state.fx.confetti) drawFxConfetti(ctx,W,H,u,t);
  if (state.fx.petals) drawFxPetals(ctx,W,H,u,t);
  if (state.fx.hearts) drawFxHearts(ctx,W,H,u,t);
  if (state.fx.lights) drawFxLights(ctx,W,H,u,t);
  if (state.fx.lasers) drawFxLasers(ctx,W,H,u,t);
  if (state.fx.fireworks) drawFxFireworks(ctx,W,H,u,t);
  if (state.fx.lanterns) drawFxLanterns(ctx,W,H,u,t);
  ctx.restore();
}
function renderSpread(ctx,W,H){
  var pw=W/2;
  var cover=document.createElement("canvas"); cover.width=pw; cover.height=H;
  renderCover(cover.getContext("2d"),pw,H);
  var inner=document.createElement("canvas"); inner.width=pw; inner.height=H;
  renderInner(inner.getContext("2d"),pw,H,2.4);
  ctx.clearRect(0,0,W,H);
  ctx.drawImage(cover,0,0);
  ctx.drawImage(inner,pw,0);
  /* centre spine shading */
  var u=Math.min(pw,H)/1000;
  var g=ctx.createLinearGradient(pw-46*u,0,pw+46*u,0);
  g.addColorStop(0,"rgba(0,0,0,0)");
  g.addColorStop(0.5,"rgba(0,0,0,0.30)");
  g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.fillStyle=g; ctx.fillRect(pw-46*u,0,92*u,H);
  ctx.fillStyle="rgba(255,255,255,0.35)"; ctx.fillRect(pw-1.5*u,0,3*u,H);
}

/* ================= music (WebAudio, piano + strings arrangement) ================= */
/* note = [midi, beats]; 0 = rest. Traditional carols, arranged here with a
   piano melody, string pad, arpeggiated chords, bass line and sleigh bells,
   through a generated-impulse convolver reverb. No audio files, so nothing
   to license. chords = [name, beats] and must sum to the melody length so
   the accompaniment stays aligned when the song loops. */
var CHORDS={
  C:{ bass:36, tones:[52,55,60] }, F:{ bass:41, tones:[53,57,60] },
  G:{ bass:43, tones:[55,59,62] }, Am:{ bass:45, tones:[52,57,60] },
  D:{ bass:38, tones:[54,57,62] }, Dm:{ bass:38, tones:[53,57,62] },
  E:{ bass:40, tones:[52,56,59] }, Em:{ bass:40, tones:[52,55,59] }, Gm:{ bass:43, tones:[55,58,62] }
};
var SONGS={
  jingle:{ name:"Jingle Bells", beat:0.375, bar:4, style:"party", bells:"party", swing:0.167,
    chords:[["C",2],["G",2],
            ["C",10],["G",2],["C",4],["F",6],["C",2],["G",2],["C",2],["G",4],
            ["C",10],["G",2],["C",4],["F",6],["C",2],["G",2],["C",5],
            ["C",4],["C",1]], notes:[
    [0,4],
    [64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,0.5],[64,4],
    [65,1],[65,1],[65,1.5],[65,0.5],[65,1],[64,1],[64,1],[64,0.5],[64,0.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],
    [64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,0.5],[64,4],
    [65,1],[65,1],[65,1.5],[65,0.5],[65,1],[64,1],[64,1],[67,1],[67,1],[65,1],[62,1],[60,4],
    [67,0.5],[69,0.5],[71,0.5],[72,0.5],[76,2],[0,1]
  ]},
  wish:{ name:"We Wish You a Merry Christmas", short:"We Wish You a Merry Christmas", beat:0.37, bar:3, style:"bright", bells:"sparse",
    chords:[["C",3],["Am",3],["G",5],["C",3],["Am",2],["G",4],["C",3],["C",2],
            ["C",1],["G",2],["C",2],["D",2],["G",3],["G",2]], notes:[
    [67,1],[72,1],[72,0.5],[74,0.5],[72,0.5],[71,0.5],[69,1],[69,1],
    [74,1],[74,0.5],[76,0.5],[74,0.5],[72,0.5],[71,1],[71,1],
    [76,1],[76,0.5],[77,0.5],[76,0.5],[74,0.5],[72,1],[69,1],
    [67,0.5],[67,0.5],[69,1],[74,1],[71,1],[72,3],[0,2],
    [72,1],[67,1],[67,1],[69,0.5],[71,0.5],[72,0.5],[71,0.5],
    [69,1],[66,1],[67,3],[0,2]
  ]},
  silent:{ name:t("song.silent"), beat:0.66, bar:3, style:"soft", bells:"none",
    chords:[["C",6],["C",6],["G",6],["C",6],["F",6],["C",6],["F",6],["C",6],
            ["G",6],["C",6],["G",3],["C",3],["C",2]], notes:[
    [67,1.5],[69,0.5],[67,1],[64,3],[67,1.5],[69,0.5],[67,1],[64,3],
    [74,2],[74,1],[71,3],[72,2],[72,1],[67,3],
    [69,2],[69,1],[72,1.5],[71,0.5],[69,1],[67,1.5],[69,0.5],[67,1],[64,3],
    [69,2],[69,1],[72,1.5],[71,0.5],[69,1],[67,1.5],[69,0.5],[67,1],[64,3],
    [74,2],[74,1],[77,1.5],[74,0.5],[71,1],[72,1.5],[76,0.5],[76,1],
    [72,1],[67,1],[64,1],[67,1.5],[65,0.5],[62,1],[60,3],[0,2]
  ]},
  deck:{ name:"Deck the Halls", beat:0.40, bar:4, style:"bright", bells:"beat",
    chords:[["C",3],["G",3],["F",3],["G",3],["C",3],
            ["C",3],["G",3],["F",3],["G",3],["C",3],
            ["C",4],["F",4],["C",2],["G",4],["C",7]], notes:[
    [72,1],[71,0.5],[69,0.5],[67,1],[69,0.5],[71,0.5],[72,1],[74,1],
    [76,1],[77,0.5],[76,0.5],[74,1],[76,2],[74,1],[72,2],[0,1],
    [72,1],[71,0.5],[69,0.5],[67,1],[69,0.5],[71,0.5],[72,1],[74,1],
    [76,1],[77,0.5],[76,0.5],[74,1],[76,2],[74,1],[72,2],[0,1],
    [76,1],[76,1],[77,1],[76,1],[74,1],[72,1],[74,2],[76,2],
    [74,1],[74,1],[76,1],[74,1],[72,1],[71,1],[72,3],[0,2]
  ]},
  /* Joy to the World (ANTIOCH, public domain): triumphant brass + organ.
     Signature descending scale, ascending "let earth receive", heaven
     phrases, closing descending scale. 48 beats, chords sum to match. */
  joy:{ name:"Joy to the World", short:"Joy to the World", beat:0.44, bar:4, style:"triumphant", bells:"beat",
    chords:[["C",4],["G",2],["C",2],
            ["C",4],["G",1],["C",3],
            ["C",4],["G",4],
            ["C",4],["G",4],
            ["C",4],["G",4],
            ["C",4],["G",2],["C",2]], notes:[
    [72,1],[71,0.5],[69,0.5],[67,1],[65,1],[64,1],[62,1],[60,2],
    [67,1],[69,1],[71,1],[72,1],[74,1],[72,3],
    [72,1],[74,0.5],[76,0.5],[74,1],[72,1],[71,1],[69,1],[67,2],
    [67,1],[69,0.5],[71,0.5],[72,1],[71,1],[69,1],[67,3],
    [67,1],[69,0.5],[71,0.5],[72,1],[71,1],[69,1],[67,3],
    [72,1],[71,0.5],[69,0.5],[67,1],[65,1],[64,1],[62,1],[60,2]
  ]},
  /* O Christmas Tree (O Tannenbaum, public domain): warm 3/4 waltz in F,
     strings-led. Arpeggio opening, stepwise descent, tonic close.
     24 beats, chords sum to match. */
  tree:{ name:"O Christmas Tree", short:"O Christmas Tree", beat:0.52, bar:3, style:"waltz", bells:"sparse",
    chords:[["F",3],["F",3],["Gm",3],["Dm",3],
            ["F",3],["Gm",3],["C",3],["F",3]], notes:[
    [60,1],[65,1],[69,1],[72,2],[72,1],
    [70,1],[69,1],[67,1],[69,2],[67,1],
    [65,1],[67,1],[69,1],[70,1],[69,1],[67,1],
    [69,2],[67,1],[65,3]
  ]},
  /* Hark! The Herald Angels Sing (MENDELSSOHN, public domain): bright
     choral hymn with chime bells. Full verse, 64 beats. */
  hark:{ name:"Hark! The Herald Angels Sing", short:"Hark! The Herald Angels", beat:0.44, bar:4, style:"choral", bells:"chime",
    chords:[["C",4],["G",4],["C",4],["G",2],["C",2],
            ["C",4],["Am",2],["C",2],["C",4],["Am",4],
            ["C",4],["Am",4],["C",2],["F",2],["C",4],
            ["C",4],["Am",2],["C",2],["G",2],["C",2],["G",2],["C",2]], notes:[
    [67,1],[72,1],[71,1],[69,1],[67,1],[69,1],[71,1],[0,1],
    [67,1],[72,1],[71,1],[69,1],[67,1],[69,0.5],[71,0.5],[72,2],
    [76,1],[74,1],[72,1],[71,1],[69,1],[71,1],[72,2],
    [76,1],[74,1],[72,1],[71,1],[69,1],[67,1],[69,2],
    [72,1],[74,1],[76,1],[74,1],[72,1],[71,1],[69,2],
    [72,1],[74,1],[76,1],[77,1],[76,1],[74,1],[72,2],
    [76,1],[74,1],[72,1],[71,1],[69,1],[71,1],[72,2],
    [67,1],[69,1],[71,1],[72,1],[74,1],[71,1],[72,2]
  ]},
  /* God Rest Ye Merry, Gentlemen (traditional, public domain): A-minor
     folk tune, plucked driving accompaniment. 64 beats. */
  godrest:{ name:"God Rest Ye Merry, Gentlemen", short:"God Rest Ye Merry", beat:0.42, bar:4, style:"folk", bells:"none",
    chords:[["Am",2],["Dm",2],["Am",4],["Am",4],["E",4],
            ["Am",2],["Dm",2],["F",2],["G",2],["Am",4],["E",1],["Am",3],
            ["Am",4],["C",2],["Dm",2],["C",2],["Am",2],["E",4],
            ["Am",4],["C",2],["Dm",2],["C",2],["Am",2],["E",2],["Am",2]], notes:[
    [69,1],[67,0.5],[65,0.5],[64,1],[62,1],[64,1],[65,1],[67,2],
    [69,1],[71,0.5],[72,0.5],[71,1],[69,1],[68,3],[0,1],
    [69,1],[67,0.5],[65,0.5],[64,1],[62,1],[64,1],[65,1],[67,2],
    [69,1],[71,0.5],[72,0.5],[71,1],[69,1],[64,1],[69,3],
    [72,1],[71,0.5],[69,0.5],[68,1],[69,1],[71,1],[72,1],[74,2],
    [76,1],[74,0.5],[72,0.5],[71,1],[69,1],[68,3],[0,1],
    [72,1],[71,0.5],[69,0.5],[68,1],[69,1],[71,1],[72,1],[74,2],
    [76,1],[74,0.5],[72,0.5],[71,1],[69,1],[68,1],[71,1],[69,2]
  ]}
};
/* ---- birthday songs (public domain melodies) ---- */
SONGS.bdayWarm={ name:t("song.bdayWarm"), short:t("song.bdayWarmShort"), beat:0.50, bar:3, style:"waltz", bells:"chime",
  chords:[["C",1],["C",3],["G",3],["G",3],["C",3],["C",3],["F",3],["C",2],["G",1],["C",2]], notes:[
  [67,0.75],[67,0.25],
  [69,1],[67,1],[72,1], [71,2],[67,0.75],[67,0.25],
  [69,1],[67,1],[74,1], [72,2],[67,0.75],[67,0.25],
  [79,1],[76,1],[72,1], [71,1],[69,1],[77,0.75],[77,0.25],
  [76,1],[72,1],[74,1], [72,2]
]};
SONGS.bdayParty={ name:t("song.bdayParty"), short:t("song.bdayPartyShort"), beat:0.34, bar:3, style:"bright", bells:"chime",
  chords:SONGS.bdayWarm.chords, notes:SONGS.bdayWarm.notes };
SONGS.ode={ name:t("song.ode"), short:t("song.odeShort"), beat:0.40, bar:4, style:"bright", bells:"chime",
  chords:[["C",4],["G",4],["C",4],["G",4],["C",4],["G",4],["C",4],["G",2],["C",2]], notes:[
  [64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],
  [60,1],[60,1],[62,1],[64,1],[64,1.5],[62,0.5],[62,2],
  [64,1],[64,1],[65,1],[67,1],[67,1],[65,1],[64,1],[62,1],
  [60,1],[60,1],[62,1],[64,1],[62,1.5],[60,0.5],[60,2]
]};
SONGS.twinkle={ name:t("song.twinkle"), short:t("song.twinkleShort"), beat:0.46, bar:4, style:"soft", bells:"chime",
  chords:[["C",4],["F",2],["C",2],["F",2],["C",2],["G",2],["C",2],
          ["C",2],["F",2],["C",2],["G",2],["C",2],["F",2],["C",2],["G",2],
          ["C",4],["F",2],["C",2],["F",2],["C",2],["G",2],["C",2]], notes:[
  [60,1],[60,1],[67,1],[67,1],[69,1],[69,1],[67,2],
  [65,1],[65,1],[64,1],[64,1],[62,1],[62,1],[60,2],
  [67,1],[67,1],[65,1],[65,1],[64,1],[64,1],[62,2],
  [67,1],[67,1],[65,1],[65,1],[64,1],[64,1],[62,2],
  [60,1],[60,1],[67,1],[67,1],[69,1],[69,1],[67,2],
  [65,1],[65,1],[64,1],[64,1],[62,1],[62,1],[60,2]
]};
/* ---- thank-you songs (public domain melodies) ---- */
SONGS.canon={ name:t("song.canon"), short:t("song.canonShort"), beat:0.46, bar:4, style:"soft", bells:"chime",
  chords:(function(){ var c=[], i; for (i=0;i<4;i++) c=c.concat([["C",2],["G",2],["Am",2],["Em",2],["F",2],["C",2],["F",2],["G",2]]); return c; })(),
  notes:[
  [76,2],[74,2],[72,2],[71,2],[69,2],[67,2],[69,2],[71,2],
  [72,2],[71,2],[69,2],[67,2],[65,2],[64,2],[65,2],[62,2],
  [72,1],[76,1],[79,1],[77,1],[76,1],[72,1],[76,1],[74,1],
  [72,1],[69,1],[72,1],[79,1],[77,1],[81,1],[79,1],[77,1],
  [76,1],[72,1],[74,1],[79,1],[76,1],[72,1],[71,1],[67,1],
  [69,1],[72,1],[67,1],[72,1],[69,1],[72,1],[74,1],[71,1]
]};
SONGS.auld={ name:t("song.auld"), short:t("song.auldShort"), beat:0.50, bar:4, style:"choral", bells:"none",
  chords:[["G",4],["G",4],["D",4],["G",4],["C",4],["G",4],["D",4],["C",2],["D",2],["G",4],
          ["G",4],["D",4],["G",4],["C",4],["G",4],["D",4],["C",2],["D",2],["G",4]], notes:[
  [0,3],[62,1],
  [67,1.5],[67,0.5],[67,1],[71,1], [69,1.5],[67,0.5],[69,1],[71,1],
  [67,1.5],[67,0.5],[71,1],[74,1], [76,3],[76,1],
  [74,1.5],[71,0.5],[71,1],[67,1], [69,1.5],[67,0.5],[69,1],[71,1],
  [67,1.5],[64,0.5],[64,1],[62,1], [67,3],[76,1],
  [74,1.5],[71,0.5],[71,1],[67,1], [69,1.5],[67,0.5],[69,1],[76,1],
  [74,1.5],[71,0.5],[71,1],[74,1], [76,3],[79,1],
  [74,1.5],[71,0.5],[71,1],[67,1], [69,1.5],[67,0.5],[69,1],[71,1],
  [67,1.5],[64,0.5],[64,1],[62,1], [67,4]
]};
/* 6/8, counted in eighths: two waltz bars per written bar */
SONGS.jolly={ name:t("song.jolly"), short:t("song.jollyShort"), beat:0.25, bar:3, style:"waltz", bells:"none",
  chords:[["C",3],["C",6],["F",3],["C",3],["G",6],["C",6],["C",6],["F",6],["G",6],["C",6]], notes:[
  [0,2],[72,1],
  [76,2],[76,1],[76,1],[74,1],[76,1], [77,3],[76,2],[76,1],
  [74,2],[74,1],[74,1],[72,1],[74,1], [76,3],[72,2],[72,1],
  [76,2],[76,1],[76,1],[74,1],[76,1], [77,3],[81,2],[81,1],
  [79,1],[79,1],[79,1],[77,2],[74,1], [72,6]
]};
/* ---- new year: The Blue Danube (Johann Strauss II, 1866), main waltz theme in C ---- */
SONGS.danube={ name:t("song.danube"), short:t("song.danubeShort"), beat:0.36, bar:3, style:"waltz", bells:"chime",
  chords:[["C",18],["G",27],["C",21],["F",6],["Dm",6],["G",9],["C",6]], notes:[
  [60,1],[60,1],[64,1], [67,3], [0,1],[79,1],[79,1], [0,1],[76,1],[76,1],
  [60,1],[60,1],[64,1], [67,3], [0,1],[79,1],[79,1], [0,1],[77,1],[77,1],
  [59,1],[59,1],[62,1], [69,3], [0,1],[81,1],[81,1], [0,1],[77,1],[77,1],
  [59,1],[59,1],[62,1], [69,3], [0,1],[81,1],[81,1], [0,1],[76,1],[76,1],
  [60,1],[60,1],[64,1], [67,1],[72,2], [0,1],[84,1],[84,1], [0,1],[79,1],[79,1],
  [60,1],[60,1],[64,1], [67,1],[72,2], [0,1],[84,1],[84,1], [0,1],[81,1],[81,1],
  [62,1],[62,1],[65,1], [69,3], [67,1],[67,1],[71,1], [74,3], [76,1],[74,1],[71,1],
  [72,3], [0,3]
]};
/* ---- lunar new year: 茉莉花 Mo Li Hua (Jasmine Flower), Chinese folk song, pentatonic in C ---- */
var JASMINE_NOTES=[
  [64,1],[64,0.5],[67,0.5],[69,0.5],[72,0.5],[72,0.5],[69,0.5], [67,1],[67,0.5],[69,0.5],[67,2],
  [64,1],[64,0.5],[67,0.5],[69,0.5],[72,0.5],[72,0.5],[69,0.5], [67,1],[67,0.5],[69,0.5],[67,2],
  [67,1],[67,1],[67,1],[64,0.5],[67,0.5], [69,1],[69,1],[67,2],
  [64,1],[62,0.5],[64,0.5],[67,1],[64,0.5],[62,0.5], [60,1],[60,0.5],[62,0.5],[60,2],
  [64,0.5],[62,0.5],[60,0.5],[64,0.5],[62,1.5],[64,0.5], [67,1],[69,0.5],[72,0.5],[67,2],
  [62,1],[64,0.5],[67,0.5],[62,0.5],[64,0.5],[60,0.5],[57,0.5], [55,4],
  [57,0.5],[60,0.5],[62,1],[64,0.5],[60,0.5],[62,0.5],[60,0.5], [57,0.5],[55,3.5]
];
var JASMINE_CHORDS=[["C",2],["F",2],["C",4],["C",2],["F",2],["C",4],["C",2],["Am",2],["F",2],["C",2],["Am",2],["C",2],["F",2],["C",2],["Am",2],["G",2],["C",4],["G",2],["Am",2],["C",4],["Am",2],["F",2],["C",4]];
SONGS.jasmine={ name:t("song.jasmine"), short:t("song.jasmineShort"), beat:0.50, bar:4, style:"soft", bells:"chime",
  chords:JASMINE_CHORDS, notes:JASMINE_NOTES };
SONGS.jasmineFest={ name:t("song.jasmineFest"), short:t("song.jasmineFestShort"), beat:0.31, bar:4, style:"bright", bells:"beat",
  chords:JASMINE_CHORDS, notes:JASMINE_NOTES };
/* ---- anniversary: Bridal Chorus "Here Comes the Bride" (Wagner, Lohengrin, 1850) in C ---- */
SONGS.bridal={ name:t("song.bridal"), short:t("song.bridalShort"), beat:0.56, bar:4, style:"soft", bells:"chime",
  chords:[["C",4],["C",4],["G",2],["C",2],["F",4],["G",2],["C",2],["G",4],["C",4],["G",2],["C",2],["G",4],["C",4]], notes:[
  [0,3],[67,1],
  [72,1.5],[72,0.5],[72,1],[67,1], [74,1.5],[71,0.5],[72,1],[67,1],
  [72,1],[77,1.5],[77,0.5],[76,1], [74,1],[72,1],[71,1],[72,1], [74,3],[67,1],
  [72,1.5],[72,0.5],[72,1],[67,1], [74,1.5],[71,0.5],[72,1],[67,1],
  [76,1],[74,1],[72,1],[71,1], [72,4]
]};
var MUSIC_ORDER=OCC.music;
var audio={ ctx:null, master:null, timer:null, nextTime:0, index:0, playing:false, muted:false,
  bus:null, verbSend:null, verb:null, verbReturn:null, noiseBuf:null,
  beatPos:0, chordIndex:0, chordNextTime:0, chordBeatPos:0 };
function songName(){ return state.music==="none" ? tr("noMusic") : SONGS[state.music].name; }
function updateMusicUI(){
  var status=document.getElementById("musicStatus");
  status.textContent = audio.playing
    ? tr("nowPlaying",{song:songName()}) + (audio.muted ? tr("mutedSuffix") : "")
    : (state.music==="none" ? tr("pickedNoMusic") : tr("pickedSong",{song:songName()}));
  var muteBtn=document.getElementById("muteBtn");
  muteBtn.hidden = !audio.playing;
  muteBtn.textContent = audio.muted ? tr("unmute") : tr("mute");
  muteBtn.setAttribute("aria-pressed", audio.muted ? "true" : "false");
  Array.prototype.forEach.call(document.getElementById("musicChips").children,function(b){
    b.setAttribute("aria-pressed", b.getAttribute("data-music")===state.music ? "true" : "false");
  });
  updateVideoNote();
}
function ensureAudio(){
  if (audio.ctx) return;
  var AC=window.AudioContext||window.webkitAudioContext;
  if (!AC) return;
  var ctx=new AC();
  audio.ctx=ctx;
  /* master -> gentle compressor -> out. The video export taps audio.master,
     so mute / fade-out / recording all keep working through this one node. */
  audio.master=ctx.createGain();
  audio.master.gain.value=audio.muted?0:0.9;
  var comp=ctx.createDynamicsCompressor();
  comp.threshold.value=-18; comp.knee.value=18; comp.ratio.value=4;
  comp.attack.value=0.004; comp.release.value=0.24;
  audio.master.connect(comp); comp.connect(ctx.destination);
  /* generated stereo impulse response: a warm room, ~2.4s decay */
  var len=Math.floor(ctx.sampleRate*2.4);
  var ir=ctx.createBuffer(2,len,ctx.sampleRate);
  for (var ch=0;ch<2;ch++){
    var data=ir.getChannelData(ch), last=0;
    for (var i=0;i<len;i++){
      var decay=Math.pow(1-i/len,2.6);
      /* one-pole lowpass on the noise so the tail is warm, not hissy */
      last=last*0.72+(Math.random()*2-1)*0.28;
      data[i]=last*decay*1.6;
    }
  }
  audio.verb=ctx.createConvolver(); audio.verb.buffer=ir;
  audio.verbReturn=ctx.createGain(); audio.verbReturn.gain.value=0.55;
  audio.verb.connect(audio.verbReturn);
  /* shared noise buffer for hammer / bell transients */
  var nlen=Math.floor(ctx.sampleRate*0.5);
  audio.noiseBuf=ctx.createBuffer(1,nlen,ctx.sampleRate);
  var nd=audio.noiseBuf.getChannelData(0);
  for (var j=0;j<nlen;j++) nd[j]=Math.random()*2-1;
}
/* Each play session gets its own bus so stopping can fade everything that
   is already scheduled (including reverb tails) instead of ringing on. */
function newAudioSession(){
  fadeOutBus(0.06);
  var ctx=audio.ctx;
  audio.bus=ctx.createGain(); audio.bus.gain.value=1;
  audio.bus.connect(audio.master);
  audio.verbSend=ctx.createGain(); audio.verbSend.gain.value=1;
  audio.verbSend.connect(audio.verb);
  try { audio.verbReturn.disconnect(); } catch(e){}
  audio.verbReturn.connect(audio.bus);
}
function fadeOutBus(seconds){
  if (!audio.bus || !audio.ctx) return;
  var oldBus=audio.bus, oldSend=audio.verbSend, now=audio.ctx.currentTime;
  audio.bus=null; audio.verbSend=null;
  try {
    oldBus.gain.cancelScheduledValues(now);
    oldBus.gain.setValueAtTime(oldBus.gain.value,now);
    oldBus.gain.linearRampToValueAtTime(0.0001,now+seconds);
  } catch(e){}
  setTimeout(function(){
    try { oldBus.disconnect(); } catch(e){}
    try { if (oldSend) oldSend.disconnect(); } catch(e){}
  },Math.ceil(seconds*1000)+250);
}
function routeVoice(node,sendAmt,bus,verbSend){
  node.connect(bus);
  if (sendAmt>0 && verbSend){
    var send=audio.ctx.createGain(); send.gain.value=sendAmt;
    node.connect(send); send.connect(verbSend);
  }
}
function midiFreq(midi){ return 440*Math.pow(2,(midi-69)/12); }
/* Piano-ish voice: inharmonic partial stack, fast hammer attack, two-stage
   natural decay, velocity-sensitive lowpass, faint hammer noise. */
function pianoNote(midi,when,dur,vel,opts){
  opts=opts||{};
  var ctx=audio.ctx, bus=audio.bus, verbSend=audio.verbSend;
  if (!ctx || !bus) return;
  var soft=opts.soft, freq=midiFreq(midi);
  var out=ctx.createGain(); out.gain.value=1;
  var lp=ctx.createBiquadFilter(); lp.type="lowpass"; lp.Q.value=0.4;
  lp.frequency.value=clamp((soft?1150:850)+vel*(soft?1500:2800)+(midi-60)*26,750,soft?3000:5400);
  lp.connect(out);
  routeVoice(out,opts.send!==undefined?opts.send:0.32,bus,verbSend);
  var partials=opts.partials||[1,0.55,0.32,0.18,0.10,0.05];
  var base=vel*(opts.level||0.16);
  var tail=clamp(3.1-(midi-46)*0.045,1.15,3.1)*(soft?1.25:1);
  var total=Math.max(dur*0.92,Math.min(tail,dur+(soft?2.0:1.55)));
  for (var n=0;n<partials.length;n++){
    var osc=ctx.createOscillator(); osc.type="sine";
    /* slight inharmonicity, like a real string */
    osc.frequency.value=freq*(n+1)*Math.sqrt(1+0.00022*(n+1)*(n+1));
    var g=ctx.createGain(), peak=Math.max(base*partials[n],0.0002);
    var pTotal=Math.max(0.28,total/(1+n*0.55));
    g.gain.setValueAtTime(0.0001,when);
    g.gain.exponentialRampToValueAtTime(peak,when+0.004+n*0.0012);
    g.gain.exponentialRampToValueAtTime(Math.max(peak*0.34,0.0002),when+Math.min(0.24,pTotal*0.4));
    g.gain.exponentialRampToValueAtTime(0.0001,when+pTotal);
    osc.connect(g); g.connect(lp);
    osc.start(when); osc.stop(when+pTotal+0.05);
  }
  if (opts.hammer!==false && audio.noiseBuf){
    var src=ctx.createBufferSource(); src.buffer=audio.noiseBuf;
    var bp=ctx.createBiquadFilter(); bp.type="bandpass";
    bp.frequency.value=soft?1300:2100; bp.Q.value=0.8;
    var ng=ctx.createGain();
    ng.gain.setValueAtTime(vel*(soft?0.012:0.028),when);
    ng.gain.exponentialRampToValueAtTime(0.0001,when+0.045);
    src.connect(bp); bp.connect(ng); ng.connect(out);
    src.start(when,Math.random()*0.3); src.stop(when+0.07);
  }
}
/* String pad: detuned triangle+sine per chord tone, slow swell. */
function padChord(tones,when,dur,level){
  var ctx=audio.ctx, bus=audio.bus, verbSend=audio.verbSend;
  if (!ctx || !bus) return;
  var out=ctx.createGain(); out.gain.value=1;
  var lp=ctx.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=1050; lp.Q.value=0.3;
  lp.connect(out);
  routeVoice(out,0.55,bus,verbSend);
  var attack=Math.min(0.55,dur*0.32), release=Math.min(0.6,dur*0.4);
  tones.forEach(function(midi){
    [-5,4].forEach(function(cents){
      var osc=ctx.createOscillator();
      osc.type=cents<0?"triangle":"sine";
      osc.frequency.value=midiFreq(midi); osc.detune.value=cents;
      var g=ctx.createGain();
      g.gain.setValueAtTime(0.0001,when);
      g.gain.linearRampToValueAtTime(level,when+attack);
      g.gain.setValueAtTime(level,Math.max(when+attack,when+dur-release));
      g.gain.linearRampToValueAtTime(0.0001,when+dur+0.08);
      osc.connect(g); g.connect(lp);
      osc.start(when); osc.stop(when+dur+0.15);
    });
  });
}
/* Sleigh bell: bright inharmonic cluster + noise tick, kept very quiet. */
function sleighBell(when,vel){
  var ctx=audio.ctx, bus=audio.bus, verbSend=audio.verbSend;
  if (!ctx || !bus) return;
  var out=ctx.createGain(); out.gain.value=1;
  routeVoice(out,0.35,bus,verbSend);
  [5230,7180,9470,12400].forEach(function(f,i){
    var osc=ctx.createOscillator(); osc.type="sine";
    osc.frequency.value=f*(0.98+Math.random()*0.04);
    var g=ctx.createGain(), peak=vel*0.016/(i+1);
    g.gain.setValueAtTime(0.0001,when);
    g.gain.exponentialRampToValueAtTime(Math.max(peak,0.0002),when+0.003);
    g.gain.exponentialRampToValueAtTime(0.0001,when+0.13+i*0.02);
    osc.connect(g); g.connect(out);
    osc.start(when); osc.stop(when+0.22);
  });
  if (audio.noiseBuf){
    var src=ctx.createBufferSource(); src.buffer=audio.noiseBuf;
    var hp=ctx.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=6500;
    var ng=ctx.createGain();
    ng.gain.setValueAtTime(vel*0.020,when);
    ng.gain.exponentialRampToValueAtTime(0.0001,when+0.05);
    src.connect(hp); hp.connect(ng); ng.connect(out);
    src.start(when,Math.random()*0.3); src.stop(when+0.07);
  }
}
/* Chime bell: struck church-bell tone, long decay (Hark! downbeats). */
function chimeBell(midi,when,vel){
  var ctx=audio.ctx, bus=audio.bus, verbSend=audio.verbSend;
  if (!ctx || !bus) return;
  var out=ctx.createGain(); out.gain.value=1;
  routeVoice(out,0.5,bus,verbSend);
  var freq=midiFreq(midi);
  [[1,1,2.6],[2.02,0.55,1.7],[2.74,0.32,1.1],[3.76,0.16,0.7],[5.4,0.07,0.4]].forEach(function(p){
    var osc=ctx.createOscillator(); osc.type="sine";
    osc.frequency.value=freq*p[0];
    var g=ctx.createGain(), peak=Math.max(vel*0.045*p[1],0.0002);
    g.gain.setValueAtTime(0.0001,when);
    g.gain.exponentialRampToValueAtTime(peak,when+0.005);
    g.gain.exponentialRampToValueAtTime(0.0001,when+p[2]);
    osc.connect(g); g.connect(out);
    osc.start(when); osc.stop(when+p[2]+0.05);
  });
}
/* Swing: offbeat eighths land late (Jingle Bells party feel). */
function swingDelay(song,pos){
  if (!song.swing) return 0;
  return Math.abs(pos%1-0.5)<0.001 ? song.beat*song.swing : 0;
}
function songBeats(song){
  if (!song._beats) song._beats=song.notes.reduce(function(a,n){ return a+n[1]; },0);
  return song._beats;
}
/* Brass stab: bright saw stack through a lowpass, short punchy envelope. */
function brassChord(tones,when,dur,vel){
  var ctx=audio.ctx, bus=audio.bus, verbSend=audio.verbSend;
  if (!ctx || !bus) return;
  var out=ctx.createGain(); out.gain.value=1;
  var lp=ctx.createBiquadFilter(); lp.type="lowpass"; lp.Q.value=0.6;
  lp.frequency.setValueAtTime(3400,when);
  lp.frequency.exponentialRampToValueAtTime(1500,when+dur);
  lp.connect(out);
  routeVoice(out,0.30,bus,verbSend);
  tones.forEach(function(midi){
    [-4,3].forEach(function(cents){
      var osc=ctx.createOscillator(); osc.type="sawtooth";
      osc.frequency.value=midiFreq(midi); osc.detune.value=cents;
      var g=ctx.createGain(), peak=vel*0.030;
      g.gain.setValueAtTime(0.0001,when);
      g.gain.exponentialRampToValueAtTime(peak,when+0.018);
      g.gain.setValueAtTime(peak*0.82,when+dur*0.55);
      g.gain.exponentialRampToValueAtTime(0.0001,when+dur);
      osc.connect(g); g.connect(lp);
      osc.start(when); osc.stop(when+dur+0.05);
    });
  });
}
function humanVel(base){ return base*(0.94+Math.random()*0.12); }
function humanTime(when,amt){ return when+(Math.random()*2-1)*(amt||0.007); }
/* One chord segment: pad + bass pattern + arpeggio + bells. */
function scheduleAccompaniment(song,chordName,when,beats,startBeatPos){
  var chord=CHORDS[chordName], beat=song.beat, soft=song.style==="soft";
  var dur=beats*beat;
  if (song.style==="party"){
    /* Jingle Bells party band: ragtime oom-pah piano (bass on the beat,
       chord stab on the swung offbeat), driving sleigh bells, brass stabs.
       No string pad, no slow arpeggio. */
    var total=songBeats(song);
    for (var t=0;t<beats-0.001;t+=0.5){
      var pos=startBeatPos+t, local=pos%total;
      var at=when+t*beat+swingDelay(song,pos);
      var onBeat=Math.abs(t-Math.round(t))<0.001;
      if (onBeat){
        var isRoot=Math.round(pos)%2===0;
        pianoNote(chord.bass+(isRoot?0:7),humanTime(at,0.004),beat*0.92,
          humanVel(isRoot?1.0:0.84),
          { level:0.115, send:0.12, partials:[1,0.62,0.36,0.18] });
      } else {
        chord.tones.forEach(function(tone){
          pianoNote(tone+12,humanTime(at,0.004),beat*0.5,humanVel(0.60),
            { level:0.078, send:0.22, partials:[1,0.5,0.24,0.10] });
        });
      }
      /* sleigh bells drive the whole song, accents on the beat */
      sleighBell(humanTime(at,0.005),humanVel(onBeat?1.05:0.62));
      /* bell shake through the intro and the closing flourish */
      if (local<4 || local>=total-5){
        sleighBell(at+beat*0.25,humanVel(0.72));
        if (local>=total-2) sleighBell(at+beat*0.75,humanVel(0.85));
      }
      /* brass stabs: two-bar downbeats, a syncopated push, flourish hits */
      if ((pos%8===0 && local>=4) || pos%8===6.5 || local===total-5 || local===total-1){
        brassChord(chord.tones.map(function(tone){ return tone+12; }),
          at,beat*(local>=total-1?1.6:0.62),humanVel(0.95));
      }
    }
    return;
  }
  if (song.style==="triumphant"){
    /* Joy to the World: organ pad (low + mid registers), brass chords on
       every downbeat, strong root/fifth bass, sleigh bells on the beat. */
    padChord(chord.tones.map(function(tone){ return tone-12; }),when,dur+beat*0.4,0.030);
    padChord(chord.tones,when,dur+beat*0.4,0.015);
    for (var tt=0;tt<beats-0.001;tt+=0.5){
      var tpos=startBeatPos+tt, tat=when+tt*beat;
      var tonBeat=Math.abs(tt-Math.round(tt))<0.001;
      if (tonBeat){
        var tRoot=Math.round(tpos)%2===0;
        pianoNote(chord.bass+(tRoot?0:7),humanTime(tat,0.004),beat*0.95,
          humanVel(tRoot?1.0:0.82),
          { level:0.12, send:0.14, partials:[1,0.62,0.36,0.18] });
        sleighBell(humanTime(tat,0.005),humanVel(tpos%song.bar===0?0.85:0.5));
      }
      if (tpos%song.bar===0){
        brassChord(chord.tones.map(function(tone){ return tone+12; }),
          tat,beat*1.9,humanVel(0.92));
      }
    }
    return;
  }
  if (song.style==="waltz"){
    /* O Christmas Tree: strings-led 3/4 — bass on one, soft chord
       plucks on two and three, a sleigh bell only on the downbeat. */
    padChord(chord.tones,when,dur+beat*0.5,0.032);
    for (var wt=0;wt<beats-0.001;wt+=1){
      var wpos=startBeatPos+wt, wat=when+wt*beat, wbeat=((wpos%song.bar)+song.bar)%song.bar;
      if (wbeat===0){
        pianoNote(chord.bass,humanTime(wat,0.005),beat*1.6,humanVel(0.92),
          { level:0.105, soft:true, send:0.16, partials:[1,0.6,0.34,0.16] });
        sleighBell(humanTime(wat,0.006),humanVel(0.55));
      } else {
        chord.tones.forEach(function(tone){
          pianoNote(tone+12,humanTime(wat,0.006),beat*0.9,humanVel(0.46),
            { level:0.052, soft:true, send:0.30, hammer:false,
              partials:[1,0.42,0.18,0.07] });
        });
      }
    }
    return;
  }
  if (song.style==="choral"){
    /* Hark!: hymn-like block chords under the melody, string pad, root/
       fifth bass, and a chime bell ringing the chord top on downbeats. */
    padChord(chord.tones,when,dur+beat*0.5,0.024);
    for (var ct=0;ct<beats-0.001;ct+=1){
      var cpos=startBeatPos+ct, cat=when+ct*beat;
      if (Math.round(cpos)%2===0){
        var cRoot=Math.round(cpos)%4===0;
        pianoNote(chord.bass+(cRoot?0:7),humanTime(cat,0.005),beat*1.8,
          humanVel(cRoot?0.95:0.74),
          { level:0.105, send:0.14, partials:[1,0.6,0.34,0.16] });
      }
      chord.tones.forEach(function(tone){
        pianoNote(tone+12,humanTime(cat,0.006),beat*0.95,humanVel(0.44),
          { level:0.054, send:0.30, hammer:false, partials:[1,0.45,0.2,0.08] });
      });
      if (cpos%song.bar===0) chimeBell(chord.tones[2]+24,cat,humanVel(0.9));
    }
    return;
  }
  if (song.style==="folk"){
    /* God Rest Ye Merry: minor folk drive — plucked eighth-note arpeggio
       over a quiet drone pad, root/fifth bass pushing every two beats. */
    padChord(chord.tones,when,dur+beat*0.4,0.012);
    var folkPattern=[0,1,2,1,0,2,1,2];
    for (var ft=0;ft<beats-0.001;ft+=0.5){
      var fpos=startBeatPos+ft, fat=when+ft*beat;
      var fOnBeat=Math.abs(ft-Math.round(ft))<0.001;
      var fTone=chord.tones[folkPattern[Math.round(fpos*2)%folkPattern.length]]+12;
      pianoNote(fTone,humanTime(fat,0.004),beat*0.55,
        humanVel(fpos%song.bar===0?0.72:0.54),
        { level:0.072, send:0.22, partials:[1,0.35,0.12] });
      if (fOnBeat && Math.round(fpos)%2===0){
        var fRoot=Math.round(fpos)%4===0;
        pianoNote(chord.bass+(fRoot?0:7),humanTime(fat,0.004),beat*0.95,
          humanVel(fRoot?0.98:0.78),
          { level:0.11, send:0.12, partials:[1,0.6,0.34,0.16] });
      }
    }
    return;
  }
  padChord(chord.tones,when,dur+beat*0.5,soft?0.034:0.019);
  /* bass: root, then fifth / octave, piano tone so phone speakers hear it */
  var bassStep=soft?3:2, b;
  for (b=0;b<beats;b+=bassStep){
    var isRoot=(b/bassStep)%2===0;
    var bassMidi=chord.bass+(isRoot?0:7);
    pianoNote(bassMidi,humanTime(when+b*beat,0.005),beat*bassStep*0.95,
      humanVel(isRoot?0.95:0.72),
      { level:0.105, soft:soft, send:0.14, partials:[1,0.6,0.34,0.16] });
  }
  /* arpeggiated chord tones above the pad, under the melody */
  var arpStep=soft?1:0.5;
  var pattern=[0,1,2,1], stepIndex=0;
  for (var t=0;t<beats-0.001;t+=arpStep){
    var tone=chord.tones[pattern[stepIndex%pattern.length]]+12;
    var accent=(startBeatPos+t)%song.bar===0;
    pianoNote(tone,humanTime(when+t*beat,0.006),beat*arpStep*1.6,
      humanVel(accent?0.62:0.48),
      { level:soft?0.052:0.062, soft:soft, send:0.30, hammer:false,
        partials:[1,0.42,0.18,0.07] });
    stepIndex++;
  }
  /* sleigh bells, pattern depends on the song */
  if (song.bells!=="none"){
    for (var bt=0;bt<beats-0.001;bt+=0.5){
      var pos=startBeatPos+bt, onBeat=Math.abs(bt-Math.round(bt))<0.001;
      var play=false, vel=0.5;
      if (song.bells==="eighth"){ play=true; vel=onBeat?0.75:0.38; }
      else if (song.bells==="beat" && onBeat){ play=true; vel=(pos%song.bar===0)?0.8:0.52; }
      else if (song.bells==="sparse" && onBeat && pos%3===0){ play=true; vel=0.62; }
      if (song.bells==="chime"){
        /* birthday: a soft glockenspiel on each downbeat instead of sleigh bells */
        if (onBeat && pos%song.bar===0) chimeBell(chord.tones[(pos/song.bar)%3|0]+24,humanTime(when+bt*beat,0.004),humanVel(0.55));
        continue;
      }
      if (play) sleighBell(humanTime(when+bt*beat,0.006),humanVel(vel));
    }
  }
}
function scheduleMusic(){
  var song=SONGS[state.music];
  if (!song || !audio.ctx || !audio.bus) return;
  var horizon=audio.ctx.currentTime+0.45;
  var soft=song.style==="soft" || song.style==="waltz";
  while (audio.nextTime < horizon){
    var note=song.notes[audio.index % song.notes.length];
    if (note[0]>0){
      var accent=(audio.beatPos%song.bar===0);
      var vel=humanVel(accent?1.0:(note[1]>=2?0.94:0.88));
      var at=audio.nextTime+swingDelay(song,audio.beatPos);
      pianoNote(note[0],humanTime(at,soft?0.010:0.006),note[1]*song.beat,vel,
        { level:soft?0.145:(song.style==="party"||song.style==="triumphant"?0.175:0.165),
          soft:soft, send:soft?0.42:0.32 });
      /* party sparkle: glockenspiel octave doubling on held notes and
         through the closing flourish run */
      if (song.style==="party" && (note[1]>=2 || (audio.beatPos%72)>=67)){
        pianoNote(note[0]+12,humanTime(at,0.004),note[1]*song.beat,vel*0.8,
          { level:0.052, send:0.38, hammer:false, partials:[1,0.22,0.06] });
      }
      /* triumphant octave doubling on downbeats and held notes, so the
         opening descending scale rings out over the brass and organ */
      if (song.style==="triumphant" && (accent || note[1]>=2)){
        pianoNote(note[0]+12,humanTime(at,0.004),note[1]*song.beat,vel*0.75,
          { level:0.046, send:0.38, hammer:false, partials:[1,0.22,0.06] });
      }
    }
    audio.nextTime += note[1]*song.beat;
    audio.beatPos += note[1];
    audio.index++;
  }
  while (audio.chordNextTime < horizon){
    var seg=song.chords[audio.chordIndex % song.chords.length];
    scheduleAccompaniment(song,seg[0],audio.chordNextTime,seg[1],audio.chordBeatPos);
    audio.chordNextTime += seg[1]*song.beat;
    audio.chordBeatPos += seg[1];
    audio.chordIndex++;
  }
}
function startMusic(){
  if (state.music==="none"){ stopMusic(); updateMusicUI(); return; }
  ensureAudio();
  if (!audio.ctx){ toast(tr("noAudio")); return; }
  if (audio.ctx.state==="suspended") audio.ctx.resume();
  stopMusic(true);
  newAudioSession();
  audio.playing=true; audio.index=0; audio.beatPos=0;
  audio.chordIndex=0; audio.chordBeatPos=0;
  audio.nextTime=audio.ctx.currentTime+0.08;
  audio.chordNextTime=audio.nextTime;
  scheduleMusic();
  audio.timer=setInterval(scheduleMusic,120);
  updateMusicUI();
}
function stopMusic(keepPlayingFlag){
  if (audio.timer){ clearInterval(audio.timer); audio.timer=null; }
  fadeOutBus(0.16);
  if (!keepPlayingFlag) audio.playing=false;
  updateMusicUI();
}
document.getElementById("muteBtn").addEventListener("click",function(){
  audio.muted=!audio.muted;
  if (audio.master) audio.master.gain.value=audio.muted?0:0.9;
  updateMusicUI();
});
document.getElementById("musicPreviewBtn").addEventListener("click",function(){
  if (state.music==="none"){ toast(tr("noMusicPreview")); return; }
  startMusic();
  toast(tr("previewing",{song:songName()}));
});
document.getElementById("musicStopBtn").addEventListener("click",function(){
  stopMusic(); toast(tr("musicStopped"));
});

/* ================= preview / page flip ================= */
var coverCanvas=document.getElementById("coverCanvas");
var canvas=document.getElementById("card");
var hint=document.getElementById("previewHint");
/* Static inner page is cached; the animation loop only composites the
   cached page plus the effects overlay, so preview stays smooth on phones. */
var innerBase=document.createElement("canvas");
innerBase.width=PAGE_W; innerBase.height=PAGE_H;
var fxStartAt=performance.now(), fxRaf=null;
var fxReducedMotion=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function fxNow(){ return (performance.now()-fxStartAt)/1000; }
function drawInnerPreview(){
  var ctx=canvas.getContext("2d");
  ctx.clearRect(0,0,PAGE_W,PAGE_H);
  ctx.drawImage(innerBase,0,0);
  if (anyFx()) drawInnerFx(ctx,PAGE_W,PAGE_H,fxReducedMotion?2.4:fxNow(),1);
}
var lastVideoPaint=0;
function previewMoving(){ return (anyFx() && !fxReducedMotion) || !!mainVideo(); }
function updateFxLoop(){
  syncVideos();
  var shouldRun=state.page==="inner" && previewMoving() && !document.hidden;
  if (shouldRun && !fxRaf){
    var tick=function(now){
      fxRaf=null;
      if (state.page!=="inner" || !previewMoving() || document.hidden) return;
      var mv=mainVideo(); if (mv && mv._clipGuard) mv._clipGuard();
      if (mv && now-lastVideoPaint>32){
        lastVideoPaint=now;
        renderInner(innerBase.getContext("2d"),PAGE_W,PAGE_H,null);
      }
      drawInnerPreview();
      fxRaf=requestAnimationFrame(tick);
    };
    fxRaf=requestAnimationFrame(tick);
  } else if (!shouldRun && fxRaf){
    cancelAnimationFrame(fxRaf); fxRaf=null;
  }
}
document.addEventListener("visibilitychange",updateFxLoop);
/* animated birthday covers: redraw the cover ~30 fps while it is showing */
var coverRaf=null, lastCoverPaint=0;
function updateCoverLoop(){
  var run=state.page==="cover" && tplDef().animated && !fxReducedMotion && !document.hidden;
  if (run && !coverRaf){
    var step=function(now){
      coverRaf=null;
      if (!(state.page==="cover" && tplDef().animated && !document.hidden)) return;
      if (now-lastCoverPaint>32){ lastCoverPaint=now; renderCover(coverCanvas.getContext("2d"),PAGE_W,PAGE_H,fxNow()); }
      coverRaf=requestAnimationFrame(step);
    };
    coverRaf=requestAnimationFrame(step);
  } else if (!run && coverRaf){ cancelAnimationFrame(coverRaf); coverRaf=null; }
}
document.addEventListener("visibilitychange",updateCoverLoop);
function redraw(){
  ensureCanvasFonts();
  renderCover(coverCanvas.getContext("2d"),PAGE_W,PAGE_H,(tplDef().animated && !fxReducedMotion)?fxNow():null);
  renderInner(innerBase.getContext("2d"),PAGE_W,PAGE_H,null);
  updateCoverLoop();
  drawInnerPreview();
  updateFxLoop();
  hint.textContent = state.page==="cover"
    ? t("hintCover") + (state.music==="none" ? "。" : t("hintCoverMusic"))
    : (state.photos.length
        ? t("hintInnerPhoto")
        : t("hintInnerSample"));
  document.getElementById("dlNote").textContent =
    tr("dlNote");
  document.getElementById("sampleNote").style.display = state.photos.length ? "none" : "";
  syncZoomUI();
}
function setPage(page,playMusic){
  state.page=page;
  document.getElementById("book").classList.toggle("open",page==="inner");
  document.getElementById("dotCover").classList.toggle("on",page==="cover");
  document.getElementById("dotInner").classList.toggle("on",page==="inner");
  document.getElementById("openBtn").textContent = page==="cover" ? t("openCard") : t("closeCard");
  if (page==="inner" && playMusic) startMusic();
  if (page==="cover") stopMusic();
  redraw();
}
function openCard(){ setPage("inner",true); }
function closeCard(){ setPage("cover",false); }
document.getElementById("openBtn").addEventListener("click",function(){
  if (state.page==="cover") openCard(); else closeCard();
});
coverCanvas.addEventListener("click",function(){ openCard(); });

function syncZoomUI(){
  var t=state.transforms[0]||freshT();
  var pct=Math.round(t.zoom*100);
  document.getElementById("zoomRange").value=pct;
  document.getElementById("zoomVal").textContent=pct+"%";
}
function withTemplate(tplId,fn){
  var saved={tpl:state.tpl,font:state.font,deco:state.deco};
  var t=tplDef(tplId);
  state.tpl=tplId; state.font=t.font; state.deco=t.deco;
  fn(t);
  state.tpl=saved.tpl; state.font=saved.font; state.deco=saved.deco;
}
function coverThumb(tplId,scale){
  var c=document.createElement("canvas");
  c.width=PAGE_W*scale; c.height=PAGE_H*scale;
  withTemplate(tplId,function(){ renderCover(c.getContext("2d"),c.width,c.height); });
  return c;
}
function buildShowcase(){
  var wrap=document.getElementById("showcase"); wrap.innerHTML="";
  OCC.showcase.map(function(it){ return [it[0], it[1]||tplDef(it[0]).name]; }).forEach(function(item){
    var btn=document.createElement("button");
    btn.type="button"; btn.className="show-card";
    btn.setAttribute("aria-label",t("useCoverAria",{name:item[1]}));
    btn.appendChild(coverThumb(item[0],0.5));
    var span=document.createElement("span");
    span.innerHTML=item[1]+" <em>· "+t("useThis")+"</em>";
    btn.appendChild(span);
    btn.addEventListener("click",function(){
      applyTemplate(item[0]);
      document.getElementById("editor").scrollIntoView({behavior:"smooth"});
      toast(t("pickedCover",{name:item[1]}));
    });
    wrap.appendChild(btn);
  });
}
function buildTplGrid(){
  var wrap=document.getElementById("tplGroups"); wrap.innerHTML="";
  OCC.groups.forEach(function(group){
    var heading=document.createElement("div");
    heading.className="tpl-group-title";
    heading.textContent=group.title;
    wrap.appendChild(heading);
    var grid=document.createElement("div"); grid.className="tpl-grid cols3";
    TEMPLATES.filter(function(t){ return (t.group||"art")===group.key; }).forEach(function(t){
      var btn=document.createElement("button");
      btn.type="button"; btn.className="tpl"+(state.tpl===t.id?" selected":"");
      btn.setAttribute("aria-pressed",state.tpl===t.id?"true":"false");
      btn.setAttribute("aria-label",tr("useCover",{name:t.name}));
      btn.title=t.name;
      var box=document.createElement("div"); box.className="box";
      box.appendChild(coverThumb(t.id,0.25));
      if (t.animated){ var an=document.createElement("span"); an.className="tpl-anim"; an.textContent=tr("animTag"); box.appendChild(an); }
      btn.appendChild(box);
      btn.addEventListener("click",function(){ applyTemplate(t.id); });
      grid.appendChild(btn);
    });
    wrap.appendChild(grid);
  });
}
function applyTemplate(id){
  var t=tplDef(id);
  state.tpl=id; state.font=t.font;
  state.deco=copyDeco(t.deco);
  syncFontChips(); syncDecoChips();
  buildTplGrid();
  setPage("cover",false);
}
function syncFontChips(){
  Array.prototype.forEach.call(document.getElementById("fontChips").children,function(b){
    b.setAttribute("aria-pressed",b.getAttribute("data-font")===state.font?"true":"false");
  });
}
function syncDecoChips(){
  Array.prototype.forEach.call(document.getElementById("decoChips").children,function(b){
    b.setAttribute("aria-pressed",state.deco[b.getAttribute("data-deco")]?"true":"false");
  });
}
function buildMusicChips(){
  var wrap=document.getElementById("musicChips"); wrap.innerHTML="";
  MUSIC_ORDER.forEach(function(id){
    var b=document.createElement("button");
    b.type="button"; b.className="chip";
    b.textContent = id==="none" ? tr("noMusic") : (SONGS[id].short || SONGS[id].name);
    b.setAttribute("data-music",id);
    b.setAttribute("aria-pressed",state.music===id?"true":"false");
    b.addEventListener("click",function(){
      state.music=id;
      if (id==="none"){ stopMusic(); toast(tr("pickedNoMusicShort")); }
      else { startMusic(); toast(tr("previewingAuto",{song:SONGS[id].name})); }
      updateMusicUI();
    });
    wrap.appendChild(b);
  });
}

/* ================= upload ================= */
var fileInput=document.getElementById("fileInput");
function openPicker(){ fileInput.click(); }
document.getElementById("uploadBtn").addEventListener("click",openPicker);
document.getElementById("heroUpload").addEventListener("click",function(){
  document.getElementById("editor").scrollIntoView({behavior:"smooth"});
  setTimeout(openPicker,350);
});
fileInput.addEventListener("change",function(){
  addFiles(Array.prototype.slice.call(fileInput.files||[]));
  fileInput.value="";
});
function addFiles(files){
  if (!files.length) return;
  var room=3-state.photos.length;
  if (room<=0){ toast(tr("maxPhotos")); return; }
  files.slice(0,room).forEach(function(file){
    var isVideo=/^video\//.test(file.type) || /\.(mov|mp4|m4v|webm)$/i.test(file.name||"");
    if (!isVideo && !/^image\//.test(file.type)){ toast(tr("notMedia")); return; }
    var url=URL.createObjectURL(file);
    if (isVideo){ loadVideo(file,url); return; }
    var done=function(img){
      state.photos.push({img:img,url:url});
      renderPhotoThumbs(); buildTplGrid(); buildShowcase();
      setPage("inner",false);
      toast(tr("photoPlaced"));
    };
    if (window.createImageBitmap){
      createImageBitmap(file,{imageOrientation:"from-image"}).then(done).catch(function(){ loadViaImg(url,done); });
    } else loadViaImg(url,done);
  });
  if (files.length>room) toast(tr("addedFirst",{n:room}));
}
var CLIP_MAX=10;
function loadVideo(file,url){
  var v=document.createElement("video");
  v.muted=true; v.defaultMuted=true; v.loop=true; v.playsInline=true;
  v.setAttribute("playsinline",""); v.setAttribute("muted",""); v.preload="auto";
  var added=false;
  v.addEventListener("loadeddata",function(){
    if (added) return; added=true;
    if (state.photos.length>=3){ URL.revokeObjectURL(url); toast(tr("max3")); return; }
    var longClip=isFinite(v.duration) && v.duration>CLIP_MAX+0.3;
    state.photos.push({img:v,url:url,video:true});
    /* only the first CLIP_MAX seconds are used: loop back before then */
    if (longClip){
      v.loop=false;
      var guard=function(){
        if (v.currentTime>=CLIP_MAX || v.ended){ v.currentTime=0; if (!v.paused || v.ended){ var pr=v.play(); if (pr&&pr.catch) pr.catch(function(){}); } }
      };
      v.addEventListener("timeupdate",guard);
      v.addEventListener("ended",guard);
      v._clipGuard=guard;
    }
    v.addEventListener("seeked",function(){ if (state.page==="inner") redraw(); });
    renderPhotoThumbs(); buildTplGrid(); buildShowcase();
    setPage("inner",false);
    toast(longClip ? tr("clipLong",{n:CLIP_MAX})
          : (state.photos[0].img===v ? tr("clipPlaced") : tr("clipAdded")), longClip?5000:undefined);
  });
  v.addEventListener("error",function(){
    if (added) return;
    URL.revokeObjectURL(url);
    toast(tr("clipBad"),5000);
  });
  v.src=url;
  v.load();
}
function loadViaImg(url,done){
  var img=new Image();
  img.onload=function(){ done(img); };
  img.onerror=function(){ toast(tr("badPhoto")); };
  img.src=url;
}
function renderPhotoThumbs(){
  var wrap=document.getElementById("photoThumbs"); wrap.innerHTML="";
  state.photos.forEach(function(p,idx){
    var btn=document.createElement("button");
    btn.type="button"; btn.className="photo-thumb"+(idx===0?" main":"");
    btn.title=idx===0?tr("mainPhoto"):tr("setMain");
    var img;
    if (p.video){
      img=document.createElement("video"); img.src=p.url; img.muted=true; img.playsInline=true;
      img.setAttribute("playsinline",""); img.preload="metadata"; img.setAttribute("aria-label",tr("uploadedVideo",{n:idx+1}));
      var badge=document.createElement("span"); badge.className="vid-badge"; badge.setAttribute("aria-hidden","true"); badge.textContent="▶";
      btn.appendChild(img); btn.appendChild(badge);
    } else {
      img=document.createElement("img"); img.src=p.url; img.alt=tr("uploadedPhoto",{n:idx+1});
      btn.appendChild(img);
    }
    if (idx===0){ var tag=document.createElement("span"); tag.className="tag"; tag.textContent=tr("mainTag"); btn.appendChild(tag); }
    var rm=document.createElement("span"); rm.className="photo-remove"; rm.textContent="×"; rm.title=tr("remove");
    rm.addEventListener("click",function(ev){
      ev.stopPropagation();
      if (p.video){ p.img.pause(); p.img.removeAttribute("src"); p.img.load(); }
      URL.revokeObjectURL(p.url);
      state.photos.splice(idx,1);
      renderPhotoThumbs(); buildTplGrid(); buildShowcase(); redraw();
    });
    btn.appendChild(rm);
    btn.addEventListener("click",function(){
      if (idx>0){ var tmp=state.photos[0]; state.photos[0]=state.photos[idx]; state.photos[idx]=tmp; }
      renderPhotoThumbs(); buildTplGrid(); buildShowcase();
      setPage("inner",false);
    });
    wrap.appendChild(btn);
  });
}
var uploadBtn=document.getElementById("uploadBtn");
["dragenter","dragover"].forEach(function(ev){
  uploadBtn.addEventListener(ev,function(e){ e.preventDefault(); uploadBtn.classList.add("drag"); });
  canvas.addEventListener(ev,function(e){ e.preventDefault(); });
});
["dragleave","drop"].forEach(function(ev){
  uploadBtn.addEventListener(ev,function(e){ e.preventDefault(); uploadBtn.classList.remove("drag"); });
});
uploadBtn.addEventListener("drop",function(e){ addFiles(Array.prototype.slice.call(e.dataTransfer.files||[])); });
canvas.addEventListener("drop",function(e){ e.preventDefault(); addFiles(Array.prototype.slice.call(e.dataTransfer.files||[])); });

/* ================= inner photo interaction ================= */
var pointers={}, dragStart=null, pinchStart=null, moved=false;
function canvasPos(ev){
  var r=canvas.getBoundingClientRect();
  return { x:(ev.clientX-r.left)/r.width*canvas.width, y:(ev.clientY-r.top)/r.height*canvas.height };
}
canvas.addEventListener("pointerdown",function(ev){
  canvas.setPointerCapture(ev.pointerId);
  var pos=canvasPos(ev);
  pointers[ev.pointerId]=pos;
  moved=false;
  var ids=Object.keys(pointers);
  if (ids.length===1){
    var t=state.transforms[0];
    dragStart={x:pos.x,y:pos.y,ox:t.ox,oy:t.oy};
  } else if (ids.length===2){
    var a=pointers[ids[0]], b=pointers[ids[1]];
    pinchStart={dist:Math.hypot(a.x-b.x,a.y-b.y), zoom:state.transforms[0].zoom};
    dragStart=null;
  }
});
canvas.addEventListener("pointermove",function(ev){
  if (!pointers[ev.pointerId]) return;
  pointers[ev.pointerId]=canvasPos(ev);
  var ids=Object.keys(pointers), t=state.transforms[0];
  if (ids.length===2 && pinchStart){
    var a=pointers[ids[0]], b=pointers[ids[1]];
    t.zoom=clamp(pinchStart.zoom*Math.hypot(a.x-b.x,a.y-b.y)/Math.max(pinchStart.dist,1),1,3);
    moved=true; redraw();
  } else if (ids.length===1 && dragStart && state.photos.length){
    var p=pointers[ev.pointerId], s=innerSlot(PAGE_W,PAGE_H);
    if (Math.abs(p.x-dragStart.x)+Math.abs(p.y-dragStart.y)>6) moved=true;
    t.ox=clamp(dragStart.ox+(p.x-dragStart.x)/s.w,-0.7,0.7);
    t.oy=clamp(dragStart.oy+(p.y-dragStart.y)/s.h,-0.7,0.7);
    redraw();
  }
});
function endPointer(ev){
  var wasDown=!!pointers[ev.pointerId];
  delete pointers[ev.pointerId];
  if (Object.keys(pointers).length<2) pinchStart=null;
  if (Object.keys(pointers).length===0){
    if (wasDown && !moved && !state.photos.length) openPicker();
    dragStart=null;
  }
}
canvas.addEventListener("pointerup",endPointer);
canvas.addEventListener("pointercancel",endPointer);
canvas.addEventListener("wheel",function(ev){
  if (!state.photos.length) return;
  ev.preventDefault();
  var t=state.transforms[0];
  t.zoom=clamp(t.zoom*(ev.deltaY<0?1.07:0.93),1,3);
  redraw();
},{passive:false});

/* ================= controls ================= */
/* where typed words show up: posters carry them on the cover */
function showWordsForEdit(){ if (!OCC.poster) showInnerForEdit(); else if (state.page!=="cover") setPage("cover",false); }
function showInnerForEdit(){ if (state.page!=="inner") setPage("inner",false); }
document.getElementById("zoomRange").addEventListener("input",function(ev){
  state.transforms[0].zoom=ev.target.value/100;
  document.getElementById("zoomVal").textContent=ev.target.value+"%";
  showInnerForEdit(); redraw();
});
document.getElementById("rotateBtn").addEventListener("click",function(){
  var t=state.transforms[0];
  t.rot=(t.rot+90)%360; showInnerForEdit(); redraw();
});
document.getElementById("resetBtn").addEventListener("click",function(){
  state.transforms[0]=freshT(); showInnerForEdit(); redraw();
  toast(tr("posReset"));
});
var presetWrap=document.getElementById("presetChips");
PRESETS.forEach(function(p){
  var b=document.createElement("button");
  b.type="button"; b.className="chip"; b.textContent=p;
  b.setAttribute("aria-pressed",state.headline===p?"true":"false");
  b.addEventListener("click",function(){
    state.headline=p;
    document.getElementById("headlineInput").value=p;
    syncPresets(); redraw();
  });
  presetWrap.appendChild(b);
});
/* ready-made messages (occasions that define msgPresets) */
var msgWrap=document.getElementById("msgChips");
function syncMsgPresets(){
  if (!msgWrap) return;
  Array.prototype.forEach.call(msgWrap.children,function(b,i){
    b.setAttribute("aria-pressed",OCC.msgPresets[i][1]===state.message?"true":"false");
  });
}
if (msgWrap) OCC.msgPresets.forEach(function(p){
  var b=document.createElement("button");
  b.type="button"; b.className="chip"; b.textContent=p[0];
  b.addEventListener("click",function(){
    state.message=p[1];
    document.getElementById("messageInput").value=p[1];
    syncMsgPresets(); showWordsForEdit(); redraw();
  });
  msgWrap.appendChild(b);
});
function syncPresets(){
  Array.prototype.forEach.call(presetWrap.children,function(b){
    b.setAttribute("aria-pressed",b.textContent===state.headline?"true":"false");
  });
}
document.getElementById("headlineInput").addEventListener("input",function(ev){
  state.headline=ev.target.value; syncPresets(); redraw();
});
document.getElementById("messageInput").addEventListener("input",function(ev){
  state.message=ev.target.value; syncMsgPresets(); showWordsForEdit(); redraw();
});
document.getElementById("toInput").addEventListener("input",function(ev){
  state.to=ev.target.value; showWordsForEdit(); redraw();
});
document.getElementById("senderInput").addEventListener("input",function(ev){
  state.sender=ev.target.value; showWordsForEdit(); redraw();
});
/* signature pad: draws live in the editor, then the card redraws from state.sign */
(function(){
  var pad=document.getElementById("signPad"); if (!pad) return;
  var hint=document.getElementById("signHint"), undoBtn=document.getElementById("signUndoBtn"), clearBtn=document.getElementById("signClearBtn");
  var pctx=pad.getContext("2d"), cur=null, dpr=1;
  function size(){
    var r=pad.getBoundingClientRect(); if (!r.width) return;
    dpr=Math.min(window.devicePixelRatio||1,3);
    pad.width=Math.round(r.width*dpr); pad.height=Math.round(r.width/3*dpr);
    paint();
  }
  function paint(){
    var w=pad.width, h=pad.height;
    pctx.clearRect(0,0,w,h);
    pctx.strokeStyle=signStroke(pctx,0,0,w,h); pctx.lineCap="round"; pctx.lineJoin="round"; pctx.lineWidth=Math.max(2.5,w*0.0075);
    var map=function(q){ return [q[0]*w, q[1]*w]; };
    state.sign.forEach(function(st){ if (st.length){ signStrokePath(pctx,st,map); pctx.stroke(); } });
    var ink=signHasInk();
    hint.style.display=ink||cur?"none":"";
    undoBtn.disabled=clearBtn.disabled=!ink;
  }
  function pos(ev){
    var r=pad.getBoundingClientRect();
    return [clamp((ev.clientX-r.left)/r.width,0,1), clamp((ev.clientY-r.top)/r.width,0,1/3)];
  }
  function changed(){ showWordsForEdit(); redraw(); }
  pad.addEventListener("pointerdown",function(ev){
    if (ev.button>0) return;
    ev.preventDefault(); pad.setPointerCapture(ev.pointerId);
    cur=[pos(ev)]; state.sign.push(cur); paint();
  });
  pad.addEventListener("pointermove",function(ev){
    if (!cur) return; ev.preventDefault();
    var evs=ev.getCoalescedEvents?ev.getCoalescedEvents():[ev];
    if (!evs.length) evs=[ev];
    evs.forEach(function(e){
      var p=pos(e), last=cur[cur.length-1];
      if (Math.abs(p[0]-last[0])+Math.abs(p[1]-last[1])>0.002) cur.push(p);
    });
    paint();
  });
  function end(){ if (!cur) return; cur=null; paint(); changed(); }
  pad.addEventListener("pointerup",end);
  pad.addEventListener("pointercancel",end);
  undoBtn.addEventListener("click",function(){ state.sign.pop(); paint(); changed(); });
  clearBtn.addEventListener("click",function(){ state.sign=[]; paint(); changed(); });
  document.getElementById("signColorChips").addEventListener("click",function(ev){
    var b=ev.target.closest("[data-sign-color]"); if (!b) return;
    state.signColor=b.getAttribute("data-sign-color");
    Array.prototype.forEach.call(this.children,function(x){ x.setAttribute("aria-pressed",x===b?"true":"false"); });
    paint(); if (signHasInk()) changed();
  });
  window.addEventListener("resize",size);
  if (window.ResizeObserver) new ResizeObserver(size).observe(pad);
  size();
})();

var ageInput=document.getElementById("ageInput");
if (ageInput) ageInput.addEventListener("input",function(ev){
  var v=ev.target.value.replace(/[^0-9]/g,"").slice(0,3);
  if (v!==ev.target.value) ev.target.value=v;
  state.age=v; if (state.page!=="cover") setPage("cover",false); else redraw();
});
document.getElementById("fontChips").addEventListener("click",function(ev){
  var btn=ev.target.closest("[data-font]"); if (!btn) return;
  state.font=btn.getAttribute("data-font");
  syncFontChips(); redraw();
});
function syncFxChips(){
  Array.prototype.forEach.call(document.getElementById("fxChips").children,function(b){
    b.setAttribute("aria-pressed",state.fx[b.getAttribute("data-fx")]?"true":"false");
  });
}
document.getElementById("fxChips").addEventListener("click",function(ev){
  var btn=ev.target.closest("[data-fx]"); if (!btn) return;
  var key=btn.getAttribute("data-fx");
  state.fx[key]=!state.fx[key];
  syncFxChips();
  /* jump to the inner page (without music) so the effect is visible at once */
  if (state.page!=="inner") setPage("inner",false); else redraw();
  updateVideoNote();
  toast(state.fx[key]
    ? tr("fxOn",{list:fxNames().join(tr("listSep"))})
    : (anyFx() ? tr("fxSomeOff",{list:fxNames().join(tr("listSep"))}) : tr("fxAllOff")));
});
document.getElementById("decoChips").addEventListener("click",function(ev){
  var btn=ev.target.closest("[data-deco]"); if (!btn) return;
  var key=btn.getAttribute("data-deco");
  state.deco[key]=!state.deco[key];
  syncDecoChips();
  setPage("cover",false);
});

/* ================= download / share ================= */
function exportCanvas(kind){
  var c=document.createElement("canvas"), x;
  if (kind==="spread"){
    c.width=2400; c.height=1680;
    renderSpread(c.getContext("2d"),c.width,c.height);
  } else {
    c.width=1500; c.height=2100;
    x=c.getContext("2d");
    if (kind==="cover") renderCover(x,c.width,c.height);
    else renderInner(x,c.width,c.height,2.4);
  }
  return addBrandStrip(c);
}
/* thin brand strip under a downloaded or shared image: added below the
   card, never on top of it, so it can't cover a title or a signature */
function addBrandStrip(src){
  var sh=Math.round(Math.min(src.width,src.height)*0.04);
  var c=document.createElement("canvas");
  c.width=src.width; c.height=src.height+sh;
  var x=c.getContext("2d");
  x.drawImage(src,0,0);
  x.fillStyle="#0c2b1e"; x.fillRect(0,src.height,c.width,sh);
  x.font=bodyFont(Math.round(sh*0.42),700);
  x.fillStyle="#faf5ea"; x.textAlign="center"; x.textBaseline="middle";
  x.fillText(t("madeWith"),c.width/2,src.height+sh/2+1);
  return c;
}
/* text sent with a shared card: the headline plus a tappable link back */
function shareText(){
  var en=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
  var url="https://greetingz.billionstudio.app"+(en?"/en/":"/");
  return (state.headline ? state.headline+"\n\n" : "")+t("shareVia")+" "+url;
}
var KIND_LABEL={ cover:t("pageCover"), inner:t("pageInner"), spread:t("kindSpread") };
var FILE_PREFIX=t("filePrefix");
/* anonymous card counter: date, card type and format only (see privacy.html).
   Fire-and-forget; a failure never affects the card. */
function logCard(kind){
  try {
    if (!navigator.sendBeacon || location.protocol!=="https:") return;
    var lang=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0?"en":"zh";
    navigator.sendBeacon("/api/event",JSON.stringify({o:OCC_ID,k:kind,l:lang}));
  } catch(e){}
}
var KIND_FILE={ cover:FILE_PREFIX+"-cover.png", inner:FILE_PREFIX+"-inside.png", spread:FILE_PREFIX+"-open.png" };
var exportBlob=null, exportUrl=null, exportName=FILE_PREFIX+"-open.png", exportKind="spread";
function setExportStatus(msg){
  var el=document.getElementById("exportStatus");
  el.textContent=msg||"";
  el.classList.toggle("show",!!msg);
  if (msg && el.scrollIntoView) el.scrollIntoView({block:"nearest"});
}
function openExport(kind){
  var c=exportCanvas(kind);
  c.toBlob(function(blob){
    if (!blob){ toast(tr("imgFail")); return; }
    exportBlob=blob; exportKind=kind;
    logCard("png-"+kind);
    if (exportUrl) URL.revokeObjectURL(exportUrl);
    exportUrl=URL.createObjectURL(blob);
    exportName=KIND_FILE[kind];
    var img=document.getElementById("exportImg");
    img.src=exportUrl;
    img.style.maxWidth = kind==="spread" ? "100%" : "340px";
    document.getElementById("exportDesc").innerHTML =
      KIND_LABEL[kind]+" · "+c.width+" × "+c.height+" PNG"+tr("paren",{x:exportName})+"<br>"+tr("imgNotSaved");
    setExportStatus("");
    document.getElementById("exportModal").classList.add("open");
    document.getElementById("exportShare").focus();
  },"image/png");
}
function triggerDownload(){
  if (!exportUrl) return false;
  var a=document.createElement("a");
  a.href=exportUrl; a.download=exportName;
  document.body.appendChild(a); a.click(); a.remove();
  return true;
}
document.getElementById("exportShare").addEventListener("click",function(){
  if (!exportBlob){ setExportStatus(tr("imgNotReady")); return; }
  var file=null;
  try { file=new File([exportBlob],exportName,{type:"image/png"}); } catch(e){ file=null; }
  if (file && navigator.canShare && navigator.share && navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:t("wish"),text:shareText()}).then(function(){
      setExportStatus(tr("imgDone"));
      toast(tr("doneShare"),4500);
    }).catch(function(err){
      if (err && err.name==="AbortError"){
        setExportStatus(tr("imgCancel"));
      } else {
        setExportStatus(tr("imgShareFail"));
      }
    });
  } else {
    setExportStatus(tr("imgNoShare",{file:exportName}));
  }
});
document.getElementById("exportDownload").addEventListener("click",function(){
  if (!triggerDownload()){
    setExportStatus(tr("imgNotReady"));
    return;
  }
  setExportStatus(tr("imgDownloading",{file:exportName}));
  toast(tr("downloaded"),6000);
});
document.getElementById("exportClose").addEventListener("click",function(){
  document.getElementById("exportModal").classList.remove("open");
});
document.getElementById("exportModal").addEventListener("click",function(ev){
  if (ev.target===this) this.classList.remove("open");
});
document.getElementById("dlCover").addEventListener("click",function(){ openExport("cover"); });
document.getElementById("dlInner").addEventListener("click",function(){ openExport("inner"); });
document.getElementById("dlSpread").addEventListener("click",function(){ openExport("spread"); });
/* 分享完成品：只喺最後一步出現，分享嘅係打開版（封面＋內頁並排） */
var SHARE_KIND=OCC.shareKind||"spread";
document.getElementById("shareBtn").addEventListener("click",function(){
  exportCanvas(SHARE_KIND).toBlob(function(blob){
    if (!blob){ toast(tr("imgFail")); return; }
    var file=new File([blob],KIND_FILE[SHARE_KIND],{type:"image/png"});
    logCard("share");
    if (navigator.canShare && navigator.share && navigator.canShare({files:[file]})){
      navigator.share({files:[file],title:t("wish"),text:shareText()}).then(function(){
        toast(tr("doneShareSpread"),4500);
      }).catch(function(err){
        if (!err || err.name!=="AbortError") openExport(SHARE_KIND);
      });
    } else {
      openExport(SHARE_KIND);
      toast(tr("noShareSpread"),5000);
    }
  },"image/png");
});

/* ================= export video (flip + music, recorded on-device) ================= */
/* Timeline: cover hold (1.5s on the 8s cut, 2s on longer cuts) -> flip
   open 1.2s -> inner hold to the chosen length (8 / 15 / 30s). The music
   scheduler already loops the song, so longer cuts keep playing and only
   fade out over the last second.
   Canvas captureStream for picture, WebAudio MediaStreamDestination for the
   music-box track, MediaRecorder to mux. MP4 first (WhatsApp-friendly),
   WebM only when the browser cannot record MP4. Nothing leaves the device. */
var VIDEO_W=720, VIDEO_H=1008;
function videoTotal(){ return state.videoLen||15; }
function videoCoverEnd(){ return tplDef().animated ? (videoTotal()<=8 ? 2.5 : (videoTotal()>=30 ? 5.0 : 4.0)) : (videoTotal()<=8 ? 1.5 : 2.0); }
function videoFlipEnd(){ return videoCoverEnd()+1.2; }
var videoMimeCache=undefined;
function pickVideoMime(){
  if (videoMimeCache!==undefined) return videoMimeCache;
  videoMimeCache=null;
  if (window.MediaRecorder && HTMLCanvasElement.prototype.captureStream &&
      typeof MediaRecorder.isTypeSupported==="function"){
    var candidates=[
      "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
      "video/mp4;codecs=h264,aac",
      "video/mp4",
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm"
    ];
    for (var i=0;i<candidates.length;i++){
      try {
        if (MediaRecorder.isTypeSupported(candidates[i])){
          var isMp4=candidates[i].indexOf("video/mp4")===0;
          videoMimeCache={ mime:candidates[i], type:isMp4?"video/mp4":"video/webm",
            ext:isMp4?"mp4":"webm", label:isMp4?"MP4":"WebM" };
          break;
        }
      } catch(e){ /* keep trying the next candidate */ }
    }
  }
  return videoMimeCache;
}
function updateVideoNote(){
  var el=document.getElementById("videoNote");
  if (!el) return;
  var fmt=pickVideoMime();
  if (!fmt){
    el.innerHTML=tr("noRecNote");
    return;
  }
  var len=videoTotal(), sizeMb=(len*0.45).toFixed(0);
  var lenPart=tr("vidLenNote",{n:len,mb:sizeMb,fmt:(fmt.ext==="mp4" ? " · MP4" : "")});
  var warn = fmt.ext==="mp4" ? "" :
    tr("webmWarn");
  var musicPart = state.music==="none"
    ? tr("vidNoMusic")
    : tr("vidMusicNote",{song:songName()});
  el.innerHTML=lenPart+musicPart+warn;
}

/* falling snow (or golden sparkles for the Australian summer cover) */
function makeVideoParticles(scene){
  var rand=mulberry(20261225), parts=[], i;
  var n = (scene==="australia") ? 46 : 95;
  for (i=0;i<n;i++){
    parts.push({ x:rand(), y:rand(), r:1.6+rand()*3.4, speed:0.028+rand()*0.05,
      sway:0.6+rand()*1.6, phase:rand()*Math.PI*2, alpha:0.35+rand()*0.6 });
  }
  return parts;
}
function drawVideoParticles(ctx,W,H,parts,t,scene,fade){
  if (fade<=0) return;
  var summer=(scene==="australia");
  if (OCC.particles==="confetti"){
    parts.forEach(function(p,k){
      var y=((p.y + t*p.speed) % 1.08 - 0.04) * H;
      var x=(p.x + Math.sin(t*p.sway+p.phase)*0.014) * W, sc=W/720;
      ctx.save(); ctx.translate(x,y); ctx.rotate(t*2+p.phase); ctx.scale(1,Math.cos(t*2.6+p.phase));
      ctx.globalAlpha=Math.min(1,p.alpha+0.2)*fade; ctx.fillStyle=BD_PARTY[k%BD_PARTY.length];
      ctx.fillRect(-p.r*2*sc,-p.r*sc,p.r*4*sc,p.r*2*sc);
      ctx.restore();
    });
    ctx.globalAlpha=1;
    return;
  }
  if (OCC.particles==="sparks"){
    parts.forEach(function(p,k){
      var y=((p.y + t*p.speed*0.7) % 1.08 - 0.04) * H, x=(p.x + Math.sin(t*p.sway+p.phase)*0.012) * W;
      var tw=0.35+0.65*Math.max(0,Math.sin(t*4+p.phase*3));
      ctx.globalAlpha=Math.min(1,p.alpha+0.2)*fade*tw; ctx.fillStyle=k%3?"#f6d58e":"#fff6dc";
      circ(ctx,x,y,p.r*0.8*(W/720));
    });
    ctx.globalAlpha=1;
    return;
  }
  if (OCC.particles==="petals"){
    parts.forEach(function(p,k){
      if (k%2) return;
      var y=((p.y + t*p.speed) % 1.08 - 0.04) * H, x=(p.x + Math.sin(t*p.sway+p.phase)*0.02) * W;
      tyPetal(ctx,x,y,(5+p.r*2.4)*(W/720),t*0.9+p.phase,0.45+0.5*Math.abs(Math.cos(t*1.3+p.phase)),PETAL_PAL[k%4],Math.min(1,p.alpha+0.2)*fade);
    });
    return;
  }
  parts.forEach(function(p){
    var y=((p.y + t*p.speed) % 1.08 - 0.04) * H;
    var x=(p.x + Math.sin(t*p.sway+p.phase)*0.012) * W;
    var tw=summer ? (0.55+0.45*Math.sin(t*3+p.phase*3)) : 1;
    ctx.globalAlpha=p.alpha*fade*tw;
    ctx.fillStyle=summer?"#ffd98a":"#ffffff";
    circ(ctx,x,y,p.r*(W/720));
  });
  ctx.globalAlpha=1;
}
function drawVideoPage(ctx,W,H,page,scaleX,shade){
  /* one page of the book rotating around the centre spine (rotateY in 2D) */
  var s=Math.max(scaleX,0.001);
  ctx.save();
  ctx.translate(W/2,H/2);
  ctx.scale(s,1+(1-s)*0.018);
  ctx.shadowColor="rgba(0,0,0,0.45)"; ctx.shadowBlur=42; ctx.shadowOffsetY=16;
  ctx.fillStyle="#123a29";
  ctx.fillRect(-W/2,-H/2,W,H);
  ctx.shadowColor="transparent"; ctx.shadowBlur=0; ctx.shadowOffsetY=0;
  ctx.drawImage(page,-W/2,-H/2,W,H);
  if (shade>0){
    var g=ctx.createLinearGradient(-W/2,0,W/2,0);
    g.addColorStop(0,"rgba(4,16,10,"+(shade*0.55)+")");
    g.addColorStop(0.5,"rgba(4,16,10,"+(shade*0.12)+")");
    g.addColorStop(1,"rgba(4,16,10,"+(shade*0.65)+")");
    ctx.fillStyle=g; ctx.fillRect(-W/2,-H/2,W,H);
  }
  ctx.restore();
}
function drawVideoFrame(ctx,W,H,cover,inner,parts,scene,t){
  var coverEnd=videoCoverEnd(), flipEnd=videoFlipEnd(), total=videoTotal();
  if (t<coverEnd){
    ctx.drawImage(cover,0,0,W,H);
    if (!tplDef().animated) drawVideoParticles(ctx,W,H,parts,t,scene,1);
  } else if (t<flipEnd){
    var p=(t-coverEnd)/(flipEnd-coverEnd);
    var eased=p<0.5 ? 2*p*p : 1-Math.pow(-2*p+2,2)/2;
    var s=Math.cos(eased*Math.PI);
    var g=ctx.createLinearGradient(0,0,0,H);
    var fb=OCC.flipBg||["#0e3323","#0c2b1e","#081f15"];
    g.addColorStop(0,fb[0]); g.addColorStop(0.55,fb[1]); g.addColorStop(1,fb[2]);
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    drawVideoParticles(ctx,W,H,parts,t,scene,0.9);
    if (s>=0) drawVideoPage(ctx,W,H,cover,s,1-s);
    else drawVideoPage(ctx,W,H,inner,-s,1+s);
  } else {
    var q=(t-flipEnd)/(total-flipEnd);
    var zoomAmt=total>=30 ? 0.03 : 0.04;
    var zoom=1+zoomAmt*(q<0.5 ? 2*q*q : 1-Math.pow(-2*q+2,2)/2);
    var dw=W*zoom, dh=H*zoom;
    ctx.drawImage(inner,(W-dw)/2,(H-dh)/2,dw,dh);
    /* inner-page effects keep moving in the recording, fading in as the
       card finishes opening; same zoom transform as the page itself */
    if (anyFx()){
      var fxT=t-flipEnd;
      ctx.save();
      ctx.translate(W/2,H/2); ctx.scale(zoom,zoom); ctx.translate(-W/2,-H/2);
      drawInnerFx(ctx,W,H,fxT+1.2,Math.min(1,fxT/0.6));
      ctx.restore();
    }
  }
  /* small brand tag at the top for the last 3 seconds, so a shared video
     says where it was made; at the top so it never covers a signature */
  var tagIn=t-(total-3);
  if (tagIn>0) drawVideoTag(ctx,W,H,Math.min(1,tagIn/0.5));
}
function drawVideoTag(ctx,W,H,alpha){
  var u=W/720, label=t("madeWith"), fs=17*u;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.font=bodyFont(fs,700);
  var tw=ctx.measureText(label).width, pw=tw+36*u, ph=36*u, x=(W-pw)/2, y=14*u;
  ctx.fillStyle="rgba(12,43,30,0.82)";
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x,y,pw,ph,ph/2); else ctx.rect(x,y,pw,ph);
  ctx.fill();
  ctx.fillStyle="#faf5ea"; ctx.textAlign="center"; ctx.textBaseline="middle";
  ctx.fillText(label,W/2,y+ph/2+1*u);
  ctx.restore();
}

var recording=null;
var videoBlob=null, videoUrl=null, videoName=FILE_PREFIX+".mp4", videoFmt=null;
function setVideoStatus(msg){
  var el=document.getElementById("videoStatus");
  el.textContent=msg||"";
  el.classList.toggle("show",!!msg);
  if (msg && el.scrollIntoView) el.scrollIntoView({block:"nearest"});
}
function finishRecordingCleanup(){
  if (!recording) return;
  if (recording.raf) cancelAnimationFrame(recording.raf);
  if (recording.endTimer) clearTimeout(recording.endTimer);
  stopMusic();
  if (recording.recDest && audio.master){
    try { audio.master.disconnect(recording.recDest); } catch(e){}
  }
  if (audio.master) audio.master.gain.value=audio.muted?0:0.9;
  document.getElementById("recordModal").classList.remove("open");
  document.getElementById("exportVideoBtn").disabled=false;
  recording=null;
  updateMusicUI();
  syncVideos();
}
function startVideoExport(){
  if (recording) return;
  var fmt=pickVideoMime();
  if (!fmt){
    updateVideoNote();
    toast(tr("noRec"),6000);
    document.getElementById("videoNote").scrollIntoView({block:"center"});
    return;
  }
  /* pre-render both pages once, then animate between the stills */
  var cover=document.createElement("canvas"); cover.width=VIDEO_W; cover.height=VIDEO_H;
  renderCover(cover.getContext("2d"),VIDEO_W,VIDEO_H);
  var inner=document.createElement("canvas"); inner.width=VIDEO_W; inner.height=VIDEO_H;
  renderInner(inner.getContext("2d"),VIDEO_W,VIDEO_H);
  var scene=tplDef().scene;
  var parts=makeVideoParticles(scene);
  var recCanvas=document.getElementById("recordCanvas");
  var rctx=recCanvas.getContext("2d");
  drawVideoFrame(rctx,VIDEO_W,VIDEO_H,cover,inner,parts,scene,0);

  /* stop any preview music first so the recording never overlaps it */
  stopMusic();

  var tracks=[], recDest=null, musicRecorded=false;
  try { tracks=recCanvas.captureStream(30).getVideoTracks(); }
  catch(e){ tracks=[]; }
  if (!tracks.length){
    toast(tr("noRecCanvas"),6000);
    return;
  }
  if (state.music!=="none"){
    ensureAudio();
    if (audio.ctx && audio.ctx.createMediaStreamDestination){
      if (audio.ctx.state==="suspended") audio.ctx.resume();
      recDest=audio.ctx.createMediaStreamDestination();
      audio.master.connect(recDest);
      /* record at full volume even if the preview was muted */
      audio.master.gain.value=0.9;
      tracks=tracks.concat(recDest.stream.getAudioTracks());
      musicRecorded=true;
    }
  }
  var recorder;
  try {
    recorder=new MediaRecorder(new MediaStream(tracks),{
      mimeType:fmt.mime, videoBitsPerSecond:5000000, audioBitsPerSecond:128000
    });
  } catch(e){
    if (recDest && audio.master){ try { audio.master.disconnect(recDest); } catch(e2){} }
    if (audio.master) audio.master.gain.value=audio.muted?0:0.9;
    toast(tr("noRecVideo"),6000);
    return;
  }
  recording={ recorder:recorder, chunks:[], cancelled:false, raf:null, endTimer:null,
    recDest:recDest, fmt:fmt, musicRecorded:musicRecorded, startAt:0 };
  recorder.ondataavailable=function(ev){ if (ev.data && ev.data.size) recording.chunks.push(ev.data); };
  recorder.onerror=function(){
    var wasCancelled=recording && recording.cancelled;
    finishRecordingCleanup();
    if (!wasCancelled) toast(tr("recFail"),6000);
  };
  recorder.onstop=function(){
    var rec=recording;
    var chunks=rec ? rec.chunks : [];
    var cancelled=rec ? rec.cancelled : true;
    finishRecordingCleanup();
    if (cancelled){ toast(tr("recCancelled")); return; }
    var blob=new Blob(chunks,{type:fmt.type});
    if (!blob.size){ toast(tr("recFail"),6000); return; }
    openVideoResult(blob,fmt,musicRecorded);
  };

  document.getElementById("exportVideoBtn").disabled=true;
  document.getElementById("recordFill").style.width="0%";
  document.getElementById("recordStatus").textContent=tr("recProgress",{n:1,total:videoTotal()});
  document.getElementById("recordStage").textContent=tr("pageCover");
  document.getElementById("recordModal").classList.add("open");
  document.getElementById("recordCancel").focus();

  var recVid=mainVideo();
  if (recVid){ recVid.pause(); try{ recVid.currentTime=0; }catch(e){} }
  recording.video=recVid; recording.videoStarted=false; recording.innerCanvas=inner;
  recorder.start(250);
  if (musicRecorded) startMusic();
  recording.startAt=performance.now();
  var tick=function(){
    if (!recording) return;
    var t=(performance.now()-recording.startAt)/1000, total=videoTotal();
    if (tplDef().animated && t<videoFlipEnd()) renderCover(cover.getContext("2d"),VIDEO_W,VIDEO_H,t);
    if (t>=total){
      drawVideoFrame(rctx,VIDEO_W,VIDEO_H,cover,inner,parts,scene,total-0.001);
      document.getElementById("recordFill").style.width="100%";
      document.getElementById("recordStatus").textContent=tr("recProgress",{n:total,total:total});
      document.getElementById("recordStage").textContent=tr("recAlmost");
      recording.endTimer=setTimeout(function(){
        if (recording && recording.recorder.state!=="inactive") recording.recorder.stop();
      },160);
      return;
    }
    if (recording.video && recording.video._clipGuard) recording.video._clipGuard();
    if (recording.video && t>=videoCoverEnd()-0.2){
      if (!recording.videoStarted){
        recording.videoStarted=true;
        var pr=recording.video.play(); if (pr && pr.catch) pr.catch(function(){});
      }
      renderInner(inner.getContext("2d"),VIDEO_W,VIDEO_H);
    }
    drawVideoFrame(rctx,VIDEO_W,VIDEO_H,cover,inner,parts,scene,t);
    document.getElementById("recordFill").style.width=(t/total*100)+"%";
    document.getElementById("recordStatus").textContent=
      tr("recProgress",{n:Math.min(total,Math.floor(t)+1),total:total});
    document.getElementById("recordStage").textContent =
      t<videoCoverEnd() ? tr("pageCover") : (t<videoFlipEnd() ? tr("recFlip") : tr("recInner"));
    /* gentle music fade-out over the last second */
    if (musicRecorded && audio.master && t>total-1){
      audio.master.gain.value=0.9*Math.max(0,total-t);
    }
    recording.raf=requestAnimationFrame(tick);
  };
  recording.raf=requestAnimationFrame(tick);
}
document.querySelectorAll("#videoLenChips .chip").forEach(function(b){
  b.addEventListener("click",function(){
    state.videoLen=parseInt(b.getAttribute("data-vlen"),10)||15;
    document.querySelectorAll("#videoLenChips .chip").forEach(function(x){
      x.setAttribute("aria-pressed",x===b?"true":"false");
    });
    updateVideoNote();
    toast(tr("vidLenToast",{n:state.videoLen}));
  });
});
document.getElementById("exportVideoBtn").addEventListener("click",startVideoExport);
document.getElementById("recordCancel").addEventListener("click",function(){
  if (!recording) return;
  recording.cancelled=true;
  if (recording.raf) cancelAnimationFrame(recording.raf);
  if (recording.endTimer) clearTimeout(recording.endTimer);
  if (recording.recorder.state!=="inactive") recording.recorder.stop();
  else finishRecordingCleanup();
});

function openVideoResult(blob,fmt,musicRecorded){
  videoBlob=blob; videoFmt=fmt;
  logCard("video");
  videoName=FILE_PREFIX+"."+fmt.ext;
  if (videoUrl) URL.revokeObjectURL(videoUrl);
  videoUrl=URL.createObjectURL(blob);
  var video=document.getElementById("videoPreview");
  video.src=videoUrl;
  var sizeMb=(blob.size/1048576).toFixed(1);
  var musicPart = state.music==="none"
    ? tr("vidNoMusicDesc")
    : (musicRecorded ? tr("vidMusicDesc",{song:songName()}) : tr("vidMusicFail"));
  document.getElementById("videoDesc").innerHTML =
    tr("vidDesc",{n:videoTotal(),fmt:fmt.label,file:videoName,mb:sizeMb})+musicPart+
    tr("vidCheck")+
    (fmt.ext==="webm" ? tr("vidWebm") : "");
  document.getElementById("videoDownloadText").innerHTML =
    tr("vidDlBtn",{fmt:fmt.label})+"<small>"+tr("filesHint")+"</small>";
  setVideoStatus("");
  document.getElementById("videoModal").classList.add("open");
  document.getElementById("videoShare").focus();
  var played=video.play();
  if (played && played.catch) played.catch(function(){ /* user presses play */ });
}
function closeVideoModal(){
  var video=document.getElementById("videoPreview");
  video.pause();
  document.getElementById("videoModal").classList.remove("open");
}
document.getElementById("videoShare").addEventListener("click",function(){
  if (!videoBlob){ setVideoStatus(tr("vidNotReady")); return; }
  var file=null;
  try { file=new File([videoBlob],videoName,{type:videoFmt.type}); } catch(e){ file=null; }
  if (file && navigator.canShare && navigator.share && navigator.canShare({files:[file]})){
    navigator.share({files:[file],title:t("wish"),text:shareText()}).then(function(){
      setVideoStatus(tr("vidDone"));
      toast(tr("vidDoneShare"),4500);
    }).catch(function(err){
      if (err && err.name==="AbortError"){
        setVideoStatus(tr("vidCancel"));
      } else {
        setVideoStatus(tr("vidShareFail",{file:videoName}));
      }
    });
  } else {
    setVideoStatus(tr("vidNoShare",{file:videoName}));
  }
});
document.getElementById("videoDownload").addEventListener("click",function(){
  if (!videoUrl){ setVideoStatus(tr("vidNotReady")); return; }
  var a=document.createElement("a");
  a.href=videoUrl; a.download=videoName;
  document.body.appendChild(a); a.click(); a.remove();
  setVideoStatus(tr("vidDownloading",{file:videoName}));
  toast(tr("downloaded"),6000);
});
document.getElementById("videoClose").addEventListener("click",closeVideoModal);
/* finished: close the result and go back to the top of the page, where the
   occasion menu is, so people can leave or start another card */
function doneToTop(){
  var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({top:0,behavior:reduce?"auto":"smooth"});
  var nav=document.querySelector(".occ-nav a");
  if (nav) setTimeout(function(){ nav.focus({preventScroll:true}); },reduce?0:400);
}
document.getElementById("videoCloseDone").addEventListener("click",function(){ closeVideoModal(); doneToTop(); });
document.getElementById("exportCloseDone").addEventListener("click",function(){
  document.getElementById("exportModal").classList.remove("open"); doneToTop();
});
document.getElementById("videoModal").addEventListener("click",function(ev){
  if (ev.target===this) closeVideoModal();
});

/* ================= toast / init ================= */
var toastTimer=null;
function toast(msg,ms){
  var el=document.getElementById("toast");
  el.textContent=msg; el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ el.classList.remove("show"); },ms||2800);
}
if (OCC_ID==="birthday" || OCC_ID==="thankyou" || OCC_ID==="newyear" || OCC_ID==="cny" || OCC_ID==="solstice" || OCC_ID==="anniversary"){
  /* the placeholder photo is a crop of one of the cover paintings */
  sampleImg=document.createElement("canvas"); sampleImg.width=900; sampleImg.height=900;
  (function(){ var sx=sampleImg.getContext("2d"); sx.fillStyle="#fbf3ec"; sx.fillRect(0,0,900,900);
    var im=new Image(); im.onload=function(){ sx.drawImage(im,0,0,900,900); try{ redraw(); }catch(e){} };
    im.src=ASSET_BASE+({thankyou:"img/tySample.webp",newyear:"img/nySample.webp",cny:"img/cnySample.webp",solstice:"img/dzSample.webp",anniversary:"img/annSample.webp"}[OCC_ID]||"img/bdSample.webp"); })();
} else makeSample();
document.getElementById("headlineInput").value=state.headline;
document.getElementById("messageInput").value=state.message;
document.getElementById("senderInput").value=state.sender;
syncPresets(); syncMsgPresets(); syncFontChips(); syncFxChips(); syncDecoChips();
buildShowcase();
buildTplGrid();
buildMusicChips();
updateMusicUI();
redraw();
if (document.fonts && document.fonts.ready){
  document.fonts.ready.then(function(){ buildShowcase(); buildTplGrid(); redraw(); });
}

/* Narrow screens: the finished card sits after step 3, so while someone is
   working through the steps, offer a one-tap jump down to it. */
(function(){
  var jump=document.getElementById("jumpPreview"),
      col=document.getElementById("previewCol"),
      editor=document.getElementById("editor"),
      wide=window.matchMedia("(min-width:1180px)"), ticking=false;
  function update(){
    ticking=false;
    if (wide.matches){ jump.hidden=true; return; }
    var vh=window.innerHeight,
        inEditor=editor.getBoundingClientRect().top < vh*0.5,
        previewBelow=col.getBoundingClientRect().top > vh-40;
    jump.hidden=!(inEditor && previewBelow);
  }
  function onScroll(){ if (!ticking){ ticking=true; requestAnimationFrame(update); } }
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  jump.addEventListener("click",function(ev){
    ev.preventDefault();
    col.scrollIntoView({behavior:"smooth",block:"start"});
  });
  update();
})();

/* small hook for js/group.js (group cards): lets it reuse the card preview,
   templates and signature drawing without touching the editor itself */
window.GZ_API={
  state:state, occasion:OCC_ID, t:t, tplDef:tplDef, redraw:redraw, setPage:setPage,
  applyTemplate:applyTemplate, drawSignature:drawSignature, signHasInk:signHasInk,
  setTexts:function(o){
    ["headline","to","message","sender"].forEach(function(k){ if (o[k]!==undefined) state[k]=o[k]; });
    var ids={headline:"headlineInput",to:"toInput",message:"messageInput",sender:"senderInput"};
    Object.keys(ids).forEach(function(k){ var el=document.getElementById(ids[k]); if (el) el.value=state[k]; });
    redraw();
  },
  clearSign:function(){ state.sign=[]; var b=document.getElementById("signClearBtn"); if (b){ b.disabled=false; b.click(); } }
};
document.dispatchEvent(new Event("gz:ready"));
})();
