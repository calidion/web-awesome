import "./scss/footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-copy">
        <span>© WebFullStack Awesome</span>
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
