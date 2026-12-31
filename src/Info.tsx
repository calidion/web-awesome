import "./scss/info.scss";

function Info() {
  return (
    <header className="hero">
      <div className="hero-top">
        <div className="brand-mark">
          <img className="brand-avatar" src="./images/logo/calidion.svg" alt="" />
          <span className="brand-name">田一块网址导航</span>
        </div>
        <div className="info-bar">
          <a href="https://github.com/calidion/webfullstack-awesome" target="_blank" rel="noreferrer">
            <img alt="GitHub stars" src="./images/badges/stars.svg" width="86" height="20" loading="lazy" />
          </a>
          <a href="https://github.com/calidion/webfullstack-awesome/fork" target="_blank" rel="noreferrer">
            <img alt="GitHub forks" src="./images/badges/forks.svg" width="86" height="20" loading="lazy" />
          </a>
          <a href="https://github.com/calidion/webfullstack-awesome/issues/1" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-primary hero-btn">
            新站提交
          </a>
          <a href="https://github.com/calidion/webfullstack-awesome/issues/2" target="_blank" rel="noreferrer" className="btn btn-sm btn-outline-secondary hero-btn">
            功能请求
          </a>
        </div>
      </div>
      <p className="eyebrow">CURATED WEB DIRECTORY</p>
      <h1 className="hero-title">田一块网址导航</h1>
      <p className="hero-subtitle">精选通用、IT、建筑、化工、财会、芯片等各行业常用网站，帮你更快找到可信赖的网址资源。</p>
    </header>
  );
}

export default Info;
