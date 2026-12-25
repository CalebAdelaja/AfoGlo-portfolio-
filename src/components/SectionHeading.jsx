import React from 'react'
const SectionHeading = ({ number, label, title, description }) => {
  return (
    <div>
        <div className="section-heading reveal">
            <p className="eyebrow">{number} / {label}</p>
            <h2>{title}</h2>
            {description && <p className="section-description">{description}</p>}
        </div>
    </div>
  )
}

export default SectionHeading
