#metadata((
  title: "Matematik ve kod",
  date: datetime(year: 2026, month: 12, day: 5),
  summary: "Denklemler MathML olarak, kod renklendirilmiş olarak",
  tags: ("matematik", "kod"),
))<frontmatter>
#set text(lang: "tr")
#set math.equation(numbering: "(1)")

Satır içinde $a^2 + b^2 = c^2$ gibi denklemler metinle birlikte akar.
Blok denklemler numaralanır:

$ integral_0^infinity e^(-x^2) dif x = sqrt(pi) / 2 $ <gauss>

@gauss Gauss integralidir. Matrisler ve kesirler de MathML'dir:

$ A = mat(1, 2; 3, 4), quad det A = -2, quad sum_(k=1)^n k = (n(n+1)) / 2 $

Denklemin içinde *kalın* ve #text(fill: blue)[renkli] yazı: $x = #text(fill: red)[*kırmızı*] + y$.

= Kod

```rust
fn fib(n: u64) -> u64 {
    match n {
        0 | 1 => n,
        _ => fib(n - 1) + fib(n - 2),
    }
}
```

= Tablo

#table(
  columns: 3,
  align: (left, center, right),
  table.header[*Dil*][*Yıl*][*Puan*],
  [Rust], [2015], [9],
  [Typst], [2023], [10],
)
