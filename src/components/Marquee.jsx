import React from 'react'

const Marquee = () => {
    const words = ["Portraits", "Editorial", "Couples", "Brand stories", "Lagos & beyond", "Shot with feeling"];
  return (
    <div>
        <div className="marquee"><div className="marquee-track">
            {[0, 1].map(copy => <div className="marquee-group" key={copy}>
                {words.map(word => <span key={word}>{word}<b>✳</b></span>)}
                </div>)}
            </div>
        </div>;
    </div>
  )
}

export default Marquee
