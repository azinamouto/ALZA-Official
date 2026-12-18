import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, LoaderCircle, Mail, MapPin, Plus } from 'lucide-react';
import { COMPANY_INFO, SERVICES_DATA } from '../data/companyData';
import { Reveal } from '../components/common/MotionPrimitives';

interface ContactPageProps {
  initialInterest: string;
  onOpenPrivacy: () => void;
}

type Draft = { subject: string; body: string };
type Errors = Partial<Record<'name' | 'email' | 'category' | 'message' | 'privacy', string>>;

const recipient = COMPANY_INFO.primaryEmail;
const timelines = ['Within 1 month', '1–3 months', '3–6 months', 'Next fiscal budget cycle', 'Exploratory'];
const budgets = ['Under discussion', 'Under ₱150,000', '₱150,000–₱500,000', 'Over ₱500,000'];

export function ContactPage({ initialInterest, onOpenPrivacy }: ContactPageProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [draft, setDraft] = useState<Draft | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'copied' | 'failed'>('idle');
  const preview = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? '').trim();
    const email = value('email');
    const issues: Errors = {};
    if (!value('name')) issues.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !event.currentTarget.querySelector<HTMLInputElement>('#email')?.validity.valid)
      issues.email = 'Enter an email address such as name@example.com.';
    if (!value('category')) issues.category = 'Choose a service or select General inquiry.';
    if (!value('message')) issues.message = 'Tell us what you would like to discuss.';
    if (!fields.has('privacy')) issues.privacy = 'Please acknowledge the privacy policy.';
    setErrors(issues);
    const first = Object.keys(issues)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }

    const details = [
      'Name: ' + value('name'),
      'Email: ' + email,
      value('organization') && 'Organization: ' + value('organization'),
      value('timeline') && 'Timeline: ' + value('timeline'),
      value('budget') && 'Budget: ' + value('budget'),
    ].filter(Boolean);
    setCopyState('idle');
    setDraft({
      subject: 'Inquiry — ' + value('category'),
      body: [...details, '', value('message')].join('\r\n'),
    });
    requestAnimationFrame(() => {
      preview.current?.focus({ preventScroll: true });
      preview.current?.scrollIntoView({ block: 'start' });
    });
  }

  async function copyDraft() {
    if (!draft) return;
    setCopyState('copying');
    try {
      await navigator.clipboard.writeText(draft.subject + '\n\n' + draft.body);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  }

  function field(id: keyof Errors) {
    return {
      id, name: id, required: true,
      'aria-invalid': !!errors[id],
      'aria-describedby': errors[id] ? id + '-error' : undefined,
    };
  }

  function editInquiry(reset = false) {
    if (reset) form.current?.reset();
    setDraft(null);
    requestAnimationFrame(() => document.getElementById('name')?.focus());
  }

  const error = (key: keyof Errors) => errors[key] &&
    <span role="alert" className="block mt-2 text-sm text-red-700 dark:text-red-300" id={key + '-error'}>{errors[key]}</span>;

  return (
    <div className="relative pt-18">
      <div aria-hidden="true" className="absolute top-0 inset-x-0 h-96 cosmic-grid opacity-55 mask-b-from-10% pointer-events-none" />
      <div className="wrap relative section-space grid lg:grid-cols-[.8fr_1fr] gap-9 lg:gap-16 xl:gap-24 items-start">
        <Reveal className="lg:sticky lg:top-32">
          <h1 className="type-h1 text-balance">Talk to ALZA</h1>
          <p className="copy text-lg max-w-md mt-5 mb-6">Tell us about the work your team does and where you need help. You can ask about a new project or an existing system.</p>
          <a href={`mailto:${recipient}`} className="flex w-fit items-center gap-3 py-3 font-semibold text-[15px] sm:text-lg hover:underline underline-offset-4">
            <Mail size={20} className="shrink-0" />{recipient}
          </a>
          <p className="copy flex items-center gap-3 py-2"><MapPin size={20} />{COMPANY_INFO.location}</p>
        </Reveal>
        <Reveal delay={.06} className="min-w-0">
          <form className="inquiry" ref={form} hidden={!!draft} noValidate onSubmit={prepare}
            onChange={event => {
              const name = event.target.getAttribute('name') as keyof Errors;
              if (errors[name]) setErrors(old => ({ ...old, [name]: undefined }));
            }}>
            <h2 className="type-h3">Project inquiry</h2>
            <p className="copy text-sm mt-2 mb-6">Review your draft here, then send it from your email app.</p>
            <div className="grid gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name">Name</label>
                  <input {...field('name')} autoComplete="name" maxLength={120} />
                  {error('name')}
                </div>
                <div>
                  <label htmlFor="email">Email address</label>
                  <input {...field('email')} type="email" autoComplete="email" maxLength={254} />
                  {error('email')}
                </div>
              </div>
              <div>
                <label htmlFor="organization">Organization <span className="font-normal text-(--text-secondary)">(optional)</span></label>
                <input id="organization" name="organization" autoComplete="organization" maxLength={150} />
              </div>
              <div>
                <label htmlFor="category">Inquiry category</label>
                <select {...field('category')} defaultValue={initialInterest}>
                  <option value="">Select a category</option>
                  {SERVICES_DATA.map(service => <option key={service.title}>{service.title}</option>)}
                  <option>General inquiry</option>
                </select>
                {error('category')}
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea {...field('message')} rows={4} placeholder="What would you like to build or improve?" />
                {error('message')}
              </div>
              <details className="group border-y border-(--border)">
                <summary className="flex items-center gap-2 py-4 text-sm font-medium">
                  <Plus size={18} className="group-open:rotate-45 transition-transform" />Timeline and budget (optional)
                </summary>
                <div className="grid sm:grid-cols-2 gap-5 pb-5">
                  <div>
                    <label htmlFor="timeline">Target timeline</label>
                    <select id="timeline" name="timeline"><option value="">Select timeline</option>{timelines.map(t => <option key={t}>{t}</option>)}</select>
                  </div>
                  <div>
                    <label htmlFor="budget">Estimated budget</label>
                    <select id="budget" name="budget"><option value="">Select budget</option>{budgets.map(b => <option key={b}>{b}</option>)}</select>
                  </div>
                </div>
              </details>
              <div>
                <div className="flex flex-wrap gap-x-1 items-center text-sm">
                  <label className="flex items-center gap-3 min-h-11 cursor-pointer" htmlFor="privacy">
                    <input type="checkbox" aria-label="I’ve read the privacy policy" {...field('privacy')} className="size-5 accent-(--accent)" />I’ve read the
                  </label>
                  <button type="button" className="underline underline-offset-4 min-h-11" onClick={onOpenPrivacy}>privacy policy</button>
                </div>
                {error('privacy')}
              </div>
              <button type="submit" className="btn-primary-depth action sm:justify-self-start">Review email draft <ArrowRight size={18} /></button>
            </div>
          </form>
          {draft && (
            <section className="[overflow-wrap:anywhere]">
              <h2 ref={preview} tabIndex={-1} className="type-h3 flex items-center gap-3 scroll-mt-28"><Check size={22} />Your draft is ready</h2>
              <p className="copy mt-3">Nothing has been sent yet. Open your email app to review and send, or copy the draft into your preferred mail service.</p>
              <div className="border-y border-(--border) my-6 py-5 text-[15px]">
                <p className="copy mb-2">To {recipient}</p>
                <h3 className="font-semibold">{draft.subject}</h3>
                <p className="mt-5 whitespace-pre-wrap select-text">{draft.body}</p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <a className="action btn-primary-depth" href={`mailto:${recipient}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Open email app <ArrowUpRight size={17} /></a>
                <button disabled={copyState === 'copying'} onClick={copyDraft} className="text-link">
                  {copyState === 'copying' ? <LoaderCircle className="animate-spin" size={16} /> : <Copy size={16} />}
                  <span aria-live="polite">{copyState === 'copied' ? 'Draft copied' : copyState === 'copying' ? 'Copying…' : 'Copy draft'}</span>
                </button>
              </div>
              {copyState === 'failed' && <p className="copy text-sm mt-3" role="alert">Clipboard access is unavailable. Select and copy the text above.</p>}
              <div className="flex gap-6 mt-5">
                <button className="text-link" onClick={() => editInquiry()}>Edit inquiry</button>
                <button className="text-link" onClick={() => editInquiry(true)}>New inquiry</button>
              </div>
            </section>
          )}
        </Reveal>
      </div>
    </div>
  );
}
