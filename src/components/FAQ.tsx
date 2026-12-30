import { Plus } from 'lucide-react'
import type { Question } from '@/lib/structuredData'

export default function FAQ({ items }: { items: Question[] }) {
  return (
    <div id="faq" className="buyer-faq">
      {items.map(({ q, a }, index) => (
        <details key={q} open={index === 0}>
          <summary>
            <h3>
              {q}
              <Plus size={19} aria-hidden />
            </h3>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
