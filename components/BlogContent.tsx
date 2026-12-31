import React from "react";
import Link from "next/link";

// Small markdown renderer for blog posts: ## / ### headings, - and 1. lists,
// | tables |, **bold** and [links](/path). Keeps headings real <h2>/<h3> for SEO.
function inline(text: string, keyBase: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${keyBase}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={k} href={m[3]} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">{m[2]}</Link>);
    else out.push(<a key={k} href={m[3]} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">{m[2]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function BlogContent({ content }: { content: string }) {
  const lines = content.replace(/\r/g, "").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trimEnd();
    const k = `b${i}`;
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("### ")) { blocks.push(<h3 key={k} className="text-lg font-bold text-slate-900 dark:text-white mt-6">{inline(line.slice(4), k)}</h3>); i++; continue; }
    if (line.startsWith("## ")) { blocks.push(<h2 key={k} className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-8">{inline(line.slice(3), k)}</h2>); i++; continue; }
    if (/^\s*[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*] /, ""));
      blocks.push(<ul key={k} className="list-disc pl-6 space-y-1">{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ul>);
      continue;
    }
    if (/^\s*\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+\. /, ""));
      blocks.push(<ol key={k} className="list-decimal pl-6 space-y-1">{items.map((t, j) => <li key={j}>{inline(t, `${k}-${j}`)}</li>)}</ol>);
      continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
        if (!cells.every(c => /^:?-+:?$/.test(c))) rows.push(cells);
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div key={k} className="overflow-x-auto">
          <table className="w-full text-sm border border-slate-200 dark:border-slate-700">
            <thead className="bg-slate-100 dark:bg-slate-800"><tr>{head.map((c, j) => <th key={j} className="text-left p-2 border-b border-slate-200 dark:border-slate-700">{inline(c, `${k}-h${j}`)}</th>)}</tr></thead>
            <tbody>{body.map((r, ri) => <tr key={ri} className="border-b border-slate-100 dark:border-slate-800">{r.map((c, j) => <td key={j} className="p-2 align-top">{inline(c, `${k}-${ri}-${j}`)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |\s*[-*] |\s*\d+\. |\|)/.test(lines[i])) para.push(lines[i++].trim());
    blocks.push(<p key={k}>{inline(para.join(" "), k)}</p>);
  }
  return <>{blocks}</>;
}
