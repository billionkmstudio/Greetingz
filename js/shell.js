/* Editor + modal markup shared by every occasion page.
   Each occasion page (index.html, birthday.html, ...) keeps its own <head>
   meta and hero for search engines and link previews, then this fills
   <div id="app"> before js/app.js wires everything up. */
window.GZ_shellHTML = function(t, opts){
  function chips(list, attr){
    return list.map(function(c){
      return '<button class="chip" type="button" data-'+attr+'="'+c.key+'" aria-pressed="false">'+c.label+'</button>';
    }).join("");
  }
  var ICON_EYE='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_PLAY='<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8v14.4c0 .9 1 1.5 1.8 1L20 13a1.2 1.2 0 0 0 0-2L8.8 3.8C8 3.3 7 3.9 7 4.8Z"/></svg>';
  var ICON_SHARE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.4 10.8 6.7-4M8.4 13.2l6.7 4"/></svg>';
  var ICON_PHOTO='<svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m5 19 5-5 3 3 3-3 3 3"/></svg>';
  var ICON_DOWN='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>';
  var ICON_UP='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-6"/></svg>';
  var ICON_DL='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>';

  var ageField = opts.ageField
    ? '<label class="field" for="ageInput">'+t("age")+'</label>'+
      '<input type="text" id="ageInput" inputmode="numeric" maxlength="3" placeholder="'+t("agePh")+'" autocomplete="off">'+
      '<p class="music-note">'+t("ageNote")+'</p>'
    : '';

  return ''+
'<main class="wrap" id="editor">'+
'  <div class="editor-head">'+
'    <h2>'+t("editorTitle")+'</h2>'+
'    <p>'+t("editorSub")+'</p>'+
'  </div>'+
'  <div class="layout">'+
'    <div class="preview-col" id="previewCol">'+
'      <div class="preview-frame">'+
'        <p class="preview-title"><span class="step-num" aria-hidden="true">'+ICON_EYE+'</span>'+t("previewTitle")+'<small>'+t("previewSmall")+'</small></p>'+
'        <div class="book" id="book">'+
'          <div class="book-inner">'+
'            <div class="face face-cover">'+
'              <canvas id="coverCanvas" width="1000" height="1400" aria-label="'+t("coverAria")+'"></canvas>'+
'              <span class="open-hint">'+t("openHint")+'</span>'+
'            </div>'+
'            <div class="face face-inner">'+
'              <canvas id="card" width="1000" height="1400" aria-label="'+t("innerAria")+'"></canvas>'+
'            </div>'+
'          </div>'+
'        </div>'+
'        <div class="page-controls">'+
'          <span class="page-indicator" aria-live="polite">'+
'            <span class="dot on" id="dotCover"></span>'+t("pageCover")+
'            <span class="dot" id="dotInner"></span>'+t("pageInner")+
'          </span>'+
'          <button class="btn wine open-btn" id="openBtn" type="button">'+t("openCard")+'</button>'+
'          <button class="btn" id="muteBtn" type="button" aria-pressed="false" hidden>'+t("mute")+'</button>'+
'        </div>'+
'        <p class="preview-hint" id="previewHint"></p>'+
'      </div>'+
'      <section class="step share-step" id="shareStep">'+
'        <h3><span class="step-num">4</span>'+t("step4")+'</h3>'+
'        <p class="sub">'+t("step4Sub")+'</p>'+
'        <label class="field">'+t("videoLen")+'</label>'+
'        <div class="chips" id="videoLenChips">'+
'          <button class="chip" type="button" data-vlen="8" aria-pressed="false">'+t("vlen8")+'</button>'+
'          <button class="chip" type="button" data-vlen="15" aria-pressed="true">'+t("vlen15")+'</button>'+
'          <button class="chip" type="button" data-vlen="30" aria-pressed="false">'+t("vlen30")+'</button>'+
'        </div>'+
'        <button class="btn video-btn" id="exportVideoBtn" type="button">'+ICON_PLAY+
'          <span class="btn-text">'+t("exportVideo")+'<small>'+t("exportVideoSmall")+'</small></span>'+
'        </button>'+
'        <p class="video-note" id="videoNote"></p>'+
'        <div class="download-grid">'+
'          <button class="btn wine" id="dlCover" type="button">'+t("dlCover")+'</button>'+
'          <button class="btn gold" id="dlInner" type="button">'+t("dlInner")+'</button>'+
'          <button class="btn wide" id="dlSpread" type="button">'+t("dlSpread")+'</button>'+
'        </div>'+
'        <button class="btn share-btn" id="shareBtn" type="button">'+ICON_SHARE+t("shareSpread")+'</button>'+
'        <p class="download-note" id="dlNote"></p>'+
'      </section>'+
'    </div>'+
'    <div class="panel">'+
'      <section class="step">'+
'        <h3><span class="step-num">1</span>'+t("step1")+'</h3>'+
'        <p class="sub">'+t("step1Sub")+'</p>'+
'        <div id="tplGroups"></div>'+
'      </section>'+
'      <section class="step">'+
'        <h3><span class="step-num">2</span>'+t("step2")+'</h3>'+
'        <p class="sub">'+t("step2Sub")+'</p>'+
'        <button class="upload-btn" id="uploadBtn" type="button">'+ICON_PHOTO+t("uploadBtn")+'<small>'+t("uploadSmall")+'</small></button>'+
'        <input type="file" id="fileInput" accept="image/*,video/*" multiple hidden>'+
'        <div class="photo-thumbs" id="photoThumbs"></div>'+
'        <p class="sample-note" id="sampleNote">'+t("sampleNote")+'</p>'+
'        <hr class="divider">'+
'        <label class="field" style="margin-top:10px">'+t("adjust")+'</label>'+
'        <div class="zoom-row">'+
'          <span aria-hidden="true" style="font-weight:700">'+t("zoom")+'</span>'+
'          <input type="range" id="zoomRange" min="100" max="300" value="100" aria-label="'+t("zoomAria")+'">'+
'          <span class="zoom-val" id="zoomVal">100%</span>'+
'        </div>'+
'        <div class="tool-row">'+
'          <button class="btn" id="rotateBtn" type="button">'+t("rotate")+'</button>'+
'          <button class="btn" id="resetBtn" type="button">'+t("reset")+'</button>'+
'        </div>'+
'      </section>'+
'      <section class="step">'+
'        <h3><span class="step-num">3</span>'+t("step3")+'</h3>'+
'        <p class="sub">'+t("step3Sub")+'</p>'+
'        <div class="chips" id="presetChips"></div>'+
'        <label class="field" for="headlineInput">'+t("headline")+'</label>'+
'        <input type="text" id="headlineInput" maxlength="40">'+
'        <label class="field" for="toInput">'+t("to")+'</label>'+
'        <input type="text" id="toInput" maxlength="24" placeholder="'+t("toPh")+'" autocomplete="off">'+
'        <p class="music-note">'+t("toNote")+'</p>'+
'        <label class="field" for="messageInput">'+t("message")+'</label>'+
         (opts.msgPresets ? '<p class="music-note">'+t("msgPresetNote")+'</p><div class="chips" id="msgChips"></div>' : '')+
'        <textarea id="messageInput" maxlength="120"></textarea>'+
'        <label class="field" for="senderInput">'+t("sender")+'</label>'+
'        <input type="text" id="senderInput" maxlength="30" placeholder="'+t("senderPh")+'">'+
'        <label class="field" id="signLabel">'+t("signLabel")+'</label>'+
'        <div class="sign-wrap">'+
'          <canvas id="signPad" class="sign-pad" role="img" aria-labelledby="signLabel" aria-label="'+t("signAria")+'"></canvas>'+
'          <span class="sign-hint" id="signHint" aria-hidden="true">'+t("signHint")+'</span>'+
'        </div>'+
'        <div class="tool-row">'+
'          <button class="btn" id="signUndoBtn" type="button" disabled>'+t("signUndo")+'</button>'+
'          <button class="btn" id="signClearBtn" type="button" disabled>'+t("signClear")+'</button>'+
'        </div>'+
'        <p class="music-note">'+t("signNote")+'</p>'+
'        <label class="field">'+t("signColor")+'</label>'+
'        <div class="chips sign-colors" id="signColorChips">'+
           [["ink","signInk"],["navy","signNavy"],["gold","signGold"],["wine","signWine"]].map(function(c,i){
             return '<button class="chip" type="button" data-sign-color="'+c[0]+'" aria-pressed="'+(i?"false":"true")+'"><span class="swatch sw-'+c[0]+'"></span>'+t(c[1])+'</button>';
           }).join("")+
'        </div>'+
         ageField+
'        <label class="field">'+t("fontStyle")+'</label>'+
'        <div class="chips" id="fontChips">'+
'          <button class="chip" type="button" data-font="classic" aria-pressed="false">'+t("fontClassic")+'</button>'+
'          <button class="chip" type="button" data-font="script" aria-pressed="true">'+t("fontScript")+'</button>'+
'          <button class="chip" type="button" data-font="modern" aria-pressed="false">'+t("fontModern")+'</button>'+
'          <button class="chip" type="button" data-font="festive" aria-pressed="false">'+t("fontFestive")+'</button>'+
'        </div>'+
'        <label class="field">'+t("musicLabel")+'</label>'+
'        <div class="chips" id="musicChips"></div>'+
'        <div class="tool-row">'+
'          <button class="btn" id="musicPreviewBtn" type="button">'+t("musicPreview")+'</button>'+
'          <button class="btn" id="musicStopBtn" type="button">'+t("musicStop")+'</button>'+
'        </div>'+
'        <p class="music-status" id="musicStatus" aria-live="polite"></p>'+
'        <p class="music-note">'+t("musicNote")+'</p>'+
'        <details class="more"><summary>'+t("musicStyles")+'</summary><ul>'+
           t("musicStylesList").map(function(s){ return '<li>'+s+'</li>'; }).join("")+
'        </ul></details>'+
'        <label class="field">'+t("fxLabel")+'</label>'+
'        <div class="chips" id="fxChips">'+chips(opts.fx,"fx")+'</div>'+
'        <p class="music-note">'+t("fxNote")+'</p>'+
'        <label class="field">'+t("decoLabel")+'</label>'+
'        <div class="chips" id="decoChips">'+chips(opts.deco,"deco")+'</div>'+
'      </section>'+
'    </div>'+
'  </div>'+
'  <a class="jump-preview" id="jumpPreview" href="#previewCol" hidden>'+ICON_DOWN+t("jumpPreview")+'</a>'+
'  <footer>'+
'    <span class="script">'+t("footerScript")+'</span>'+
'    '+t("footerLine")+
'    <p class="legal">'+
'      <span>© 2026 <a href="https://billionstudio.co.uk" target="_blank" rel="noopener">Billion Studio</a></span>'+
'      <span class="sep" aria-hidden="true">·</span>'+
'      <a href="mailto:info@billionstudio.app">info@billionstudio.app</a>'+
'      <span class="sep" aria-hidden="true">·</span>'+
'      <a class="quiet" href="'+opts.privacyHref+'">'+t("privacyLink")+'</a>'+
'      <span class="sep" aria-hidden="true">·</span>'+
'      <span>Greetingz v'+opts.version+'</span>'+
'    </p>'+
'  </footer>'+
'</main>'+

'<div class="modal-backdrop" id="exportModal" role="dialog" aria-modal="true" aria-labelledby="exportTitle">'+
'  <div class="modal">'+
'    <h3 id="exportTitle">'+t("cardReady")+'</h3>'+
'    <p id="exportDesc"></p>'+
'    <img id="exportImg" alt="'+t("cardImgAlt")+'">'+
'    <div class="export-status" id="exportStatus" role="status" aria-live="polite"></div>'+
'    <div class="modal-btns">'+
'      <button class="btn wine" id="exportShare" type="button">'+ICON_UP+
'        <span class="btn-text">'+t("saveShare")+'<small>'+t("saveShareImgSmall")+'</small></span>'+
'      </button>'+
'      <button class="btn gold" id="exportDownload" type="button">'+ICON_DL+
'        <span class="btn-text">'+t("dlPng")+'<small>'+t("filesHint")+'</small></span>'+
'      </button>'+
'    </div>'+
'    <div class="export-help">'+
'      <p>'+t("whereImg")+'</p>'+
'      <ul>'+
'        <li>'+t("helpImg1")+'</li>'+
'        <li>'+t("helpImg2")+'</li>'+
'        <li>'+t("helpImg3")+'</li>'+
'      </ul>'+
'    </div>'+
'    <div class="modal-btns"><button class="btn wine stack" id="exportCloseDone" type="button">'+t("doneHome")+'<small>'+t("doneHomeSub")+'</small></button><button class="btn" id="exportClose" type="button">'+t("backEdit")+'</button></div>'+
'  </div>'+
'</div>'+

'<div class="modal-backdrop" id="recordModal" role="dialog" aria-modal="true" aria-labelledby="recordTitle">'+
'  <div class="modal">'+
'    <h3 id="recordTitle">'+t("recording")+'</h3>'+
'    <p>'+t("recIntro")+'</p>'+
'    <canvas class="record-canvas" id="recordCanvas" width="720" height="1008" aria-label="'+t("recAria")+'"></canvas>'+
'    <div class="record-progress" aria-hidden="true"><div class="record-progress-fill" id="recordFill"></div></div>'+
'    <p class="record-status" id="recordStatus" role="status" aria-live="polite">'+t("recProgress",{n:1,total:8})+'</p>'+
'    <p class="record-stage" id="recordStage">'+t("pageCover")+'</p>'+
'    <div class="modal-btns"><button class="btn" id="recordCancel" type="button">'+t("recCancel")+'</button></div>'+
'  </div>'+
'</div>'+

'<div class="modal-backdrop" id="videoModal" role="dialog" aria-modal="true" aria-labelledby="videoTitle">'+
'  <div class="modal">'+
'    <h3 id="videoTitle">'+t("videoReady")+'</h3>'+
'    <p id="videoDesc"></p>'+
'    <video id="videoPreview" controls playsinline preload="auto" aria-label="'+t("videoAria")+'"></video>'+
'    <div class="export-status" id="videoStatus" role="status" aria-live="polite"></div>'+
'    <div class="modal-btns">'+
'      <button class="btn wine" id="videoShare" type="button">'+ICON_UP+
'        <span class="btn-text">'+t("saveShare")+'<small>'+t("saveShareVidSmall")+'</small></span>'+
'      </button>'+
'      <button class="btn gold" id="videoDownload" type="button">'+ICON_DL+
'        <span class="btn-text" id="videoDownloadText">'+t("dlVideo")+'<small>'+t("filesHint")+'</small></span>'+
'      </button>'+
'    </div>'+
'    <div class="export-help">'+
'      <p>'+t("whereVid")+'</p>'+
'      <ul>'+
'        <li>'+t("helpVid1")+'</li>'+
'        <li>'+t("helpVid2")+'</li>'+
'        <li>'+t("helpVid3")+'</li>'+
'        <li>'+t("helpVid4")+'</li>'+
'        <li>'+t("helpVid5")+'</li>'+
'      </ul>'+
'    </div>'+
'    <div class="modal-btns"><button class="btn wine stack" id="videoCloseDone" type="button">'+t("doneHome")+'<small>'+t("doneHomeSub")+'</small></button><button class="btn" id="videoClose" type="button">'+t("backEdit")+'</button></div>'+
'  </div>'+
'</div>'+
'<div class="toast" id="toast" role="status"></div>';
};
