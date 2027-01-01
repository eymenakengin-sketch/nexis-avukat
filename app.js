// ============================================================================
// AVUKAT & HUKUK BÜROSU ŞABLONU — UYGULAMA MANTIĞI
// Tek config.js dosyasından Bireysel Avukat / Hukuk Bürosu modlarını yönetir.
// ============================================================================
const CFG = window.HUKUK_CONFIG;
if (!CFG) {
  console.error("HUKUK_CONFIG yüklenemedi: config.js dosyasını kontrol edin.");
}
let aktifMod = CFG && CFG.varsayilanMod === "buro" ? "buro" : "bireysel";
const azHareketSorgu = window.matchMedia("(prefers-reduced-motion: reduce)");

function metinYaz(secici, metin) {
  const el = document.querySelector(secici);
  if (el) el.textContent = metin;
}

function whatsappAc(url) {
  const pencere = window.open(url, "_blank");
  if (pencere) {
    pencere.opener = null;
  } else {
    window.location.href = url;
  }
}

// #17 Toast Bildirim
const toastEl = document.querySelector("#toast-bildirim");
let toastTimer = null;
function bildirimGoster(metin) {
  if (!toastEl) return;
  toastEl.textContent = metin;
  toastEl.setAttribute("aria-hidden", "false");
  toastEl.classList.add("gorunur");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("gorunur");
    toastEl.setAttribute("aria-hidden", "true");
  }, 2400);
}

// #51 Gündüz / Gece Anahtarı
const temaBtn = document.querySelector("#tema-btn");
function temaUygula(koyuMu) {
  if (koyuMu) {
    document.documentElement.setAttribute("data-tema", "koyu");
  } else {
    document.documentElement.removeAttribute("data-tema");
  }
  if (temaBtn) {
    temaBtn.setAttribute("aria-checked", String(koyuMu));
    temaBtn.setAttribute("aria-label", koyuMu ? "Aydınlık temaya geç" : "Karanlık temaya geç");
  }
}
temaUygula(document.documentElement.getAttribute("data-tema") === "koyu");

if (temaBtn) {
  temaBtn.addEventListener("click", () => {
    const simdiKoyu = document.documentElement.getAttribute("data-tema") !== "koyu";
    temaUygula(simdiKoyu);
    try { localStorage.setItem("hukuk-tema", simdiKoyu ? "koyu" : "acik"); } catch {}
  });
}

// #22 Ripple — tek event delegation
document.addEventListener("pointerdown", (e) => {
  if (azHareketSorgu.matches) return;
  const btn = e.target.closest(".btn, .fihrist-sec-btn");
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const boyut = Math.max(rect.width, rect.height);
  const dalga = document.createElement("span");
  dalga.className = "ripple-dalga";
  dalga.style.width = `${boyut}px`;
  dalga.style.height = `${boyut}px`;
  dalga.style.left = `${e.clientX - rect.left - boyut / 2}px`;
  dalga.style.top = `${e.clientY - rect.top - boyut / 2}px`;
  btn.appendChild(dalga);
  dalga.addEventListener("animationend", () => dalga.remove(), { once: true });
});

