import { hash32, mulberry32 } from "@/lib/related-tools";
import { jaCommentaryLoaders } from "@/lib/ja-commentary";
import type { Section, SectionKind, Source } from "@/lib/ko-commentary/types";

// 日本語ツールページの「解説」ブロック (サーバーコンポーネント・クライアントJSなし、ja専用)。
// 内容(計算原理・例・注意点・活用)はツールごとに個別に書いたデータで、
// 見出し文言・セクション順・表示形式(文章/箇条書き/番号/カード/表など)はツールidのハッシュで変わる(再現可能)。

const HEADINGS: Record<SectionKind, string[]> = {
  concept: [
    "計算の仕組みをひと通り整理すると",
    "結果が出るまでの流れ",
    "数字が作られる方法",
    "計算式を読み解く",
    "まず押さえておきたい基準",
    "この計算機が従う方式",
    "計算の基本構造",
    "核心となる原理を押さえる",
  ],
  example: [
    "数字で確かめてみる",
    "実際に計算してみた例",
    "例で見る計算結果",
    "実際の数字を入れてみると",
    "サンプル値で追ってみる",
    "代表的なケースの計算",
    "比べてみると見えること",
    "こんな値を入れるとこうなります",
  ],
  caution: [
    "計算前に確認したい点",
    "結果を見るときの注意",
    "間違えやすいところ",
    "誤差が生じる理由",
    "見落としがちな点",
    "実際とずれる可能性があるケース",
    "入力するときの注意",
    "読み方と限界",
  ],
  usecase: [
    "こんなときに活用してみましょう",
    "こんな場面で使われます",
    "活用シーン",
    "このツールが役立つ瞬間",
    "日常での活用例",
    "こんな方に便利です",
    "使いどころのまとめ",
    "使う場面をいくつか",
  ],
};

const SOURCE_HEADINGS = ["参考にした資料", "さらに詳しく知るには", "根拠と参考資料", "あわせて読みたい資料"];

function SourcesView({ sources, toolId }: { sources: Source[]; toolId: string }) {
  const r = mulberry32(hash32(`jc|src|${toolId}`));
  const heading = SOURCE_HEADINGS[Math.floor(r() * SOURCE_HEADINGS.length)];
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold">{heading}</h2>
      <ul className="list-disc space-y-2 pl-5">
        {sources.map((s, i) => (
          <li key={i} className="text-sm leading-7 text-muted-foreground">
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-2">
              {s.label}
            </a>
            {s.note ? <span> — {s.note}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

const P_CLS = "text-sm leading-7 text-muted-foreground";

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Strong({ t }: { t?: string }) {
  return t ? <strong className="font-semibold text-foreground">{t} </strong> : null;
}

function SectionView({ s, toolId, idx }: { s: Section; toolId: string; idx: number }) {
  const r = mulberry32(hash32(`jc|${toolId}|${s.kind}|${idx}`));
  const variants = HEADINGS[s.kind];
  const useCustom = s.title && (s.forceTitle || r() < 0.6);
  const heading = useCustom ? (s.title as string) : variants[Math.floor(r() * variants.length)];
  const h2Cls = r() < 0.5 ? "text-xl font-semibold" : "text-lg font-bold";
  const paraForm = (["plain", "callout", "lead"] as const)[Math.floor(r() * 3)];
  const itemForm = (["bullets", "numbered", "cards", "bold"] as const)[Math.floor(r() * 4)];
  const rowForm = (["table", "dl", "cards"] as const)[Math.floor(r() * 3)];

  return (
    <section>
      <h2 className={`mb-3 ${h2Cls}`}>{heading}</h2>

      {s.paras && s.paras.length > 0 && (
        <div
          className={
            paraForm === "callout"
              ? "space-y-3 rounded-lg border-l-4 border-indigo-200 bg-muted/40 px-4 py-3"
              : "space-y-3"
          }
        >
          {s.paras.map((p, i) => (
            <p key={i} className={paraForm === "lead" && i === 0 ? "text-base leading-8 text-foreground/90" : P_CLS}>
              {p}
            </p>
          ))}
        </div>
      )}

      {s.rows && s.rows.length > 0 && (
        <div className={s.paras && s.paras.length > 0 ? "mt-4" : ""}>
          {rowForm === "table" && (
            <table className="w-full border-collapse text-sm">
              <tbody>
                {s.rows.map(([k, v], i) => (
                  <tr key={i} className="border-b last:border-b-0 align-top">
                    <th scope="row" className="w-2/5 py-2 pr-3 text-left font-medium text-foreground sm:w-1/3">
                      {k}
                    </th>
                    <td className="py-2 leading-6 text-muted-foreground">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {rowForm === "dl" && (
            <dl className="space-y-2.5">
              {s.rows.map(([k, v], i) => (
                <div key={i}>
                  <dt className="text-sm font-semibold text-foreground">{k}</dt>
                  <dd className={P_CLS}>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {rowForm === "cards" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {s.rows.map(([k, v], i) => (
                <div key={i} className="rounded-lg border p-3">
                  <p className="text-sm font-semibold text-foreground">{k}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{v}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {s.items && s.items.length > 0 && (
        <div className={(s.paras?.length || s.rows?.length) ? "mt-4" : ""}>
          {itemForm === "bullets" && (
            <ul className="list-disc space-y-2 pl-5">
              {s.items.map((it, i) => (
                <li key={i} className={P_CLS}>
                  <Strong t={it.t} />
                  {it.d}
                </li>
              ))}
            </ul>
          )}
          {itemForm === "numbered" && (
            <ol className="list-decimal space-y-2 pl-5">
              {s.items.map((it, i) => (
                <li key={i} className={P_CLS}>
                  <Strong t={it.t} />
                  {it.d}
                </li>
              ))}
            </ol>
          )}
          {itemForm === "cards" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {s.items.map((it, i) => (
                <div key={i} className="rounded-lg border p-3">
                  {it.t && <p className="mb-1 text-sm font-semibold text-foreground">{it.t}</p>}
                  <p className="text-sm leading-6 text-muted-foreground">{it.d}</p>
                </div>
              ))}
            </div>
          )}
          {itemForm === "bold" && (
            <div className="space-y-3">
              {s.items.map((it, i) => (
                <p key={i} className={P_CLS}>
                  <Strong t={it.t} />
                  {it.d}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {s.note && <p className="mt-3 text-xs leading-6 text-muted-foreground">{s.note}</p>}
    </section>
  );
}

export default async function JaCommentary({ locale, toolId }: { locale: string; toolId: string }) {
  if (locale !== "ja") return null;
  const load = jaCommentaryLoaders[toolId];
  if (!load) return null;
  const { default: content } = await load();

  const r = mulberry32(hash32(`jc|order|${toolId}`));
  const indexed = content.sections.map((s, idx) => ({ s, idx }));
  const concept = indexed.filter((x) => x.s.kind === "concept");
  const rest = shuffle(indexed.filter((x) => x.s.kind !== "concept"), r);
  const at = r() < 0.6 ? 0 : Math.min(1, rest.length);
  const ordered = [...rest.slice(0, at), ...concept, ...rest.slice(at)];

  return (
    <div className="mx-auto max-w-3xl space-y-9 px-4 pb-12">
      {ordered.map(({ s, idx }) => (
        <SectionView key={idx} s={s} toolId={toolId} idx={idx} />
      ))}
      {content.sources && content.sources.length > 0 && <SourcesView sources={content.sources} toolId={toolId} />}
    </div>
  );
}
