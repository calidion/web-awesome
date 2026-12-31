import type { SyntheticEvent } from "react";

export type SiteNode = {
  name: string;
  url?: string;
  desc?: string;
  favicon?: string;
  weight?: number;
  items?: SiteNode[];
};

type Props = { item: SiteNode; depth: number; path?: number[] };

export function nodeId(path: number[]) {
  return `category-${path.join("-")}`;
}

export function orderedChildren(item: SiteNode): SiteNode[] {
  return [...(item.items || [])].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0));
}

function faviconSrc(item: SiteNode) {
  if (item.favicon) return item.favicon;
  return "";
}

function Sites({ item, depth, path = [] }: Props) {
  const isLink = Boolean(item.url);
  const children = orderedChildren(item);
  const icon = faviconSrc(item);

  if (isLink) {
    return (
      <li className="site-node site-link-node">
        <a className="site-card" href={item.url} target="_blank" rel="noreferrer" title={item.desc ? `${item.name} — ${item.desc}` : item.name}>
          <span className="site-icon-wrap">
            {icon ? (
              <img
                src={icon}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={(e: SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.style.display = "none";
                  e.currentTarget.nextElementSibling?.classList.remove("hidden-fallback");
                }}
              />
            ) : null}
            <span className={`site-icon-fallback ${icon ? "hidden-fallback" : ""}`} aria-hidden="true">
              {item.name.slice(0, 1).toUpperCase()}
            </span>
          </span>
          <span className="site-name">{item.name}</span>
        </a>
      </li>
    );
  }

  const Heading = depth <= 1 ? "h3" : "h4";
  return (
    <li className={`site-node site-group depth-${depth}`}>
      {item.name && <Heading id={nodeId(path)} className="group-title">{item.name}</Heading>}
      {children.length > 0 && (
        <ul className="site-list">
          {children.map((child, index) => (
            <Sites key={`${child.name}-${child.url || "group"}-${index}`} item={child} depth={depth + 1} path={[...path, index]} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default Sites;
