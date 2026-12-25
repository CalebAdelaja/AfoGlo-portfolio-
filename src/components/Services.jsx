import SectionHeading from './SectionHeading';
const services = [
  ["◉", "Portraits", "Honest portraits for individuals, creatives and teams."],
  ["♡", "Couples & occasions", "Quiet moments, big feelings and everything in between."],
  ["▧", "Brands & editorial", "Distinctive imagery for products, campaigns and stories."]
];
const Services = () => {

  return (
    <div>
        <section className="services section-pink">
            <div className="wrap">
                <SectionHeading number="03" label="WHAT I SHOOT" title="Made to be remembered." />
                <div className="service-list">
                {services.map(([icon, title, description], index) => (
                    <div className="service-row reveal" key={title}>
                    <span className="service-icon">{icon}</span><h3>{title}</h3><p>{description}</p><span className="service-number">0{index + 1}</span>
                    </div>
                ))}
                </div>
            </div>
        </section>
    </div>
  )
}

export default Services
