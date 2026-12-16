import { useState } from "react";
import "./scss/search-bar.scss";

type Engine = { id: "google" | "bing" | "baidu"; name: string; url: string };

const engines: Engine[] = [
  { id: "google", name: "Google", url: "https://www.google.com/search?q=" },
  { id: "bing", name: "Bing", url: "https://global.bing.com/search?q=" },
  { id: "baidu", name: "Baidu", url: "https://www.baidu.com/s?wd=" },
];

function EngineIcon({ id }: { id: Engine["id"] }) {
  if (id === "google") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="engine-icon">
        <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.5c-.2 1.3-1 2.5-2.1 3.2v2.7h3.4c2-1.8 3-4.5 3-7.8z" />
        <path fill="#34A853" d="M12 22c2.8 0 5.2-.9 6.9-2.5l-3.4-2.7c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.7v2.8C4.4 19.6 7.9 22 12 22z" />
        <path fill="#FBBC05" d="M6.2 13.5c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V6.7H2.7A9.9 9.9 0 0 0 2 11.5c0 1.6.4 3.2 1.1 4.8l3.5-2.8z" />
        <path fill="#EA4335" d="M12 6c1.5 0 2.9.5 4 1.6l3-3C17.2 2.9 14.8 2 12 2 7.9 2 4.4 4.4 2.7 7.7l3.5 2.8c.8-2.5 3.1-4.5 5.8-4.5z" />
      </svg>
    );
  }
  if (id === "bing") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="engine-icon">
        <path fill="#0ea5e9" d="M5 3l4 1.5v10.2l5.6-3.2-2.7-1.3-1.7-4.2L19 9.3v4.2L9 19 5 16.7V3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="engine-icon">
      <circle cx="12" cy="12" r="9" fill="#2563eb" />
      <path fill="#fff" d="M8.2 14.8c0-1.1.4-1.8 1.5-2.4l1.1-.6c.7-.4 1-.8 1-1.5 0-.8-.6-1.4-1.6-1.4-1.1 0-1.8.6-2 1.7l-1.8-.4c.3-1.9 1.8-3 3.9-3 2.2 0 3.7 1.2 3.7 3 0 1.4-.7 2.3-2.1 3.1l-1 .5c-.6.3-.8.6-.8 1.1v.4H8.2v-.5zm.1 1.7h2.1V18H8.3v-1.5z" />
    </svg>
  );
}

function SearchBar() {
  const [engine, setEngine] = useState<Engine>(engines[0]);
  const [query, setQuery] = useState("");

  const searchUrl = engine.url + encodeURIComponent(query);
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    window.open(searchUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="search-panel card-surface">
      <div className="search-panel-head">
        <div>
          <p className="section-kicker">QUICK SEARCH</p>
          <h2 className="section-title">站外快速搜索</h2>
        </div>
        <p className="search-hint">选择引擎后输入关键词，回车即可打开结果。</p>
      </div>
      <form className="search-form" onSubmit={onSubmit}>
        <div className="dropdown">
          <button className="btn btn-light engine-btn dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
            <EngineIcon id={engine.id} />
            <span>{engine.name}</span>
          </button>
          <ul className="dropdown-menu">
            {engines.map((item) => (
              <li key={item.id}>
                <button type="button" className="dropdown-item engine-option" onClick={() => setEngine(item)}>
                  <EngineIcon id={item.id} />
                  <span>{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <label className="visually-hidden" htmlFor="global-search">搜索关键词</label>
        <input
          id="global-search"
          type="text"
          className="form-control search-input"
          placeholder="搜索框架、工具、文档..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-primary btn-query" disabled={!query.trim()}>
          搜索
        </button>
      </form>
    </section>
  );
}

export default SearchBar;
