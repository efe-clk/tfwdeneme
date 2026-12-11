#metadata((
  title: "Typst özellikleri",
  date: datetime(year: 2026, month: 12, day: 4),
  summary: "İçindekiler, dipnotlar, şekiller ve html modülü",
  tags: ("typst",),
))<frontmatter>
#set text(lang: "tr")
#set heading(numbering: "1.")

#outline()

= Dipnotlar

Typst'te dipnot yazmak kolaydır.#footnote[Dipnotlar sayfanın sonunda toplanır.]

= Şekiller

#figure(
  rect(width: 4em, height: 2em, fill: gradient.linear(red, blue), radius: 4pt),
  caption: [Bir dikdörtgen, SVG olarak.],
) <sekil>

@sekil bir çizimdir; typeset onu SVG'ye çevirir.

= Listeler

+ Birinci adım
+ İkinci adım
  - Alt madde
  - Başka bir alt madde

/ Terim: Tanım listesi de olur.

= Html modülü

#html.details[
  #html.summary[Açılır kutu]
  Typst'in `html` modülüyle doğrudan HTML öğeleri.
]
