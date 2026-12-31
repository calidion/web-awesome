import { useEffect, useState } from "react";
import { nodeId, orderedChildren, type SiteNode } from "./Sites";
import "./scss/sidebar.scss";

type Props = { data: SiteNode };
type ItemProps = {
  item: SiteNode;
  path: number[];
  depth: number;
  active: string;
  onNavigate: (id: string) => void;
};

function NavItem({ item, path, depth, active, onNavigate }: ItemProps) {
  if (item.url) return null;
  const children = orderedChildren(item)
    .map((child, index) => ({ child, index }))
    .filter(({ child }) => !child.url && child.name);
  const id = nodeId(path);

  return (
    <li className={`side-nav-item depth-${depth}`}>
      {item.name && (
        <a className={`side-nav-link ${active === id ? "active" : ""}`} href={`#${id}`} onClick={() => onNavigate(id)}>
          {item.name}
        </a>
      )}
      {children.length > 0 && (
        <ul className="side-nav-sublist">
          {children.map(({ child, index }) => (
            <NavItem key={`${child.name}-${index}`} item={child} path={[...path, index]} depth={depth + 1} active={active} onNavigate={onNavigate} />
          ))}
        </ul>
      )}
    </li>
  );
}

function Sidebar({ data }: Props) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const updateActive = () => {
      const headings = Array.from(document.querySelectorAll<HTMLElement>(".group-title[id]"));
      let current = headings[0]?.id || "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 120) current = heading.id;
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [data]);

  return (
    <aside className="side-nav card-surface">
      <div className="side-nav-head">
        <p className="section-kicker">QUICK JUMP</p>
        <h2 className="side-nav-title">分类导航</h2>
      </div>
      <nav aria-label="分类快速导航">
        <ul className="side-nav-list">
          {orderedChildren(data).map((item, index) => (
            <NavItem key={`${item.name}-${index}`} item={item} path={[index]} depth={0} active={active} onNavigate={setActive} />
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
