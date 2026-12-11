document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       1. KİTAPLIK SAYFASI - CANLI ARAMA
       ========================================= */
    const aramaKutusu = document.getElementById("kitapArama");

    if (aramaKutusu) {
        const kitapKartlari = document.querySelectorAll(".kitap-karti");
        const sonucYokMesaji = document.getElementById("sonucYok");

        aramaKutusu.addEventListener("input", function () {
            const aranan = aramaKutusu.value.toLocaleLowerCase("tr").trim();
            let gorunenKartSayisi = 0;

            kitapKartlari.forEach(function (kart) {
                const baslik = kart.querySelector("h2").textContent.toLocaleLowerCase("tr");
                const alinti = kart.querySelector("p").textContent.toLocaleLowerCase("tr");

                if (baslik.includes(aranan) || alinti.includes(aranan)) {
                    kart.style.display = "";
                    gorunenKartSayisi++;
                } else {
                    kart.style.display = "none";
                }
            });

            if (sonucYokMesaji) {
                sonucYokMesaji.style.display = gorunenKartSayisi === 0 ? "block" : "none";
            }
        });
    }


    /* =========================================
       2. İLETİŞİM SAYFASI - FORM DOĞRULAMA
       ========================================= */
    const iletisimFormu = document.getElementById("iletisimFormu");

    if (iletisimFormu) {
        const adInput = document.getElementById("ad");
        const emailInput = document.getElementById("email");
        const konuInput = document.getElementById("konu");
        const mesajInput = document.getElementById("mesaj");
        const mesajKutusu = document.getElementById("form-mesaj");

        iletisimFormu.addEventListener("submit", function (event) {
            event.preventDefault();

            // Önceki kırmızı çerçeveleri temizle
            adInput.classList.remove("hatali-giris");
            emailInput.classList.remove("hatali-giris");
            konuInput.classList.remove("hatali-giris");
            mesajInput.classList.remove("hatali-giris");

            const ad = adInput.value.trim();
            const email = emailInput.value.trim();
            const konu = konuInput.value.trim();
            const mesaj = mesajInput.value.trim();

            // 1. Boş alan kontrolü
            if (ad === "" || email === "" || konu === "" || mesaj === "") {
                if (ad === "") adInput.classList.add("hatali-giris");
                if (email === "") emailInput.classList.add("hatali-giris");
                if (konu === "") konuInput.classList.add("hatali-giris");
                if (mesaj === "") mesajInput.classList.add("hatali-giris");

                mesajKutusu.textContent = "Lütfen tüm alanları doldurunuz.";
                mesajKutusu.className = "form-mesaj hata";
                mesajKutusu.style.display = "block";
                return;
            }

            // 2. E-posta format kontrolü
            if (!email.includes("@") || !email.includes(".")) {
                emailInput.classList.add("hatali-giris");

                mesajKutusu.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
                mesajKutusu.className = "form-mesaj hata";
                mesajKutusu.style.display = "block";
                return;
            }

            // 3. Mesaj uzunluk kontrolü
            if (mesaj.length < 10) {
                mesajInput.classList.add("hatali-giris");

                mesajKutusu.textContent = "Mesajınız en az 10 karakter olmalıdır.";
                mesajKutusu.className = "form-mesaj hata";
                mesajKutusu.style.display = "block";
                return;
            }

            // Başarılı gönderim
            mesajKutusu.textContent = "Teşekkürler " + ad + ", mesajınız başarıyla gönderildi!";
            mesajKutusu.className = "form-mesaj basarili";
            mesajKutusu.style.display = "block";
            iletisimFormu.reset();
        });
    }
});