// Mobil menü
const menuBtn = document.querySelector("#menu-btn");
const navLinkler = document.querySelector("#nav-linkler");
if (menuBtn && navLinkler) {
  menuBtn.addEventListener("click", () => {
    const acik = navLinkler.classList.toggle("acik");
    menuBtn.setAttribute("aria-expanded", String(acik));
  });
  navLinkler.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinkler.classList.remove("acik");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Ortak statik alanları doldur
function ortakAlanlariKur() {
  const o = CFG.ortak;
  document.querySelectorAll(".ara-link").forEach((el) => {
    el.href = `tel:+${o.telefonHref}`;
  });
  document.querySelectorAll(".tel-yazi").forEach((el) => {
    el.textContent = o.telefonGosterim;
  });

  const epostaLink = document.querySelector("#eposta-link");
  if (epostaLink) {
    epostaLink.href = `mailto:${o.eposta}`;
    epostaLink.textContent = o.eposta;
  }

  const adres1 = document.querySelector("#kunye-adres-metin");
  const adres2 = document.querySelector("#iletisim-adres");
  if (adres1) adres1.textContent = o.adres;
  if (adres2) adres2.textContent = o.adres;

  const saatEl = document.querySelector("#iletisim-saat");
  if (saatEl) saatEl.textContent = o.calismaSaatleri;

  ["#kunye-harita-link", "#harita-link"].forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) el.href = o.yolTarifiLinki;
  });

  // Çalışma alanları fihristi & form select (innerHTML yerine güvenli DOM)
  const alanListe = document.querySelector("#alanlar-liste");
  const selectEl = document.querySelector("#form-alan-secim");
  if (alanListe && selectEl) {
    alanListe.replaceChildren();
    selectEl.replaceChildren();

    o.calismaAlanlari.forEach((alan) => {
      const li = document.createElement("li");
      li.className = "fihrist-satir";

      const noEl = document.createElement("span");
      noEl.className = "fihrist-no";
      noEl.setAttribute("aria-hidden", "true");
      noEl.textContent = alan.no;

      const h3 = document.createElement("h3");
      h3.className = "fihrist-baslik";
      h3.textContent = alan.baslik;

      const p = document.createElement("p");
      p.className = "fihrist-ozet";
      p.textContent = alan.ozet;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fihrist-sec-btn";
      btn.dataset.alan = alan.baslik;
      btn.textContent = "Ön Görüşme Seç";

      li.append(noEl, h3, p, btn);
      alanListe.appendChild(li);

      const opt = document.createElement("option");
      opt.value = alan.baslik;
      opt.textContent = alan.baslik;
      selectEl.appendChild(opt);
    });

    const digerOpt = document.createElement("option");
    digerOpt.value = "Diğer Hukuki Konular";
    digerOpt.textContent = "Diğer Hukuki Konular";
    selectEl.appendChild(digerOpt);

    alanListe.querySelectorAll(".fihrist-sec-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectEl.value = btn.dataset.alan;
        const iletisim = document.querySelector("#iletisim");
        if (iletisim) iletisim.scrollIntoView({ behavior: "smooth" });
        const notAlani = document.querySelector("#form-not");
        if (notAlani) setTimeout(() => notAlani.focus(), 450);
        bildirimGoster(`${btn.dataset.alan} seçildi.`);
      });
    });
  }

  // SSS
  const sssListe = document.querySelector("#sss-liste");
  if (sssListe) {
    sssListe.replaceChildren();
    o.sss.forEach((madde, i) => {
      const d = document.createElement("details");
      d.className = "sss-madde";
      if (i === 0) d.open = true;
      const sum = document.createElement("summary");
      sum.textContent = madde.soru;
      const p = document.createElement("p");
      p.textContent = madde.cevap;
      d.append(sum, p);
      sssListe.appendChild(d);
    });
  }
}

// Bireysel Avukat <-> Hukuk Bürosu modunu uygula
function moduUygula(mod) {
  if (!CFG) return;
  aktifMod = mod === "buro" ? "buro" : "bireysel";
  const m = CFG.modlar[aktifMod];
  const o = CFG.ortak;

  document.title = `${m.markaKisa} | ${o.sehir}`;
  metinYaz("#marka-ad", m.markaKisa);
  metinYaz("#marka-alt", m.markaAlt);
  metinYaz("#hero-etiket", m.ustEtiket);
  metinYaz("#hero-baslik", m.heroBaslik);
  metinYaz("#hero-aciklama", m.heroAciklama);
  metinYaz("#kunye-baslik", m.kunyeBaslik);
  metinYaz("#hakkinda-etiket", m.hakkindaEtiket);
  metinYaz("#hakkinda-baslik", m.hakkindaBaslik);
  metinYaz("#hakkinda-metin", m.hakkindaMetin);
  metinYaz("#kisiler-baslik", m.kisilerBaslik);
  metinYaz("#footer-ad", m.markaKisa);
  metinYaz("#nav-hakkinda", aktifMod === "buro" ? "Büromuz & Ekip" : "Özgeçmiş");

  // Künye satırları
  const kunyeListe = document.querySelector("#kunye-liste");
  if (kunyeListe) {
    kunyeListe.replaceChildren();
    m.kunyeSatirlar.forEach((s) => {
      const div = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = s.etiket;
      const dd = document.createElement("dd");
      dd.textContent = s.deger;
      div.append(dt, dd);
      kunyeListe.appendChild(div);
    });
  }

  // Özgeçmiş veya Avukat Kadrosu
  const kisilerListe = document.querySelector("#kisiler-liste");
  if (kisilerListe) {
    kisilerListe.replaceChildren();
    m.kisiler.forEach((k) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.className = "kronoloji-donem";
      span.textContent = k.donem;
      const strong = document.createElement("strong");
      strong.textContent = k.ad;
      const p = document.createElement("p");
      p.textContent = k.detay;
      li.append(span, strong, p);
      kisilerListe.appendChild(li);
    });
  }

  // Genel WhatsApp linklerini aktif marka adıyla güncelle
  const genelMesaj = encodeURIComponent(
    `Merhaba ${m.markaKisa}, hukuki ön görüşme randevusu hakkında bilgi almak istiyorum.`
  );
  document.querySelectorAll(".whatsapp-genel").forEach((el) => {
    el.href = `https://wa.me/${o.whatsapp}?text=${genelMesaj}`;
  });

  // Demo çubuğu aktif buton durumu
  document.querySelectorAll(".demo-sec").forEach((b) => {
    b.classList.toggle("aktif", b.dataset.mod === aktifMod);
  });
}

