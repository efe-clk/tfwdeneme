#import "@typeset/web:0.1.0": script, data, pages

#metadata((
  title: "Laboratuvar",
  summary: "TypeScript ile denemeler: Web Worker'da fraktal, Hayat Oyunu, Typst'in hesapladığı veriden grafik ve Preact ile bir terminal.",
))<frontmatter>
#set text(lang: "tr")

Bu sayfadaki her şey `typeset`'in derlediği TypeScript betikleri. Node.js yok: `typeset` betikleri kendisi denetler, birleştirir ve küçültür. Betikler yalnızca bu sayfaya eklenir; sitenin geri kalanı onları indirmez.

= Mandelbrot fraktalı

Hesap bir Web Worker'da yapılır, sayfa takılmaz. Tıklayınca oraya yakınlaşır, Shift ile tıklayınca uzaklaşır.

#script("js/lab/fractal.ts")
#html.elem("div", attrs: (id: "fraktal", class: "lab"))[
  Bu bölüm JavaScript ile çalışır.
]

= Hayat Oyunu

Conway'in kuralları, devre kartı renklerinde: yeni doğan hücre turuncu, yaşayanlar mor. Tıklayıp sürükleyerek hücre çizebilirsiniz.

#script("js/lab/life.ts")
#html.elem("div", attrs: (id: "hayat", class: "lab"))[
  Bu bölüm JavaScript ile çalışır.
]

= Typst hesaplar, TypeScript çizer

1000'e kadarki asal sayıları bu sayfanın Typst kodu buluyor (Eratosthenes kalburu) ve `data()` ile betiğe veriyor. Betik çalışmazsa aynı sayılar tablo olarak kalır.

#let limit = 1000
#let width = 100
#let sieve = {
  let marks = range(limit + 1).map(n => n >= 2)
  for n in range(2, calc.floor(calc.sqrt(limit)) + 1) {
    if marks.at(n) {
      for m in range(n * n, limit + 1, step: n) {
        marks.at(m) = false
      }
    }
  }
  range(limit + 1).filter(n => marks.at(n))
}
#let counts = range(calc.quo(limit, width)).map(i => sieve.filter(p => calc.floor(p / width) == i).len())
#let twins = sieve.windows(2).filter(((a, b)) => b - a == 2).len()

#data("asallar", (
  width: width,
  counts: counts,
  total: sieve.len(),
  largest: sieve.last(),
  twins: twins,
))
#script("js/lab/primes.ts")
#html.elem("div", attrs: (id: "asallar", class: "lab"))[
  #table(
    columns: 2,
    [*Aralık*], [*Asal*],
    ..counts.enumerate().map(((i, count)) => (
      [#(i * width)–#((i + 1) * width - 1)], [#count],
    )).flatten(),
  )
]

= typeset terminali

Preact (npm'den bir paket) ile yazıldı. Listelediği sayfaları Typst `pages()` ile buluyor. `yardım` yazarak başlayın; yukarı ok önceki komutu getirir.

#data("sayfalar", pages()
  .filter(p => p.title != none and p.url != "/lab/")
  .map(p => (title: p.title, url: p.url)))
#script("js/lab/terminal.tsx")
#html.elem("div", attrs: (id: "terminal", class: "lab"))[
  Bu bölüm JavaScript ile çalışır.
]

= Gizli şey

Herhangi bir sayfada klavyeden ↑ ↑ ↓ ↓ ← → ← → B A. Konfeti kütüphanesi (yine npm'den) yalnızca o an, ayrı bir parça olarak indirilir.
