// ============================================================================
// TEK DOSYADAN 2 İŞ — AVUKAT & HUKUK BÜROSU ŞABLON AYARLARI
// Yeni bir müşteriye teslim ederken yalnızca bu dosyayı düzenlemeniz yeterlidir.
// Tüm kişi adları, baro sicil, telefon ve adres bilgileri tamamen temsili/örnektir.
// ============================================================================
window.HUKUK_CONFIG = {
  varsayilanMod: "bireysel",
  demoSwitcher: true,

  ortak: {
    baro: "Örnek Baro",
    sehir: "Örnek Şehir",
    ilce: "Örnek İlçe",
    telefonGosterim: "Örnek: 0212 000 00 00",
    telefonHref: "900000000000",
    whatsapp: "900000000000",
    eposta: "ornek@hukuksablon.example",
    adres: "Örnek Mah. Örnek Cad. No:00, Kat:0, Daire:0 — Örnek İlçe / Örnek Şehir",
    calismaSaatleri: "Örnek: Pazartesi – Cuma, 09:00 – 18:00 (Randevu ile)",
    yolTarifiLinki: "https://www.google.com/maps",
    calismaAlanlari: [
      {
        no: "01",
        baslik: "Aile Hukuku",
        ozet: "Anlaşmalı ve çekişmeli boşanma davaları, velayet, nafaka, mal rejiminin tasfiyesi ve soybağı süreçleri."
      },
      {
        no: "02",
        baslik: "İş ve Sosyal Güvenlik Hukuku",
        ozet: "İşe iade davaları, kıdem ve ihbar tazminatı alacakları, iş kazası süreçleri ve zorunlu arabuluculuk temsili."
      },
      {
        no: "03",
        baslik: "Ticaret ve Şirketler Hukuku",
        ozet: "Ticari sözleşmelerin hazırlanması ve incelenmesi, ortaklık uyuşmazlıkları, şirket genel kurul ve hukuki danışmanlık."
      },
      {
        no: "04",
        baslik: "Gayrimenkul ve Kira Hukuku",
        ozet: "Kira tespit ve tahliye davaları, tapu iptal ve tescil, ortaklığın giderilmesi (izale-i şüyu) ve kat karşılığı inşaat sözleşmeleri."
      },
      {
        no: "05",
        baslik: "Ceza Hukuku",
        ozet: "Soruşturma ve kovuşturma aşamalarında müdafilik ve katılan vekilliği, ifade süreçleri ve istinaf / temyiz başvuruları."
      }
    ],
    sss: [
      {
        soru: "İlk ön görüşme nasıl planlanır?",
        cevap: "Telefon, WhatsApp veya bu sayfadaki ön görüşme formu üzerinden kısaca konunuzu iletebilirsiniz. Ofisimizde yüz yüze ya da şehir dışındaki müvekkiller için çevrimiçi randevu oluşturulur."
      },
      {
        soru: "Danışmanlık ve dava ücretleri nasıl belirlenir?",
        cevap: "Avukatlık ücretleri, Türkiye Barolar Birliği Avukatlık Asgari Ücret Tarifesi ve dosyanın kapsamı esas alınarak ilk görüşmede yazılı ve şeffaf biçimde paylaşılır."
      },
      {
        soru: "Paylaşılan bilgi ve belgeler gizli tutulur mu?",
        cevap: "Evet. Avukatlık Kanunu m.36 uyarınca görüşme aşamasında dahi paylaşılan tüm bilgi ve belgeler mesleki sır saklama yükümlülüğü kapsamındadır."
      },
      {
        soru: "Vekaletname çıkarmadan önce görüşebilir miyiz?",
        cevap: "Elbette. Önce hukuki durum değerlendirilir, izlenecek yol netleştirilir; yalnızca dava veya takip başlatılmasına karar verildiğinde noterden vekaletname düzenlenir."
      }
    ]
  },

  modlar: {
    bireysel: {
      markaKisa: "Örnek: Av. Bora Kırılmaz",
      markaAlt: "ÖRNEK BARO · HUKUK & DANIŞMANLIK (ŞABLON)",
      ustEtiket: "ÖRNEK BARO · SİCİL NO: 00000 (TEMSİLİ ŞABLON)",
      heroBaslik: "Açık hukuki değerlendirme, düzenli dosya takibi.",
      heroAciklama:
        "Örnek açıklama: Aile, iş, ticaret, gayrimenkul ve ceza hukuku alanlarında bireysel ve kurumsal hukuki danışmanlık ile dava takibi hizmeti sunan örnek avukat tanıtım şablonu.",
      kunyeBaslik: "Örnek: Av. Bora Kırılmaz",
      kunyeSatirlar: [
        { etiket: "Baro & Sicil", deger: "Örnek Baro · Sicil: 00000" },
        { etiket: "Mesleki Deneyim", deger: "Örnek: 10 Yıl · Dava & Danışmanlık" },
        { etiket: "Eğitim", deger: "Örnek Üniversitesi Hukuk Fakültesi" },
        { etiket: "Çalışma Düzeni", deger: "Örnek: Pzt – Cuma · 09:00 – 18:00" }
      ],
      hakkindaEtiket: "ÖZGEÇMİŞ & YAKLAŞIM (ÖRNEK)",
      hakkindaBaslik: "Hukuki süreçte netlik ve öngörülebilirlik.",
      hakkindaMetin:
        "Her dosya kendi belgeleri, süreleri ve yargı pratiği içinde değerlendirilir. Müvekkillere davanın olası risklerini, tahmini takvimini ve hak kaybı doğurabilecek usul sürelerini en başta sade bir dille aktarmak esastır.",
      kisilerBaslik: "Örnek Eğitim ve Mesleki Geçmiş",
      kisiler: [
        {
          donem: "Örnek: 2016 – Günümüz",
          ad: "Örnek: Serbest Avukatlık — Örnek İlçe",
          detay: "Aile, iş, ticaret, gayrimenkul ve ceza uyuşmazlıklarında dava vekilliği ve önleyici hukuk danışmanlığı."
        },
        {
          donem: "Örnek: 2020",
          ad: "Örnek: Arabuluculuk & Sözleşme Hukuku Eğitimi",
          detay: "İş hukuku ve ticari uyuşmazlıklarda arabuluculuk taraf vekilliği ve sözleşme inceleme süreçleri."
        },
        {
          donem: "Örnek: 2011 – 2015",
          ad: "Örnek Üniversitesi Hukuk Fakültesi",
          detay: "Lisans eğitimi ve baro avukatlık stajının tamamlanması."
        }
      ]
    },

    buro: {
      markaKisa: "Örnek: Kırılmaz & Sözer Hukuk",
      markaAlt: "ÖRNEK HUKUK VE DANIŞMANLIK BÜROSU (ŞABLON)",
      ustEtiket: "ÖRNEK BARO · KURUMSAL & BİREYSEL TEMSİL (TEMSİLİ ŞABLON)",
      heroBaslik: "Disiplinli hukuk ekibi, çok yönlü dosya yönetimi.",
      heroAciklama:
        "Örnek açıklama: Şirketler, girişimler ve bireyler için ticaret, iş, gayrimenkul, aile ve ceza hukuku alanlarında planlı temsil ve danışmanlık sunan örnek hukuk bürosu şablonu.",
      kunyeBaslik: "Örnek: Kırılmaz & Sözer Hukuk",
      kunyeSatirlar: [
        { etiket: "Kuruluş", deger: "Örnek: 2018 · Örnek Şehir" },
        { etiket: "Kadro", deger: "Örnek: 3 Avukat · 5 Uzmanlık Alanı" },
        { etiket: "Baro Kaydı", deger: "Örnek Baro" },
        { etiket: "Çalışma Düzeni", deger: "Örnek: Pzt – Cuma · 09:00 – 18:00" }
      ],
      hakkindaEtiket: "BÜROMUZ & EKİBİMİZ (ÖRNEK)",
      hakkindaBaslik: "Her alanda ilgili uzmanla doğrudan iletişim.",
      hakkindaMetin:
        "Dosyalar uzmanlık alanına göre ilgili avukat tarafından yürütülür; uyuşmazlık öncesi sözleşme ve risk analiziyle uzun yargı süreçlerinin önüne geçilmesi hedeflenir.",
      kisilerBaslik: "Örnek Avukat Kadrosu (Temsili)",
      kisiler: [
        {
          donem: "Örnek Ortak · Ticaret & Şirketler",
          ad: "Örnek: Av. Bora Kırılmaz",
          detay: "Örnek Hukuk Fakültesi mezunu. Şirketler hukuku, ticari sözleşmeler ve gayrimenkul uyuşmazlıkları."
        },
        {
          donem: "Örnek Ortak · Aile & İş Hukuku",
          ad: "Örnek: Av. Defne Sözer",
          detay: "Örnek Hukuk Fakültesi mezunu. Aile hukuku, iş davaları ve arabuluculuk taraf vekilliği."
        },
        {
          donem: "Örnek Avukat · Ceza & İdare Hukuku",
          ad: "Örnek: Av. Tuna Çakırtaş",
          detay: "Örnek Hukuk Fakültesi mezunu. Soruşturma, kovuşturma ve kanun yolu başvuruları."
        }
      ]
    }
  }
};
