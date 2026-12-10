(() => {
  const WA = "900000000001";
  const wa = (t) => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

  // open now? (Mon-Sat 08:30-19:00, Izmir time)
  try {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const g = (k) => p.find((x) => x.type === k).value;
    const m = +g("hour") * 60 + +g("minute"), open = g("weekday") !== "Sun" && m >= 510 && m < 1140;
    const eb = document.querySelector(".eyebrow");
    if (eb && !open) { eb.querySelector(".dot").classList.add("kapali"); eb.querySelector("[data-open]").textContent = "Bornova · Özel servis · Şimdi kapalı; yazın, sabah dönelim"; }
  } catch (e) {}

  const L = {
    motor: { ad: "Motor arıza lambası", yol: "Dikkatli gidilir", sev: "dikkat", ne: "Motor bir değeri sınırın dışında okudu: buji, bobin, sensör ya da yakıt karışımı olabilir. Lamba yanıp sönüyorsa gaza yüklenmeyin.", is: "Cihaza bağlarız, kodu okur, parçayı elle de doğrularız.", cta: "Motor lambasını WhatsApp'tan yazın", m: "motor arıza lambası yandı" },
    yag: { ad: "Yağ basıncı lambası", yol: "Durun, motoru kapatın", sev: "dur", ne: "Motor yağı yeterince basılmıyor. Yağ eksik olabilir, pompa ya da müşir olabilir. Bu lambayla gidilmez; motor dakikalar içinde hasar alır.", is: "Çekiciyi ayarlamanıza yardım ederiz; önce yağ seviyesi ve basınç ölçülür.", cta: "Yağ lambasını WhatsApp'tan yazın", m: "yağ lambası yandı" },
    aku: { ad: "Akü / şarj lambası", yol: "Kısa mesafe gidilir", sev: "dikkat", ne: "Araç aküyü şarj etmiyor: şarj dinamosu, kayış ya da akünün kendisi. Akü bitene kadar gider, sonra durur. Klimayı ve ısıtmayı kapatın.", is: "Akü, marş ve şarj akımı ölçülür; sonuç kâğıda dökülür.", cta: "Akü lambasını WhatsApp'tan yazın", m: "akü lambası yandı" },
    hararet: { ad: "Hararet lambası", yol: "Durun, motoru kapatın", sev: "dur", ne: "Motor fazla ısındı. Su eksilmiş, fan çalışmıyor ya da termostat takılmış olabilir. Sıcakken radyatör kapağını açmayın.", is: "Soğutma devresine basınç testi yapılır; kaçak varsa yeri gösterilir.", cta: "Harareti WhatsApp'tan yazın", m: "hararet lambası yandı" },
    fren: { ad: "Fren uyarı lambası", yol: "El frenine bakın, sonra durun", sev: "dur", ne: "El freni çekili değilse hidrolik eksilmiş ya da balata bitmiş olabilir. Pedal yumuşadıysa aracı kullanmayın.", is: "Balata ve disk ölçülür, hidrolik seviyesi ve kaçak kontrol edilir.", cta: "Fren lambasını WhatsApp'tan yazın", m: "fren lambası yandı" },
    lastik: { ad: "Lastik basıncı lambası", yol: "Yavaş gidilir", sev: "dikkat", ne: "Lastiklerden biri hava kaybetti ya da sensör ayarı bozuldu. İlk istasyonda havaları ölçün; lamba sönmüyorsa uğrayın.", is: "Basınç ve sensörler okunur, kaçak varsa bulunur.", cta: "Lastik lambasını WhatsApp'tan yazın", m: "lastik basıncı lambası yandı" },
  };
  const box = document.querySelector(".teshis"), set = (k, v) => (box.querySelector(`[data-t="${k}"]`).textContent = v);
  const tabs = [...document.querySelectorAll("[data-lamba]")];
  let touched = false, idx = 0;
  const pick = (b) => {
    const d = L[b.dataset.lamba];
    tabs.forEach((t) => { t.classList.toggle("on", t === b); t.setAttribute("aria-selected", t === b); });
    set("ad", d.ad); set("yol", d.yol); set("ne", d.ne); set("is", d.is); set("cta", d.cta);
    box.querySelector('[data-t="yol"]').dataset.seviye = d.sev;
    box.querySelector(".btn-wa").href = wa("Merhaba, " + d.m + ". Araç (marka / model / yıl): ");
    box.classList.remove("degis"); void box.offsetWidth; box.classList.add("degis");
  };
  tabs.forEach((b) => b.addEventListener("click", () => { touched = true; pick(b); }));

  const form = document.querySelector("[data-form]");
  form && form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(form);
    window.open(wa(`Merhaba, randevu almak istiyorum.\nAraç: ${f.get("arac")}\nİş: ${f.get("is")}`), "_blank", "noopener");
  });

  // films (filled by the build when showcase.json lists reels)
  const ray = document.querySelector("[data-films]");
  if (ray && window.__FILMS && window.__FILMS.length) {
    ray.closest("section").hidden = false;
    window.__FILMS.forEach((f) => {
      const d = document.createElement("div"); d.className = "film";
      d.innerHTML = `<video playsinline preload="none" poster="${f.poster}" data-src="${f.video}"></video><button type="button" aria-label="${f.title} filmini oynat"><span>${f.title}</span><i></i></button>`;
      const v = d.querySelector("video");
      d.querySelector("button").addEventListener("click", () => {
        document.querySelectorAll(".film video").forEach((o) => { if (o !== v) { o.pause(); o.parentNode.classList.remove("oynuyor"); } });
        if (!v.src) v.src = v.dataset.src; v.controls = true; v.play(); d.classList.add("oynuyor");
      });
      v.addEventListener("ended", () => { d.classList.remove("oynuyor"); v.controls = false; });
      ray.appendChild(d);
    });
  }
})();
