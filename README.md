# tfw deneme

[tfw](https://github.com/efe-clk/typst-for-web) ile yapılmış deneme sitesi: <https://tfwdeneme.romlab.dev>.
tfw'yi gerçek bir sitede denemek için.

- Yerelde: `tfw dev`
- Yayın: Coolify, depodaki `Dockerfile` ile her push'ta derler.

## Tema

`themes/rom/`, [design-system](https://github.com/efe-clk/design-system) deposundaki görsel dile göre yazıldı: yalnızca koyu, Inter ve JetBrains Mono.

- `assets/css/_tokens.css` o deponun `build/tokens.css` dosyasının değiştirilmemiş kopyasıdır. Tokenlar değişince dosya yeniden kopyalanır.
- Öteki CSS dosyaları yalnızca bu değişkenleri kullanır, ham renk yazılmaz.
- Yazı tipleri `assets/fonts/` altındadır (OFL lisansı, @fontsource-variable 5.3.1). Güvenlik kuralı başka sunucudan yazı tipi yüklemeye izin vermez.

## TypeScript

Betikler `tfw` tarafından Node.js'siz derlenir (tür denetimi, birleştirme, küçültme).

- Her sayfada (`themes/rom/assets/js/main.ts`): kod kopyalama düğmesi, başlıkların yanında bağlantı kopyalayan `#`, yazılarda okuma çubuğu, "Yukarı" düğmesi, tarihlerin üstünde "3 gün önce" gibi göreli zaman, `/` tuşuyla arama kutusu. Gizli: ↑ ↑ ↓ ↓ ← → ← → B A konfeti atar; konfeti kütüphanesi yalnızca o an indirilir.
- Laboratuvar (`content/lab.typ`, betikler `themes/rom/assets/js/lab/`): Web Worker'da hesaplanan Mandelbrot fraktalı, Hayat Oyunu, Typst'in hesapladığı asal sayılardan grafik (`data()`), Preact ile yazılmış bir terminal (sayfa listesi Typst'in `pages()`'ından).
- npm paketleri (`canvas-confetti`, `preact`) `package.json` ve `package-lock.json`'da; `tfw build` onları kilitten kurar. Yeni paket: `tfw add <paket>`.
