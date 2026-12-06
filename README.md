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
