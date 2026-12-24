import type { QNode } from '@/lib/qa';
import { slugify } from '@/lib/qa';

const H = ({ html }: { html: string }) => <span dangerouslySetInnerHTML={{ __html: html }} />;

/** Render book content nodes: headings, paragraphs, lists, tables and coloured boxes. */
export default function QaNodes({ nodes }: { nodes: QNode[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (n.t === 'li') {
      const items: string[] = [];
      while (i < nodes.length && nodes[i].t === 'li') items.push((nodes[i++] as { html: string }).html);
      i--;
      out.push(<ul key={i}>{items.map((h, k) => <li key={k}><H html={h} /></li>)}</ul>);
      continue;
    }
    switch (n.t) {
      case 'label': break;
      case 'h1': out.push(<h2 key={i} id={slugify(n.html)}><H html={n.html} /></h2>); break;
      case 'h2': out.push(<h2 key={i} id={slugify(n.html)}><H html={n.html} /></h2>); break;
      case 'h3': out.push(<h3 key={i}><H html={n.html} /></h3>); break;
      case 'h4': out.push(<h4 key={i}><H html={n.html} /></h4>); break;
      case 'p': out.push(<p key={i}><H html={n.html} /></p>); break;
      case 'oli': out.push(<p key={i} className="oli"><H html={n.html} /></p>); break;
      case 'table':
        out.push(
          <div key={i} className="qtable"><table>
            <tbody>
              {n.rows.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => (n.head && ri === 0 ? <th key={ci}><H html={c} /></th> : <td key={ci}><H html={c} /></td>))}</tr>
              ))}
            </tbody>
          </table></div>,
        );
        break;
      case 'box':
        out.push(
          <aside key={i} className={`qbox qbox-${n.kind}`}>
            {n.title && (n.example ? <h3 className="qex">{n.title}</h3> : <div className="qbox-t">{n.title}</div>)}
            <QaNodes nodes={n.children} />
          </aside>,
        );
        break;
    }
  }
  return <>{out}</>;
}
