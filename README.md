# Adakan Mobilya

Next.js tabanlı mobilya vitrini. Ürünler oda bazında listelenir; ziyaretçiler arama yapabilir, favorilerini kaydedebilir ve renk/adet seçerek WhatsApp üzerinden toplu teklif isteyebilir.

## Geliştirme

Node.js 24 ve `package.json` içinde belirtilen pnpm sürümünü kullanın.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Mağaza bilgileri `content/site.ts`, ürünler ve oda bilgileri `data/products.ts` dosyasından düzenlenir. Çalışma saatleri şu an Pazartesi–Cumartesi 09.00–19.00, Pazar kapalıdır.

## Kontroller

```sh
pnpm exec playwright install chromium
pnpm check
pnpm audit
```

`pnpm check`: lint, TypeScript, production build ve tüm tarayıcı testlerini çalıştırır. Playwright production sunucusunu 3100 portunda başlatıp kapatır; bu port boş olmalıdır.

- `pnpm test`: işlev testleri.
- `pnpm test:visual`: görünüm karşılaştırmaları.
- `pnpm build` ve `pnpm start`: production çalıştırma.

Görsel referanslar Windows/Chromium üzerinde oluşturulmuştur. Fotoğraflar sıkıştırma farklarından dolayı görsel karşılaştırmada maskelenir; yüklenmeleri ayrı işlev testleriyle doğrulanır. Bilinçli tasarım değişikliklerinden sonra ekranları inceleyip yalnızca ilgili referansları güncelleyin:

```sh
pnpm build
pnpm exec playwright test tests/appearance.spec.ts --update-snapshots
```

## Seçimler ve iletişim

Favoriler ve teklif listesi `adakan-selections-v1` anahtarıyla tarayıcının localStorage alanında tutulur. Kayıtlar ürün, renk ve adet açısından doğrulanır. Açık sekmeler birbirini günceller. Depolama engellenirse seçimler oturum belleğinde tutulur ve kullanıcıya bilgi verilir; yenilemede silinebilir. Başka cihazlarla eşitlenmez.

Farklı renkler ayrı teklif satırlarıdır. Aynı ürün/renk yeniden eklenmez; adet listeden 1–99 arasında düzenlenir. İki satır aynı renge getirilirse birleştirilir. WhatsApp bağlantısı seçilen ürünleri, renkleri ve adetleri içerir; ziyaretçinin bağlantıyı açması ve mesajı göndermesi gerekir. Liste oluşturmak sipariş veya ödeme oluşturmaz.

Footer imzası ortak `SiteShell` içindedir. `public/sf-pro-display-credit.woff` fontunu kullanır ve Adakan Software bağlantısını yeni sekmede açar.
