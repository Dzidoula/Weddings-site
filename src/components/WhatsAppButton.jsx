import { WHATSAPP_URL } from '../lib/whatsapp'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter sur WhatsApp"
      className="group fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgb(37_211_102_/_0.45)] transition hover:scale-105 hover:bg-[#1ebe57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C9.4 3 4 8.3 4 14.8c0 2.1.56 4.1 1.62 5.9L4 29l8.5-1.55A12.2 12.2 0 0 0 16.04 27C22.7 27 28 21.7 28 15.2S22.7 3 16.04 3zm0 21.9c-1.8 0-3.55-.48-5.08-1.38l-.36-.2-5.05.92.93-4.86-.23-.38a9.7 9.7 0 0 1-1.5-5.2c0-5.4 4.5-9.8 10.3-9.8 5.78 0 10.28 4.4 10.28 9.8 0 5.4-4.5 9.8-10.29 9.8zm5.66-7.35c-.31-.15-1.83-.9-2.11-1-.28-.1-.49-.15-.7.15-.2.31-.8 1-.98 1.2-.18.2-.36.23-.67.08-.31-.15-1.32-.48-2.51-1.54-.93-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.15-.18.2-.31.31-.51.1-.2.05-.38-.03-.53-.08-.15-.7-1.67-.96-2.28-.25-.6-.5-.51-.7-.52h-.6c-.2 0-.53.08-.8.38-.28.31-1.06 1.03-1.06 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.16 4.56 2.16.93 2.6.8 3.07.76.47-.05 1.52-.62 1.74-1.21.21-.6.21-1.1.15-1.21-.06-.1-.28-.18-.59-.33z" />
      </svg>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-anthracite px-3 py-1.5 font-sans-body text-xs text-ivoire opacity-0 transition group-hover:opacity-100 md:inline">
        WhatsApp
      </span>
    </a>
  )
}
