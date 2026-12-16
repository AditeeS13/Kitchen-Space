function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home">
        <span className="brand-mark">K</span>
        <span>kitchen<span className="brand-light">space</span></span>
      </a>
      <p>Good things happen in a shared kitchen.</p>
      <a href="mailto:hello@kitchenspace.example">hello@kitchenspace.example</a>
      <small>© {new Date().getFullYear()} KitchenSpace. Concept landing page for Case Study 53.</small>
    </footer>
  )
}

export default Footer
