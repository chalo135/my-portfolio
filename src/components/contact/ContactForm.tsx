'use client'

import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import Paper from '@/components/bench/Paper'
import Pill, { pillClasses } from '@/components/bench/Pill'
import { fill, mailtoUrl, topics, whatsappUrl, type ContactCopy, type Topic } from '@/content/contact'
import { contact } from '@/content/site'
import { cn } from '@/lib/utils'
import { prefersCalm } from '@/lib/use-seen'

// The rule is 55% ink (3.5:1 on paper). Focus keeps the global ink ring and
// turns the rule crimson; the 6px top margin keeps the ring off the label.
const fieldClasses =
  'mt-1.5 w-full rounded-none border-0 border-b-2 border-fg/55 bg-transparent px-[2px] py-[10px] text-[17px] text-paper-ink placeholder:text-fg-muted transition-colors duration-150 focus:border-accent focus-visible:outline-offset-1'

/** The postmark comes down on the stamp. */
function stampIt(form: HTMLElement | null) {
  const mark = form?.querySelector('[data-postmark]')
  if (!mark || prefersCalm()) return
  mark.animate(
    [
      { transform: 'translate(40px, -46px) scale(2) rotate(-24deg)', opacity: 0 },
      { transform: 'translate(26px, -20px) scale(0.94) rotate(-9deg)', opacity: 1, offset: 0.55 },
      { transform: 'translate(26px, -20px) scale(1) rotate(-9deg)', opacity: 0.9 },
    ],
    { duration: 420, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' }
  )
}

/**
 * The postcard. A form that posts nowhere: on a valid submit it opens the
 * visitor's email app through a mailto: URL. `children` is the address side.
 */
export default function ContactForm({
  email,
  copy,
  children,
}: {
  email: string
  copy: ContactCopy['form']
  children?: ReactNode
}) {
  const id = useId()
  const nameId = `${id}-name`
  const messageId = `${id}-message`
  const formRef = useRef<HTMLFormElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [topic, setTopic] = useState<Topic>(topics[0])
  const [sent, setSent] = useState(false)
  const [errors, setErrors] = useState({ name: false, message: false })

  function onName(e: ChangeEvent<HTMLInputElement>) {
    setName(e.target.value)
    if (errors.name) setErrors((prev) => ({ ...prev, name: false }))
  }

  function onMessage(e: ChangeEvent<HTMLTextAreaElement>) {
    setMessage(e.target.value)
    if (errors.message) setErrors((prev) => ({ ...prev, message: false }))
  }

  /** The trimmed note, or null after showing what's missing. */
  function check() {
    const cleanName = name.trim()
    const cleanMessage = message.trim()
    setErrors({ name: !cleanName, message: !cleanMessage })
    if (!cleanName) nameRef.current?.focus()
    else if (!cleanMessage) messageRef.current?.focus()
    else return { cleanName, cleanMessage, subject: fill(copy.subjects[topic], { name: cleanName }) }
    return null
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const note = check()
    if (!note) return
    // The email app opens straight away; the postmark lands while it does.
    stampIt(formRef.current)
    setSent(true)
    window.location.href = mailtoUrl(email, note.subject, note.cleanMessage, note.cleanName)
  }

  function onWhatsApp() {
    const note = check()
    if (!note) return
    stampIt(formRef.current)
    window.open(
      whatsappUrl(`${note.subject}\n\n${note.cleanMessage}\n\n${note.cleanName}`),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <Paper
      as="form"
      ref={formRef}
      tilt={-0.8}
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col shadow-postcard min-[900px]:flex-row"
    >
      {/* Message side */}
      <div className="flex flex-col gap-6 px-6 pb-7 pt-8 min-[480px]:px-9 min-[480px]:pb-8 min-[480px]:pt-9 min-[900px]:flex-[1_1_460px]">
        <div className="flex flex-col">
          <label htmlFor={nameId} className="text-[14px] font-bold">
            {copy.nameLabel}
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder={copy.namePlaceholder}
            value={name}
            onChange={onName}
            aria-invalid={errors.name || undefined}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            className={fieldClasses}
          />
          {errors.name && (
            <p id={`${nameId}-error`} role="alert" className="mt-2 text-[14px] text-accent">
              {copy.nameError}
            </p>
          )}
        </div>

        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className="mb-3 p-0 text-[14px] font-bold">{copy.topicLegend}</legend>
          <div className="flex flex-wrap gap-[10px]">
            {topics.map((t) => (
              <label
                key={t}
                className={cn(
                  pillClasses(topic === t ? 'active' : 'default'),
                  'relative cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-fg'
                )}
              >
                <input
                  type="radio"
                  name="topic"
                  value={t}
                  checked={topic === t}
                  onChange={() => setTopic(t)}
                  // Not `sr-only`: globals.css un-hides `.sr-only:focus` (for the
                  // skip link), which drew the native radio over the label.
                  className="absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0"
                />
                {copy.topics[t]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col">
          <label htmlFor={messageId} className="text-[14px] font-bold">
            {copy.messageLabel}
          </label>
          <textarea
            ref={messageRef}
            id={messageId}
            name="message"
            rows={4}
            required
            placeholder={copy.messagePlaceholder}
            value={message}
            onChange={onMessage}
            aria-invalid={errors.message || undefined}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className={cn(fieldClasses, 'min-h-[110px] resize-y')}
          />
          {errors.message && (
            <p id={`${messageId}-error`} role="alert" className="mt-2 text-[14px] text-accent">
              {copy.messageError}
            </p>
          )}
        </div>

        <div className="flex flex-col items-start gap-3">
          <div className="flex flex-wrap gap-3">
            <Pill type="submit" variant="primary" className="min-h-[52px] px-[26px] py-2 text-center text-[16px] leading-tight">
              {copy.submit}
            </Pill>
            {contact.whatsapp ? (
              <Pill onClick={onWhatsApp} className="min-h-[52px] px-[22px] py-2 text-center text-[16px] leading-tight">
                {copy.whatsapp}
              </Pill>
            ) : null}
          </div>
          <p aria-live="polite" className="text-[14px] text-fg-muted">
            {sent ? copy.sent : copy.helper}
          </p>
        </div>
      </div>

      {children}
    </Paper>
  )
}
