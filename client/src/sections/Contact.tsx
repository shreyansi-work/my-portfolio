import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { profile } from '../data/profile';
import { sendContact } from '../lib/api';
import { LIMITS, validateContact, type ContactFields, type FieldErrors } from '../lib/validate';
import SectionHead from '../components/SectionHead';
import Reveal from '../components/Reveal';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LeetCodeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from '../components/Icons';

type Status = 'idle' | 'sending' | 'success' | 'error';
const empty: ContactFields = { name: '', email: '', subject: '', message: '' };

function ContactLink({
  icon,
  label,
  href,
  text,
  external,
}: {
  icon: ReactNode;
  label: string;
  href?: string;
  text: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[0.4rem] border border-line bg-bg-2 text-secondary transition-colors group-hover:border-accent/40 group-hover:text-accent-hover">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[0.5rem] uppercase tracking-[0.14em] text-secondary">{label}</span>
        <span className="mt-0.5 block break-words text-[0.78rem] font-medium text-fg">{text}</span>
      </span>
      {href && (
        <ArrowUpRightIcon
          width={14}
          height={14}
          className="ml-auto shrink-0 text-secondary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-hover"
        />
      )}
    </>
  );

  const className =
    'group flex items-center gap-3.5 rounded-xl border border-line bg-panel px-3.5 py-3 transition-all hover:border-accent/30 hover:bg-panel-2';

  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={className}>
          {inner}
        </a>
      ) : (
        <div className={className}>{inner}</div>
      )}
    </li>
  );
}

