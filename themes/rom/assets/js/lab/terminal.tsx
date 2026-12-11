// A small make-believe terminal, written with Preact (an npm package).
// The pages it lists come from Typst: `data("sayfalar", …)` in
// content/lab.typ reads them with `pages()`.
import { render } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { data } from "typeset";
import { celebrate } from "../_konami";

interface Page {
  title: string;
  url: string;
}

interface Line {
  kind: "input" | "output" | "error";
  text: string;
}

const PROMPT = "ziyaretçi@typeset:~$";

const HELP = [
  "yardım        bu liste",
  "ls            sitenin sayfaları",
  "aç <no>       o sayfaya git",
  "ara <sözcük>  başlıklarda ara",
  "tarih         şimdiki zaman",
  "yankı <metin> metni geri yazar",
  "konfeti       🎉",
  "temizle       ekranı temizler",
];

function run(input: string, pages: Page[]): Line[] | "clear" {
  const [command = "", ...rest] = input.trim().split(/\s+/);
  const argument = rest.join(" ");
  const out = (text: string): Line => ({ kind: "output", text });
  switch (command.toLocaleLowerCase("tr")) {
    case "":
      return [];
    case "yardım":
    case "help":
      return HELP.map(out);
    case "ls":
      return pages.map((page, i) => out(`${String(i + 1).padStart(2)}  ${page.title}  ${page.url}`));
    case "aç": {
      const page = pages[Number(argument) - 1];
      if (!page) {
        return [{ kind: "error", text: `aç: “${argument}” diye bir sayfa yok; önce ls` }];
      }
      window.location.href = page.url;
      return [out(`${page.title} açılıyor…`)];
    }
    case "ara": {
      const needle = argument.toLocaleLowerCase("tr");
      const found = pages.filter((page) => page.title.toLocaleLowerCase("tr").includes(needle));
      return found.length > 0
        ? found.map((page) => out(`${pages.indexOf(page) + 1}  ${page.title}`))
        : [out("bulunamadı")];
    }
    case "tarih":
      return [out(new Date().toLocaleString("tr", { dateStyle: "full", timeStyle: "medium" }))];
    case "yankı":
    case "echo":
      return [out(argument)];
    case "konfeti":
      void celebrate();
      return [out("🎉")];
    case "temizle":
    case "clear":
      return "clear";
    case "sudo":
      return [{ kind: "error", text: "Bu olay kayda geçecek. (Şaka; burada yetki yok.)" }];
    case "rm":
      return [{ kind: "error", text: "rm: statik sitede silinecek bir şey yok 😌" }];
    default:
      return [{ kind: "error", text: `${command}: komut bulunamadı; “yardım” yazın` }];
  }
}

function Terminal({ pages }: { pages: Page[] }) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "output", text: "typeset terminali. “yardım” yazın." },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [back, setBack] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [lines]);

  const submit = (event: Event): void => {
    event.preventDefault();
    const result = run(value, pages);
    if (value.trim()) {
      setHistory([...history, value]);
    }
    setBack(0);
    setLines(
      result === "clear"
        ? []
        : [...lines, { kind: "input", text: value }, ...result],
    );
    setValue("");
  };

  const keys = (event: KeyboardEvent): void => {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const next = Math.min(history.length, Math.max(0, back + (event.key === "ArrowUp" ? 1 : -1)));
      setBack(next);
      setValue(next === 0 ? "" : history[history.length - next] ?? "");
    }
  };

  return (
    <div class="terminal" onClick={() => input.current?.focus()}>
      <div class="terminal-bar" aria-hidden="true">
        <span /><span /><span />
        <b>typeset — terminal</b>
      </div>
      <div class="terminal-screen" ref={screen} role="log" aria-live="polite">
        {lines.map((line, i) => (
          <p key={i} class={`line ${line.kind}`}>
            {line.kind === "input" ? <span class="prompt">{PROMPT} </span> : null}
            {line.text}
          </p>
        ))}
        <form onSubmit={submit} class="line input">
          <label class="prompt" for="terminal-input">{PROMPT}</label>
          <input
            id="terminal-input"
            ref={input}
            value={value}
            onInput={(event) => setValue(event.currentTarget.value)}
            onKeyDown={keys}
            autocomplete="off"
            spellcheck={false}
            aria-label="Komut"
          />
        </form>
      </div>
    </div>
  );
}

const root = document.getElementById("terminal");
if (root) {
  root.replaceChildren();
  render(<Terminal pages={data<Page[]>("sayfalar")} />, root);
}
