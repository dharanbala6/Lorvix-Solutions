const prompts = [
  ['Business type', 'e.g. machine shop or fashion retailer'],
  ['Pages or products', 'Approximate count'],
  ['Features', 'e.g. quote requests or size filters'],
  ['Integrations', 'e.g. inventory or payments'],
  ['Preferred timing', 'Optional launch window'],
]

export default function ScopeBuilder({ onBuild, remaining }: {
  onBuild: (brief: string) => void
  remaining: number
}) {
  return (
    <details id="brief-builder" className="scope-builder">
      <summary>Need help writing your brief?</summary>
      <p>Add what you know. You can edit the result before sending.</p>
      {prompts.map(([label, hint]) => (
        <label key={label}>{label}
          <input type="text" placeholder={hint} maxLength={180} data-prompt={label}
            onKeyDown={e => { if (e.key === 'Enter') e.preventDefault() }} />
        </label>
      ))}
      <button className="text-link" type="button" onClick={event => {
        const box = event.currentTarget.closest('details')!
        const inputs = [...box.querySelectorAll<HTMLInputElement>('input')]
        const brief = inputs.filter(i => i.value.trim()).map(i => i.dataset.prompt + ' — ' + i.value.trim()).join('\n')
        const error = box.querySelector('output')!
        error.textContent = !brief ? 'Add a detail to get started.' :
          brief.length > remaining ? 'Shorten the brief or existing requirements to fit 2,000 characters.' : ''
        if (error.textContent) return
        onBuild(brief)
        inputs.forEach(i => { i.value = '' })
        box.open = false
      }}>Add to requirements</button>
      <output />
    </details>
  )
}
