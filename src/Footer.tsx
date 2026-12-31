import "./scss/footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-copy">
        <span>© 田一块网址导航</span>
        <span className="footer-sep">·</span>
        <span>
          maintained by{" "}
          <a target="_blank" rel="noreferrer" href="https://github.com/calidion">
            calidion
          </a>
        </span>
      </p>
    </footer>
  );
}

export default Footer;
