function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="KitchenSpace home">
        <span className="brand-mark">K</span>
        <span>kitchen<span className="brand-light">space</span></span>
      </a>

      <nav className="navigation" aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#benefits">Why KitchenSpace</a>
        <a className="nav-cta" href="mailto:hello@kitchenspace.example">Get in touch <span>↗</span></a>
      </nav>
    </header>
  )
}

export default Header
