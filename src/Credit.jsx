// Small "Crafted by Zetron Tech" watermark at the very bottom; opens WhatsApp. Shown on every host.
const WHATSAPP =
  'https://wa.me/918075988090?text=' +
  encodeURIComponent("Hi Zetron Tech! I saw this digital wedding invitation and I'd like to know more about your wedding cards.")

export default function Credit() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Crafted by Zetron Tech, chat on WhatsApp"
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, color: 'inherit', textDecoration: 'none' }}
    >
      <span>Crafted by</span>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.96L2 22l5.18-1.5A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.07l-.3-.18-3.07.89.9-2.99-.2-.31a8.1 8.1 0 0 1 6.8-12.48Zm-3.4 4.17c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.43 1.03 2.6c.12.17 1.75 2.8 4.32 3.81 2.13.84 2.57.67 3.03.63.46-.04 1.49-.61 1.7-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29-.25-.13-1.49-.74-1.72-.82-.23-.09-.4-.13-.57.12-.17.25-.65.82-.8.99-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.49-1.4-1.74-.14-.25-.01-.38.11-.51.11-.11.25-.29.38-.44.12-.14.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.37-.78-1.87-.2-.48-.41-.42-.57-.43h-.52Z" />
      </svg>
      <span>Zetron Tech</span>
    </a>
  )
}