export default function Contact() {
  const [values, setValues] = useState<ContactFields>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const openedAt = useRef(Date.now());

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof ContactFields]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus('idle');
      setFeedback('');
      return;
    }
    setStatus('sending');
    setFeedback('');
    const result = await sendContact({ ...values, website: honeypot, elapsedMs: Date.now() - openedAt.current });
    if (result.ok) {
      setStatus('success');
      setFeedback(result.message);
      setValues(empty);
      openedAt.current = Date.now();
    } else {
      setStatus('error');
      setFeedback(result.error);
      if (result.fieldErrors) setErrors(result.fieldErrors as FieldErrors);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard can be blocked; the mailto link still works */
    }
  };

  const err = (key: keyof ContactFields) => errors[key];

  return (
    <SectionHead
      id="contact"
      index="08"
      eyebrow="Contact"
      title={
        <>
          Let&apos;s build something <span className="serif-italic text-flare">useful</span>.
        </>
      }
      description="Open to full-stack, React/Node and AI engineering roles. Email or LinkedIn is the fastest way to reach me — or send a note with the form."
      className="border-t border-line bg-bg-2/30"
    >
      <div className="grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-[0.4rem] border border-line bg-panel px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-mint" />
            </span>
            <span className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-fg/90">{profile.availability}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-start gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex min-w-0 items-baseline gap-2 font-display text-[clamp(1rem,1.9vw,1.4rem)] font-semibold tracking-tight transition-colors hover:text-accent-hover"
            >
              {profile.email}
              <ArrowUpRightIcon width={17} height={17} className="shrink-0 text-secondary transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-hover" />
            </a>
            <button type="button" onClick={copyEmail} className="icon-btn h-9 w-9 shrink-0" aria-label={copied ? 'Email copied' : 'Copy email address'}>
              {copied ? <CheckIcon width={15} height={15} className="text-mint" /> : <CopyIcon width={15} height={15} />}
            </button>
          </div>
          <p className="mt-2 font-mono text-[0.52rem] uppercase tracking-[0.14em] text-secondary" role="status" aria-live="polite">
            {copied ? 'Copied to clipboard' : 'Click to copy · opens your mail app'}
          </p>

          <ul className="mt-8 space-y-2.5">
            <ContactLink
              icon={<LinkedinIcon width={16} height={16} />}
              label="LinkedIn"
              href={profile.linkedin}
              text="linkedin.com/in/shreyansi-ariwala"
              external
            />
            <ContactLink
              icon={<GithubIcon width={16} height={16} />}
              label="GitHub"
              href={profile.github}
              text="github.com/shreyansi-work"
              external
            />
            <ContactLink
              icon={<LeetCodeIcon width={16} height={16} />}
              label="LeetCode"
              href={profile.leetcode}
              text="leetcode.com/u/Shreyansi_Ariwala"
              external
            />
            <ContactLink icon={<MapPinIcon width={16} height={16} />} label="Location" text={profile.location} />
          </ul>

          <div className="mt-6 rounded-xl border border-line bg-panel p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-secondary">Resume</p>
              <DownloadIcon width={13} height={13} className="text-flare/80" />
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <a
                href={profile.resumeAiFullStack}
                download
                className="group flex items-center gap-2.5 rounded-lg border border-line bg-bg-2/70 px-3 py-2.5 text-[0.7rem] font-semibold transition-colors hover:border-accent/35 hover:text-accent-hover"
              >
                <DownloadIcon width={14} height={14} />
                AI Full-Stack
              </a>
              <a
                href={profile.resumeFullStack}
                download
                className="group flex items-center gap-2.5 rounded-lg border border-line bg-bg-2/70 px-3 py-2.5 text-[0.7rem] font-semibold transition-colors hover:border-accent/35 hover:text-accent-hover"
              >
                <DownloadIcon width={14} height={14} />
                Full-Stack
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal variant="right" delay={100}>
          <form onSubmit={onSubmit} noValidate className="panel relative overflow-hidden p-5 sm:p-7">
            <div
              aria-hidden
              className="absolute -right-24 -top-24 h-60 w-60 rounded-full opacity-60 blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--flare-soft), transparent 70%)' }}
            />
            <div className="relative flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold tracking-tight">Send a message</h3>
                <p className="mt-1 text-[0.78rem] text-secondary">Tell me about the role, product or problem.</p>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[0.4rem] border border-line bg-bg-2 text-flare">
                <MailIcon width={16} height={16} />
              </span>
            </div>

            <div className="relative mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name.max}
                  value={values.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className="input mt-2"
                  aria-invalid={!!err('name')}
                  aria-describedby={err('name') ? 'name-error' : undefined}
                />
                {err('name') && (
                  <p id="name-error" className="mt-1.5 text-[0.68rem] text-danger">
                    {err('name')}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={values.email}
                  onChange={onChange}
                  placeholder="you@company.com"
                  className="input mt-2"
                  aria-invalid={!!err('email')}
                  aria-describedby={err('email') ? 'email-error' : undefined}
                />
                {err('email') && (
                  <p id="email-error" className="mt-1.5 text-[0.68rem] text-danger">
                    {err('email')}
                  </p>
                )}
              </div>
            </div>

            <div className="relative mt-4">
              <label htmlFor="subject" className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                maxLength={LIMITS.subject.max}
                value={values.subject}
                onChange={onChange}
                placeholder="What would you like to discuss?"
                className="input mt-2"
                aria-invalid={!!err('subject')}
                aria-describedby={err('subject') ? 'subject-error' : undefined}
              />
              {err('subject') && (
                <p id="subject-error" className="mt-1.5 text-[0.68rem] text-danger">
                  {err('subject')}
                </p>
              )}
            </div>

            <div className="relative mt-4">
              <label htmlFor="message" className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-secondary">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                maxLength={LIMITS.message.max}
                value={values.message}
                onChange={onChange}
                placeholder="A little context helps — team, timeline, stack or the problem you're solving."
                className="input mt-2 resize-y"
                aria-invalid={!!err('message')}
                aria-describedby={err('message') ? 'message-error' : 'message-count'}
              />
              <div className="mt-1.5 flex justify-between gap-4 text-[0.66rem]">
                <span id="message-error" className="text-danger">
                  {err('message')}
                </span>
                <span id="message-count" className="ml-auto font-mono text-[0.6rem] text-secondary">
                  {values.message.length}/{LIMITS.message.max}
                </span>
              </div>
            </div>

            {/* Honeypot: hidden from people; bots tend to fill it in. */}
            <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="relative mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send message'}
                <SendIcon width={14} height={14} />
              </button>
              <div role="status" aria-live="polite" className="text-[0.78rem]">
                {status === 'success' && (
                  <p className="flex items-center gap-2 font-medium text-mint">
                    <CheckIcon width={17} height={17} /> {feedback}
                  </p>
                )}
                {status === 'error' && <p className="font-medium text-danger">{feedback}</p>}
              </div>
            </div>

            <p className="relative mt-4 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-secondary">
              Your details are only used to reply to this message.
            </p>
          </form>
        </Reveal>
      </div>
    </SectionHead>
  );
}
