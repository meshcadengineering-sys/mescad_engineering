# MeshCAD Engineering web sitesi

Statik site (HTML + CSS + JS). Derleme gerektirmez, GitHub Pages ile doğrudan yayınlanır.

## Yayınlama (GitHub Pages)
1. GitHub'da yeni bir repo açın (örn. `meshcad-site`).
2. Bu klasördeki **tüm dosyaları** repoya yükleyin (Add file > Upload files). `index.html` repo kökünde olmalı.
3. Repo > Settings > Pages > Source: `Deploy from a branch`, Branch: `main` / `(root)` > Save.
4. Alan adı: Settings > Pages > Custom domain alanına `meshcadengineering.com` yazın.
   Alan adı sağlayıcınızda DNS kayıtları:
   - A kaydı (@): 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
   - CNAME (www): `KULLANICIADINIZ.github.io`
5. "Enforce HTTPS" kutusunu işaretleyin.

## Düzenleme
- Fiyatlar ve form ayarı: `script.js` en üstündeki `CONFIG`.
- İngilizce metinler: `script.js` içindeki `EN`; Türkçe metinler `index.html` içindedir.
- Renkler ve yazı tipleri: `style.css` en üstündeki `:root`.
- İletişim bilgileri: `index.html` içinde (telefon, e-posta, Instagram) ve `script.js` `CONFIG`.

## İletişim formu
GitHub Pages sunucu çalıştırmaz. İki seçenek:
- `formEndpoint` boş: form, ziyaretçinin e-posta uygulamasını açar (varsayılan).
- Formspree (ücretsiz): formspree.io'da form oluşturun, aldığınız adresi `formEndpoint` içine yazın.
