import Image from 'next/image';
import Link from 'next/link';
import { VideoRotator } from '@/components/patterns/enhance/VideoRotator';
import { StartForm } from '@/components/sections/request/StartForm';
import { Icon, type IconProps } from '@/components/ui/Icon';
import { requestLanding as C } from '@/content/requestLanding';

const VIDEO_IMAGES = [
  'photo-1612374375733-a68c227b72df',
  'photo-1606510236980-c7cc4e05012a',
  'photo-1500648767791-00dcc994a43e',
  'photo-1571019613454-1cb2f99b2d8b',
  'photo-1494790108377-be9c29b29330',
  'photo-1544005313-94ddf0286df2',
];
const SOFT =
  'rounded-[24px] bg-white shadow-[0_1px_2px_rgba(2,10,29,.04),0_24px_48px_-32px_rgba(2,10,29,.22)]';

/** "Request Coaching with Justin Maguire", in the site's own language: dark hero, calm sections, the dark final call */
export function RequestLanding() {
  return (
    <>
      {/* Hero, with the form floating over the fold */}
      <section
        aria-labelledby="rl-title"
        className="relative isolate overflow-hidden bg-[radial-gradient(70%_80%_at_50%_0%,rgba(22,157,105,.32),rgba(22,157,105,0)_70%),linear-gradient(180deg,#01130f_0%,#05302a_100%)] pt-[132px] pb-[240px] text-white md:pt-[168px] md:pb-[300px]"
      >
        <div className="hero-dots" aria-hidden="true" />
        <div className="wrap flex flex-col items-center text-center">
          <span className="eyebrow !text-g-200">Private, one-to-one coaching</span>
          <h1
            id="rl-title"
            className="mt-4 max-w-[16ch] !text-white md:!text-[56px] md:!leading-[64px] lg:!text-[64px] lg:!leading-[72px]"
          >
            {C.hero.title}
          </h1>
          <p className="text-16 mt-5 max-w-[52ch] text-white/75 md:text-[20px] md:leading-[28px]">
            {C.hero.body}
          </p>
        </div>
      </section>
      <div className="wrap relative z-10 !-mt-[200px] flex justify-center md:!-mt-[248px]">
        <StartForm />
      </div>

      {/* What happens next: a quiet numbered path */}
      <section aria-labelledby="rl-process" className="sec">
        <div className="wrap">
          <div className="mx-auto max-w-[640px] text-center">
            <span className="eyebrow">Five steps</span>
            <h2 id="rl-process" className="mt-3">
              {C.process.title}
            </h2>
          </div>
          <ol className="relative mx-auto mt-14 grid max-w-[1180px] gap-10 md:grid-cols-5 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-[linear-gradient(90deg,var(--g-200),var(--g-100))] md:block"
            />
            {C.process.steps.map((s, i) => (
              <li
                key={s.title}
                className="relative flex gap-4 md:flex-col md:items-center md:text-center"
              >
                <span className="text-14 bg-g-700 relative z-10 grid size-10 shrink-0 place-items-center rounded-full font-medium text-white tabular-nums shadow-[0_0_0_6px_var(--page)]">
                  {i + 1}
                </span>
                <span>
                  <span className="text-16 text-ink block font-medium md:mt-5">{s.title}</span>
                  <span className="text-14 text-ink-2 mt-1.5 block">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What coaching means to Justin */}
      <section aria-labelledby="rl-justin" className="sec tint">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-[radial-gradient(80%_70%_at_50%_30%,rgba(22,157,105,.45),rgba(1,19,15,0)_70%),#022721] md:aspect-[5/5]">
            <div className="hero-dots" aria-hidden="true" />
            <Image
              src="/images/justin-maguire-arms-crossed.png"
              alt="Justin Maguire"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-contain object-bottom"
            />
            <span className="glass absolute bottom-4 left-4 flex items-center gap-3 !py-2.5 !pr-4 !pl-2.5">
              <span className="text-g-900 grid size-9 place-items-center rounded-full bg-white">
                <Icon name="play" className="fill-g-900 size-4" />
              </span>
              <span className="text-14">{C.quote.video.replace('Video: ', '')}</span>
            </span>
          </div>
          <div>
            <span className="eyebrow">{C.quote.title}</span>
            <blockquote
              id="rl-justin"
              className="statement text-ink mt-5 !text-[28px] !leading-[36px] md:!text-[36px] md:!leading-[44px]"
            >
              “{C.quote.text}”
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <span className="bg-g-600 h-px w-10" aria-hidden="true" />
              <span>
                <span className="text-16 text-ink block font-medium">{C.quote.name}</span>
                <span className="text-14 text-g-700 block">{C.quote.role}</span>
              </span>
            </div>
            <ul role="list" className="mt-6 flex flex-wrap gap-2">
              {C.quote.credentials
                .split('. ')
                .map((c) => c.replace(/\.$/, ''))
                .map((c) => (
                  <li
                    key={c}
                    className="text-12 text-ink-2 rounded-full bg-white px-3 py-1.5 shadow-[0_1px_2px_rgba(2,10,29,.06)]"
                  >
                    {c}
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What coaching aims to support */}
      <section aria-labelledby="rl-outcomes" className="sec">
        <div className="wrap">
          <div className="mx-auto max-w-[720px] text-center">
            <span className="eyebrow">Outcomes</span>
            <h2 id="rl-outcomes" className="mt-3">
              {C.outcomes.title}
            </h2>
            <p className="text-16 text-ink-2 mt-4 md:text-[20px] md:leading-[28px]">
              {C.outcomes.intro}
            </p>
          </div>
          <ul
            role="list"
            className="mx-auto mt-14 grid max-w-[1120px] gap-5 sm:grid-cols-2 lg:grid-cols-6"
          >
            {C.outcomes.items.map((o, i) => (
              <li
                key={o.n}
                className={`${SOFT} group relative overflow-hidden p-7 lg:col-span-2 ${i === 3 ? 'lg:col-start-2' : ''}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-36 rounded-full bg-[radial-gradient(closest-side,var(--g-100),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="bg-g-50 relative grid size-12 place-items-center rounded-full">
                  <Icon name={o.icon as IconProps['name']} className="fill-g-700 size-6" />
                </span>
                <p className="text-12 text-ink-3 relative mt-8 tabular-nums">{o.n}</p>
                <h3 className="relative mt-1 !text-[20px] !leading-[28px]">{o.title}</h3>
                <p className="text-14 text-ink-2 relative mt-1.5">{o.body}</p>
              </li>
            ))}
          </ul>
          <ul role="list" className="mx-auto mt-12 flex max-w-[860px] flex-col gap-4">
            {C.outcomes.notes.map((n, i) => (
              <li
                key={n}
                className="text-14 text-ink-2 flex gap-3 md:text-[16px] md:leading-[24px]"
              >
                <Icon
                  name={i === 2 ? 'i-info' : 'check'}
                  className={`mt-1 size-4 shrink-0 ${i === 2 ? 'fill-ink-3' : 'fill-g-700'}`}
                />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="rl-proof" className="sec tint">
        <div className="wrap">
          <div className="mx-auto max-w-[640px] text-center">
            <span className="eyebrow">Client stories</span>
            <h2 id="rl-proof" className="mt-3">
              {C.testimonials.title}
            </h2>
            <p className="text-16 text-ink-2 mt-3 md:text-[20px] md:leading-[28px]">
              {C.testimonials.intro}
            </p>
          </div>
          <div className="mt-12">
            <VideoRotator>
              <div className="vid">
                {C.testimonials.videos.map((name, i) => (
                  <figure key={name} className={i === 0 ? 'slide on' : 'slide'}>
                    <Image
                      src={`https://images.unsplash.com/${VIDEO_IMAGES[i]}?w=1800&h=820&q=80&auto=format&fit=crop&crop=faces`}
                      alt={name}
                      width={1800}
                      height={820}
                      sizes="(min-width: 1440px) 1440px, 100vw"
                    />
                  </figure>
                ))}
                <div className="vid-bar">
                  <div className="vid-who">
                    <button
                      className="vid-play"
                      aria-label={`Play ${C.testimonials.videos[0]}’s video`}
                      type="button"
                    >
                      <Icon name="play" />
                    </button>
                    <span className="vid-name">{C.testimonials.videos[0]}</span>
                  </div>
                  <div className="vid-tabs" role="tablist" aria-label="Video testimonials">
                    {C.testimonials.videos.map((name, i) => (
                      <button
                        key={name}
                        className={i === 0 ? 'vt active' : 'vt'}
                        role="tab"
                        aria-selected={i === 0}
                        type="button"
                      >
                        {name}
                        <i></i>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </VideoRotator>
          </div>
          <p className="text-12 text-ink-3 mt-4 text-center">{C.testimonials.consent}</p>
          <ul
            role="list"
            className="mx-auto mt-14 max-w-[1180px] columns-1 gap-5 md:columns-2 lg:columns-3"
          >
            {C.testimonials.written.map((t) => (
              <li key={t.name} className={`${SOFT} mb-5 break-inside-avoid p-7`}>
                <Icon name="if-quotes" className="fill-g-200 size-7" />
                <p className="text-16 text-ink mt-4">{t.quote}</p>
                <p className="text-14 text-ink mt-5 flex items-center gap-3 font-medium">
                  <span className="text-12 bg-g-50 text-g-700 grid size-9 place-items-center rounded-full">
                    {t.name
                      .split(' ')
                      .slice(-2)
                      .map((w) => w[0])
                      .join('')}
                  </span>
                  {t.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ready to request coaching */}
      <section aria-labelledby="rl-ready" className="final dark !overflow-visible !pb-0">
        <div className="hero-dots" aria-hidden="true" />
        <div className="wrap flex flex-col items-center">
          <h2 id="rl-ready" className="!text-white">
            {C.closing.title}
          </h2>
          <div className="mt-4 max-w-[56ch]">
            {C.closing.body.map((b, i) => (
              <p
                key={b}
                className={`text-16 md:text-[20px] md:leading-[28px] ${i ? 'mt-2 text-white/70' : 'text-white'}`}
              >
                {b}
              </p>
            ))}
          </div>
          <StartForm className="mt-12 mb-[-80px] md:mb-[-120px]" />
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="rl-contact" className="sec !pt-[136px] md:!pt-[184px]">
        <div className="wrap flex flex-col items-center text-center">
          <span className="eyebrow">{C.contact.title}</span>
          <h2 id="rl-contact" className="mt-3 max-w-[22ch] !text-[28px] !leading-[36px]">
            {C.contact.body}{' '}
            <Link
              href={C.contact.faq.href}
              className="text-g-700 decoration-g-200 underline underline-offset-[6px]"
            >
              {C.contact.faq.label}
            </Link>
            {C.contact.or}{' '}
            <a
              href={`mailto:${C.contact.email}`}
              className="text-g-700 decoration-g-200 underline underline-offset-[6px]"
            >
              {C.contact.email}
            </a>
          </h2>
          <p className="text-14 text-ink-2 mt-4">{C.contact.whatsapp}</p>
          <ul role="list" className="mt-6 flex gap-3">
            {C.contact.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  className="bg-g-50 hover:bg-g-100 grid size-12 place-items-center rounded-full transition-colors"
                >
                  <Icon name={s.icon as IconProps['name']} className="fill-g-700 size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="statement text-ink mt-12 max-w-[24ch] !text-[24px] !leading-[32px] md:!text-[32px] md:!leading-[40px]">
            {C.contact.signoff}
          </p>
        </div>
      </section>
    </>
  );
}
