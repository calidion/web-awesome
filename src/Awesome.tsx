import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import "./scss/awesome.scss";
import Sites, { nodeId, orderedChildren, type SiteNode } from "./Sites";
import Sidebar from "./Sidebar";

function Awesome() {
  const [percentage, setPercentage] = useState(0);
  const [isFetched, setIsFetched] = useState(false);
  const [sites, setSites] = useState<SiteNode | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLElement | null>(null);
  const categories = sites ? orderedChildren(sites) : [];
  const activeCategory = categories[activeIndex] || categories[0];

  useEffect(() => {
    if (isFetched) return;
    let cancelled = false;
    const dataUrl = `${import.meta.env.BASE_URL}data/sites.json?v=${Date.now()}`;
    fetch(dataUrl, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then((json: SiteNode) => {
        if (cancelled) return;
        setSites(json);
        setIsFetched(true);
        setPercentage(100);
      })
      .catch((e: Error) => {
        if (cancelled) return;
        setError(e.message || "加载失败");
        setIsFetched(true);
      });
    return () => {
      cancelled = true;
    };
  }, [isFetched]);

  useEffect(() => {
    if (isFetched) return;
    const timer = setInterval(() => {
      setPercentage((p) => (p >= 90 ? 90 : p + 5));
    }, 80);
    return () => clearInterval(timer);
  }, [isFetched]);

  const selectCategory = (index: number) => {
    if (index < 0 || index >= categories.length) return;
    if (index !== activeIndex) setActiveIndex(index);
    const panel = panelRef.current;
    if (!panel) return;
    const panelTop = panel.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > panelTop - 100) {
      window.scrollTo({ top: Math.max(panelTop - 92, 0), behavior: "smooth" });
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = categories.length;
    if (!count) return;
    let next = activeIndex;
    if (event.key === "ArrowRight") next = (activeIndex + 1) % count;
    else if (event.key === "ArrowLeft") next = (activeIndex - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    else return;
    event.preventDefault();
    selectCategory(next);
    document.getElementById(`category-tab-${next}`)?.focus();
  };

  return (
    <div className={`directory-layout${sites ? "" : " directory-layout-loading"}`}>
      {sites && <Sidebar data={sites} activeIndex={activeIndex} onSelectCategory={selectCategory} />}
      <div className="content-column">
        {sites && categories.length > 0 && (
          <div className="category-tabs card-surface" role="tablist" aria-label="一级分类" onKeyDown={handleTabKeyDown}>
            {categories.map((category, index) => (
              <button
                key={`${category.name}-${index}`}
                id={`category-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls="category-panel"
                tabIndex={activeIndex === index ? 0 : -1}
                className={`category-tab ${activeIndex === index ? "active" : ""}`}
                onClick={() => selectCategory(index)}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        <section className="links card-surface" ref={panelRef}>
          <div className="links-head">
            <div>
              <p className="section-kicker">CURATED DIRECTORY</p>
              <h2 className="section-title">精选站点目录</h2>
            </div>
            <p className="links-meta">覆盖通用、IT、建筑、化工、财会、芯片与各行业站点</p>
          </div>

          {!isFetched && (
            <div className="loading-wrap">
              <div className="progress" role="progressbar" aria-label="加载进度" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ width: `${percentage}%` }} />
              </div>
              <p className="loading-text">正在加载站点数据...</p>
            </div>
          )}

          {error && <p className="alert alert-warning mb-0">站点数据加载失败：{error}</p>}

          {isFetched && !error && activeCategory && (
            <div id="category-panel" role="tabpanel" aria-labelledby={`category-tab-${activeIndex}`}>
              <ul className="root">
                <Sites item={activeCategory} depth={1} path={[activeIndex]} />
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Awesome;
