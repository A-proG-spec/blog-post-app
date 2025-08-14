import React from 'react'
import './style.css'
import { Link } from "react-router-dom";

function Footer() {
  return (
    <>

      <footer className="custom-footer">
  <p>© 2025 All Rights Reserved — Antene Wondwosen</p>
  <div className="footer-icons">
    <Link to="https://t.me/Anteneh_WS"  aria-label="Telegram">

      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M9.99998 15.2L9.9 19C10.3 19 10.5 18.8 10.7 18.6L12.6 16.8L16.6 19.7C17.3 20.1 17.8 19.9 18 19L21.9 4.6C22.1 3.6 21.5 3.2 20.8 3.5L2.9 10.3C1.9 10.7 1.9 11.3 2.7 11.6L7.3 13C8.1 13.3 8.5 12.9 8.8 12.1L10.7 7.3C10.8 7 11 6.9 11.2 7.1C11.4 7.2 11.3 7.5 11.3 7.6L9.99998 15.2Z"/>
      </svg>
    </Link>
    <Link to="https://github.com/A-proG-spec"  aria-label="GitHub">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.1-1.2-1.4-1.2-1.4-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 .1.9 1.8 3.4 1.3.1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.1-3.1-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3.1 1.1a10.7 10.7 0 0 1 5.6 0c2.2-1.4 3.1-1.1 3.1-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A10.9 10.9 0 0 0 23.5 12c0-6.3-5.2-11.5-11.5-11.5Z"/>
      </svg>
    </Link>
    <Link to="antenehwondwosen@gmail.com" aria-label="Email">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z"/>
      </svg>
    </Link>
    <Link to="https://www.instagram.com/anteneh1820/" aria-label="Instagram">

      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7Zm0 2h10c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3Zm8 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z"/>
      </svg>
    </Link>
  </div>
</footer>

    </>
  )
}

export default Footer