import { useEffect, useState } from "react";
import "./scss/awesome.scss";
import Sites, { SiteNode } from "./Sites";
import Sidebar from "./Sidebar";

function Awesome() {
  const [percentage, setPercentage] = useState(0);
  const [isFetched, setIsFetched] = useState(false);
  const [sites, setSites] = useState<SiteNode | null>(null);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div className={`directory-layout${sites ? "" : " directory-layout-loading"}`}>
      {sites && <Sidebar data={sites} />}
      <section className="links card-surface">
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

        {isFetched && !error && sites && (
          <ul className="root">
            <Sites item={sites} depth={0} />
          </ul>
        )}
      </section>
    </div>
  );
}

export default Awesome;
