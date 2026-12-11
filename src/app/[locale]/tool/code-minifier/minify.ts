/* 코드 압축기 — 문자열·정규식·템플릿 리터럴·pre 같은 "건드리면 안 되는 부분"을 보존하는 간단한 압축 함수들 */

const isWord = (c: string | undefined) => !!c && /[A-Za-z0-9_$\u0080-￿]/.test(c);
const isWs = (c: string) => c === " " || c === "\t" || c === "\n" || c === "\r" || c === "\f" || c === "\v";

/* ---------------- CSS ---------------- */

export function minifyCss(css: string): string {
  let out = "";
  let pending = false;
  let i = 0;
  const n = css.length;
  const lastCh = () => out[out.length - 1];
  while (i < n) {
    const c = css[i];
    if (c === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? n : end + 2;
      pending = true;
      continue;
    }
    if (isWs(c)) {
      pending = true;
      i++;
      continue;
    }
    // 공백을 남길지 결정
    if (pending && out) {
      const l = lastCh();
      const dropBefore = c === "{" || c === "}" || c === ";" || c === "," || c === ")";
      const dropAfter = l === "{" || l === "}" || l === ";" || l === "," || l === ":" || l === "(";
      // "color : red" 같은 선언은 콜론 앞 공백도 지운다 (선택자의 "a :hover"는 그대로 둔다)
      let dropColon = false;
      if (c === ":" && isWs(css[i + 1] ?? "x") && out.lastIndexOf("{") > out.lastIndexOf("}")) {
        const seg = out.slice(Math.max(out.lastIndexOf("{"), out.lastIndexOf(";")) + 1);
        dropColon = /^-{0,2}[A-Za-z][\w-]*$/.test(seg);
      }
      if (!dropBefore && !dropAfter && !dropColon) out += " ";
    }
    pending = false;
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && css[j] !== c) {
        if (css[j] === "\\") j++;
        j++;
      }
      out += css.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if ((c === "u" || c === "U") && /^url\(/i.test(css.slice(i, i + 4))) {
      // url(...) 안은 그대로 둔다 (따옴표가 있으면 따옴표 끝까지)
      let j = i + 4;
      while (j < n && isWs(css[j])) j++;
      if (css[j] === '"' || css[j] === "'") {
        const q = css[j];
        j++;
        while (j < n && css[j] !== q) {
          if (css[j] === "\\") j++;
          j++;
        }
        j++;
        while (j < n && css[j] !== ")") j++;
      } else {
        while (j < n && css[j] !== ")") j++;
      }
      out += css.slice(i, j + 1).replace(/^(url\()\s+/i, "$1").replace(/\s+\)$/, ")");
      i = j + 1;
      continue;
    }
    if (c === "}" && lastCh() === ";") out = out.slice(0, -1);
    out += c;
    i++;
  }
  return out.trim();
}

/* ---------------- JavaScript ---------------- */

const REGEX_KEYWORDS = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "yield", "await", "instanceof"]);

function lastWord(out: string): string {
  const m = /([A-Za-z_$][\w$]*)$/.exec(out);
  return m ? m[1] : "";
}

function regexAllowed(out: string): boolean {
  const t = out.replace(/\s+$/, "");
  if (!t) return true;
  const p = t[t.length - 1];
  if ("(,=:[!&|?{};+-*%<>~^".includes(p)) return true;
  if (isWord(p)) return REGEX_KEYWORDS.has(lastWord(t));
  return false;
}

// 템플릿 리터럴(`...`)을 그대로 복사하고 끝 위치(다음 문자 인덱스)를 돌려준다
function copyTemplate(src: string, start: number): number {
  let i = start + 1;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === "\\") {
      i += 2;
      continue;
    }
    if (c === "`") return i + 1;
    if (c === "$" && src[i + 1] === "{") {
      i = copyBraces(src, i + 1);
      continue;
    }
    i++;
  }
  return n;
}

// ${ ... } 안쪽을 그대로 복사 (문자열·템플릿·중괄호 중첩 처리)
function copyBraces(src: string, start: number): number {
  let depth = 0;
  let i = start;
  const n = src.length;
  while (i < n) {
    const c = src[i];
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return i + 1;
    } else if (c === '"' || c === "'") {
      i = copyString(src, i);
      continue;
    } else if (c === "`") {
      i = copyTemplate(src, i);
      continue;
    }
    i++;
  }
  return n;
}

function copyString(src: string, start: number): number {
  const q = src[start];
  let i = start + 1;
  const n = src.length;
  while (i < n && src[i] !== q) {
    if (src[i] === "\\") i++;
    if (src[i] === "\n") break; // 닫히지 않은 문자열은 줄 끝에서 끊는다
    i++;
  }
  return Math.min(i + 1, n);
}

function copyRegex(src: string, start: number): number {
  let i = start + 1;
  const n = src.length;
  let inClass = false;
  while (i < n) {
    const c = src[i];
    if (c === "\\") {
      i += 2;
      continue;
    }
    if (c === "\n") return start + 1; // 정규식이 아니었다
    if (c === "[") inClass = true;
    else if (c === "]") inClass = false;
    else if (c === "/" && !inClass) {
      i++;
      while (i < n && /[A-Za-z]/.test(src[i])) i++;
      return i;
    }
    i++;
  }
  return start + 1;
}