// Demo switcher kurulumu
const demoBar = document.querySelector("#demo-bar");
if (demoBar && CFG && CFG.demoSwitcher) {
  demoBar.hidden = false;
  demoBar.querySelectorAll(".demo-sec").forEach((btn) => {
    btn.addEventListener("click", () => {
      moduUygula(btn.dataset.mod);
      bildirimGoster(
        btn.dataset.mod === "buro" ? "Hukuk Bürosu görünümüne geçildi." : "Bireysel Avukat görünümüne geçildi."
      );
    });
  });
}

// Ön görüşme formu (#10 Hata Titremesi + #47 Uçan Gönder)
const form = document.querySelector("#gorusme-formu");
if (form) {
  const adEl = document.querySelector("#form-ad");
  const alanEl = document.querySelector("#form-alan-secim");
  const notEl = document.querySelector("#form-not");
  const notKapsayici = document.querySelector("#form-not-kapsayici");
  const hataEl = document.querySelector("#form-hata");
  const gonderBtn = document.querySelector("#gonder-btn");
  const gonderMetin = gonderBtn ? gonderBtn.querySelector(".gonder-metin") : null;
  let gonderTimer = null;

  if (notEl && notKapsayici && hataEl) {
    notEl.addEventListener("input", () => {
      if (notEl.value.trim()) {
        notKapsayici.classList.remove("hata-aktif");
        hataEl.textContent = "";
      }
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!CFG) return;
    if (gonderBtn && gonderBtn.classList.contains("gonderildi")) return;
    const ad = adEl ? adEl.value.trim().slice(0, 80) : "";
    const alan = alanEl ? alanEl.value : "Hukuki Danışmanlık";
    const not = notEl ? notEl.value.trim().slice(0, 800) : "";

    if (!not) {
      if (notKapsayici && hataEl) {
        notKapsayici.classList.add("hata-aktif");
        hataEl.textContent = "Lütfen görüşmek istediğiniz konuyu kısaca yazın.";
        notKapsayici.classList.remove("hata-titre");
        void notKapsayici.offsetWidth;
        notKapsayici.classList.add("hata-titre");
      }
      if (notEl) notEl.focus();
      return;
    }

    const marka = CFG.modlar[aktifMod].markaKisa;
    const tamMesaj = ad
      ? `Merhaba ${marka}, ben ${ad}. Konu: ${alan}. ${not}`
      : `Merhaba ${marka}, konu: ${alan}. ${not}`;

    if (gonderBtn && gonderMetin) {
      clearTimeout(gonderTimer);
      gonderBtn.classList.remove("gonderildi");
      void gonderBtn.offsetWidth;
      gonderBtn.classList.add("gonderildi");
      gonderMetin.textContent = "WhatsApp'a Aktarıldı!";
      gonderTimer = setTimeout(() => {
        gonderBtn.classList.remove("gonderildi");
        gonderMetin.textContent = "WhatsApp ile Randevu Talep Et";
      }, 2200);
    }

    bildirimGoster("Ön görüşme talebiniz WhatsApp'a aktarılıyor...");
    whatsappAc(`https://wa.me/${CFG.ortak.whatsapp}?text=${encodeURIComponent(tamMesaj)}`);
  });
}

// Yıl
metinYaz("#yil", String(new Date().getFullYear()));

// Başlat
if (CFG) {
  ortakAlanlariKur();
  moduUygula(aktifMod);
}
