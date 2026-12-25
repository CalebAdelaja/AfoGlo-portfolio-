import { useState, useEffect } from 'react'

function WhatsAppIcon() {
  return (
    <svg className="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true">
      <path fill="currentColor" d="M16 3C8.83 3 3 8.72 3 15.75c0 2.25.62 4.45 1.79 6.36L3.2 28.8l6.83-1.78A13.1 13.1 0 0 0 16 28.5c7.17 0 13-5.72 13-12.75S23.17 3 16 3Zm0 23.3c-2.05 0-4.06-.55-5.81-1.59l-.42-.25-4.05 1.06 1.08-3.94-.27-.44A10.36 10.36 0 0 1 5.2 15.75C5.2 9.99 10.04 5.2 16 5.2s10.8 4.79 10.8 10.55S21.96 26.3 16 26.3Z"/>
      <path fill="currentColor" d="M22.03 18.2c-.32-.16-1.9-.92-2.19-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.49-2.57-1.57-.95-.83-1.59-1.86-1.77-2.18-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.32-1.11 1.08-1.11 2.63s1.14 3.05 1.3 3.26c.16.21 2.24 3.58 5.53 4.87.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.77 2.17-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z"/>
    </svg>
  );
}

const WhatsAppFloat = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > window.innerHeight * .7);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
  return (
    <div>
        <a
        className={`whatsapp-float ${visible ? "show" : ""}`}
        href="https://wa.me/2347043796510?text=Hi%20AfoGlo%2C%20I%27d%20like%20a%20quote%20for%20a%20project."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with AfoGlo on WhatsApp"
        >
        <WhatsAppIcon />
        </a>
    </div>
  )
}

export default WhatsAppFloat