export function minifyJs(js: string): string {
  let out = "";
  let i = 0;
  const n = js.length;
  let ws = false; // 공백이 있었는지
  let nl = false; // 그 공백에 줄바꿈이 있었는지

  const flush = (next: string) => {
    if (!ws) return;
    const prev = out[out.length - 1];
    if (prev !== undefined) {
      if (nl) {
        // 줄바꿈은 세미콜론 자동 삽입(ASI) 때문에 필요할 수 있어 기본적으로 남긴다
        const dropAfter = "{([,;=*%&|^<>?:!".includes(prev);
        const dropBefore = "})],;.?:".includes(next);
        if (!dropAfter && !dropBefore) out += "\n";
      } else {
        const needSpace =
          (isWord(prev) && isWord(next)) ||
          (prev === "+" && next === "+") ||
          (prev === "-" && next === "-") ||
          (prev === "/" && next === "/") ||
          (/[0-9]/.test(prev) && next === ".");
        if (needSpace) out += " ";
      }
    }
    ws = false;
    nl = false;
  };

  while (i < n) {
    const c = js[i];
    if (isWs(c)) {
      ws = true;
      if (c === "\n" || c === "\r") nl = true;
      i++;
      continue;
    }
    if (c === "/" && js[i + 1] === "/") {
      while (i < n && js[i] !== "\n") i++;
      ws = true;
      nl = true;
      continue;
    }
    if (c === "/" && js[i + 1] === "*") {
      const end = js.indexOf("*/", i + 2);
      const stop = end === -1 ? n : end + 2;
      if (js.slice(i, stop).includes("\n")) nl = true;
      ws = true;
      i = stop;
      continue;
    }
    flush(c);
    if (c === '"' || c === "'") {
      const e = copyString(js, i);
      out += js.slice(i, e);
      i = e;
      continue;
    }
    if (c === "`") {
      const e = copyTemplate(js, i);
      out += js.slice(i, e);
      i = e;
      continue;
    }
    if (c === "/" && regexAllowed(out)) {
      const e = copyRegex(js, i);
      if (e > i + 1) {
        out += js.slice(i, e);
        i = e;
        continue;
      }
    }
    out += c;
    i++;
  }
  return out.trim();
}

/* ---------------- HTML ---------------- */

const BLOCK_TAGS = new Set([
  "html", "head", "body", "title", "meta", "link", "base", "script", "style", "noscript", "div", "p", "ul", "ol", "li", "dl", "dt", "dd",
  "table", "thead", "tbody", "tfoot", "tr", "td", "th", "caption", "colgroup", "col", "section", "article", "aside", "header", "footer",
  "nav", "main", "form", "fieldset", "legend", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "hr", "br", "option", "optgroup",
  "select", "details", "summary", "figure", "figcaption", "address", "menu",
]);

function tagName(tag: string): string {
  const m = /^<\/?\s*([A-Za-z][\w:-]*)/.exec(tag);
  return m ? m[1].toLowerCase() : "";
}

// 태그 안의 공백을 하나로 줄이되, 따옴표 속 값은 건드리지 않는다
function collapseTag(tag: string): string {
  let out = "";
  let q = "";
  let ws = false;
  for (let i = 0; i < tag.length; i++) {
    const c = tag[i];
    if (q) {
      out += c;
      if (c === q) q = "";
      continue;
    }
    if (isWs(c)) {
      ws = true;
      continue;
    }
    if (ws) {
      if (c !== ">" && c !== "/") out += " ";
      else if (c === "/" && tag[i + 1] !== ">") out += " ";
      ws = false;
    }
    if (c === '"' || c === "'") q = c;
    out += c;
  }
  return out;
}

export function minifyHtml(html: string): string {
  const re = /<!--[\s\S]*?-->|<(pre|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1\s*>|<[^>]+>/gi;
  type Tok = { kind: "text" | "tag" | "raw"; v: string; name: string };
  const toks: Tok[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    if (m.index > last) toks.push({ kind: "text", v: html.slice(last, m.index), name: "" });
    const s = m[0];
    last = m.index + s.length;
    if (s.startsWith("<!--")) {
      if (/^<!--\[if/i.test(s)) toks.push({ kind: "raw", v: s, name: "" });
      continue; // 일반 주석은 삭제
    }
    if (m[1]) {
      const name = m[1].toLowerCase();
      const open = /^<[^>]+>/.exec(s)![0];
      const close = /<\/[^>]+>$/.exec(s)![0];
      let inner = s.slice(open.length, s.length - close.length);
      if (name === "style") {
        inner = minifyCss(inner);
      } else if (name === "script") {
        const type = /\btype\s*=\s*["']?([^"'\s>]*)/i.exec(open);
        const t = type ? type[1].toLowerCase() : "";
        if (!t || t.includes("javascript") || t === "module") inner = minifyJs(inner);
      }
      toks.push({ kind: "raw", v: collapseTag(open) + inner + close, name });
      continue;
    }
    toks.push({ kind: "tag", v: collapseTag(s), name: tagName(s) });
  }
  if (last < html.length) toks.push({ kind: "text", v: html.slice(last), name: "" });

  const isBlk = (t: Tok | undefined) => !t || (t.kind !== "text" && (t.kind === "raw" ? t.name === "" || BLOCK_TAGS.has(t.name) : BLOCK_TAGS.has(t.name) || t.v.startsWith("<!") ));
  let out = "";
  for (let k = 0; k < toks.length; k++) {
    const t = toks[k];
    if (t.kind !== "text") {
      out += t.v;
      continue;
    }
    let text = t.v.replace(/\s+/g, " ");
    if (isBlk(toks[k - 1])) text = text.replace(/^ /, "");
    if (isBlk(toks[k + 1])) text = text.replace(/ $/, "");
    out += text;
  }
  return out.trim();
}
