import { useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'

export default function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const id = question.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-card backdrop-blur-sm">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-fg-primary transition-colors hover:bg-hover"
        >
          {question}
          <CaretDown
            size={16}
            className={`shrink-0 text-fg-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <div
        id={`faq-${id}`}
        hidden={!open}
        className="border-t border-line px-5 py-4 text-sm leading-relaxed text-fg-secondary"
      >
        {answer}
      </div>
    </div>
  )
}
