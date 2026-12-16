function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-dot"></span> A better space for food creators</p>
        <h1>Your kitchen.<br /><em>Your rules.</em></h1>
        <p className="hero-description">
          Big ideas deserve a proper kitchen. Find flexible, professional
          cooking spaces that give your food business room to grow.
        </p>
        <div className="hero-actions">
          <a className="primary-button" href="mailto:hello@kitchenspace.example">Find your kitchen <span>→</span></a>
          <a className="text-link" href="#how-it-works">Explore how it works</a>
        </div>
        <div className="hero-note">
          <span className="avatar-stack"><i>✦</i><i>✿</i><i>●</i></span>
          <span>Made for chefs, bakers &amp; food entrepreneurs</span>
        </div>
      </div>

      <div className="hero-visual" role="img" aria-label="Bright professional shared kitchen with stainless steel worktops">
        <div className="image-label">
          <span className="label-icon">⌂</span>
          <span><strong>Space to create</strong><small>Professional kitchens, made flexible</small></span>
        </div>
        <div className="visual-stamp">MAKE<br />GOOD<br /><em>FOOD.</em></div>
      </div>
    </section>
  )
}

export default Hero
