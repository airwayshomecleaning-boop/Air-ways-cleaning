import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { COMPANY } from '../data/content'

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: `Hi! Welcome to ${COMPANY.name}. How can we help with your air quality today?`,
    },
  ])
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function send(e) {
    e.preventDefault()
    const trimmed = message.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }])
    setMessage('')
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: `Thanks! A specialist will follow up shortly. Or text us now at ${COMPANY.phone}.`,
        },
      ])
    }, 700)
  }

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3">
      {open && (
        <div className="animate-float-in flex h-[420px] w-[min(100vw-2rem,340px)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-navy/25 ring-1 ring-navy/10">
          <div className="flex items-center justify-between bg-chat px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">Chat with us</p>
              <p className="text-xs text-white/90">Usually replies in minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 hover:bg-white/20"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-surface px-3 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <p
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                    m.from === 'user'
                      ? 'rounded-br-md bg-brand text-white'
                      : 'rounded-bl-md bg-white text-navy shadow-sm'
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-navy/5 bg-white p-3">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-full border border-navy/10 px-4 py-2 text-sm outline-none focus:border-brand"
            />
            <button
              type="submit"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-chat text-white transition hover:brightness-95"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-chat text-white shadow-lg shadow-chat/40 transition hover:scale-105"
        aria-label="Open chat"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-7 w-7" fill="white" />}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-promo text-[11px] font-bold text-white ring-2 ring-white">
            1
          </span>
        )}
      </button>
    </div>
  )
}
