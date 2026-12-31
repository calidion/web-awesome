import { useEffect, useState } from "react";
import { nodeId, orderedChildren, type SiteNode } from "./Sites";
import "./scss/sidebar.scss";

type Props = {
  data: SiteNode;
  activeIndex: number;
  onSelectCategory: (index: number) => void;
};

function Sidebar({ data, activeIndex, onSelectCategory }: Props) {
  const [activeId, setActiveId] = useState("");
  const categories = orderedChildren(data);
  const categoryId = nodeId([activeIndex]);

  useEffect(() => {
    setActiveId(categoryId);
    const updateActive = () => {
      const headings = Array.from(document.querySelectorAll<HTMLElement>(".links .group-title[id]"));
      let current = categoryId;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 150) current = heading.id;
      }
      setActiveId(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [data, activeIndex, categoryId]);

  const activeGroups = categories[activeIndex]
    ? orderedChildren(categories[activeIndex])
        .map((child, index) => ({ child, index }))
        .filter(({ child }) => !child.url && child.name)
    : [];

  return (
    <aside className="side-nav card-surface">
      <div className="side-nav-head">
        <p className="section-kicker">QUICK JUMP</p>
        <h2 className="side-nav-title">分类导航</h2>
      </div>
      <nav aria-label="分类快速导航">
        <ul className="side-nav-list">
          {categories.map((item, index) => (
            <li key={`${item.name}-${index}`} className="side-nav-item">
              <button
                type="button"
                className={`side-nav-link side-nav-category-link ${index === activeIndex ? "active" : ""}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => onSelectCategory(index)}
              >
                {item.name}
              </button>
              {index === activeIndex && activeGroups.length > 0 && (
                <ul className="side-nav-sublist">
                  {activeGroups.map(({ child, index: groupIndex }) => {
                    const id = nodeId([index, groupIndex]);
                    return (
                      <li key={`${child.name}-${groupIndex}`} className="side-nav-item">
                        <a
                          className={`side-nav-link ${activeId === id ? "active" : ""}`}
                          href={`#${id}`}
                          onClick={(event) => {
                            event.preventDefault();
                            setActiveId(id);
                            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                          }}
                        >
                          {child.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
