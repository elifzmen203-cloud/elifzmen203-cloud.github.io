(function () {
  var E = window.EKO, $ = function (id) { return document.getElementById(id); };
  var oyna = $('oyna'), durum = $('durum'), cubuk = $('cubuk'), tam = $('tam'), tuval = $('unity-canvas');
  function hata() {
    durum.textContent = E.hata; cubuk.hidden = true; oyna.hidden = false; oyna.textContent = E.tekrar;
  }
  // Oyun tuşları sayfayı kaydırmasın.
  tuval.addEventListener('keydown', function (e) {
    if (/^(Space|Backspace|Arrow)/.test(e.code)) e.preventDefault();
  });
  function basla() {
    oyna.hidden = true; cubuk.hidden = false; durum.textContent = E.yukleniyor;
    var s = document.createElement('script');
    s.src = E.kok + 'Build/WebGL.loader.js?v=' + E.v;
    s.onerror = hata;
    s.onload = function () {
      createUnityInstance(tuval, {
        arguments: [],
        dataUrl: E.kok + 'Build/WebGL.data.unityweb?v=' + E.v,
        frameworkUrl: E.kok + 'Build/WebGL.framework.js.unityweb?v=' + E.v,
        codeUrl: E.kok + 'Build/WebGL.wasm.unityweb?v=' + E.v,
        streamingAssetsUrl: E.kok + 'StreamingAssets',
        companyName: 'Elif', productName: 'Eko', productVersion: '1.0',
        showBanner: function (m, t) { (t === 'error' ? console.error : console.warn)(m); }
      }, function (p) {
        cubuk.firstElementChild.style.width = Math.round(p * 100) + '%';
        durum.textContent = p < 0.9 ? E.yukleniyor + ' %' + Math.round(p * 100) : E.aciliyor;
      }).then(function (u) {
        window.ekoOyun = u;
        $('kapak').hidden = true; tam.hidden = false; tuval.focus();
        tam.onclick = function () { u.SetFullscreen(1); tuval.focus(); };
      }).catch(function (e) { console.error(e); hata(); });
    };
    document.body.appendChild(s);
  }
  oyna.addEventListener('click', basla);
  // Sayfa açılınca oyun kendiliğinden başlar. Telefonda oynanamadığı için orada indirme düğmeye bağlıdır.
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) oyna.hidden = false;
  else basla();
})();
