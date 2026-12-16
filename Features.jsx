const features = [
  {
    number: '01',
    icon: '⌂',
    title: 'Professional spaces',
    description: 'Work in well-equipped kitchens designed for real food preparation, not makeshift setups.',
  },
  {
    number: '02',
    icon: '◷',
    title: 'Book on your time',
    description: 'Choose a space and schedule that fits your production needs and your budget.',
  },
  {
    number: '03',
    icon: '↗',
    title: 'Grow your business',
    description: 'Spend less time worrying about facilities and more time building something people love.',
  },
]

function Features() {
  return (
    <section className="features-section" id="benefits">
      <div className="section-heading" id="how-it-works">
        <p className="eyebrow">THE KITCHENSPACE DIFFERENCE</p>
        <h2>Everything you need.<br /><em>Nothing you don't.</em></h2>
        <p>From your first batch to your next big order, get the space and flexibility to make it happen.</p>
      </div>

      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <div className="feature-topline"><span>{feature.number}</span><span className="feature-icon">{feature.icon}</span></div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>
    </section>

  )
function F1() {
    <section>
      <h1>ADITEE SABLE</h1>
    </section>

}

}

export default Features
