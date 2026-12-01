import Image from 'next/image';
import Link from 'next/link';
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

/** "Request Coaching with Justin Maguire": hero with the first question, process, Justin, outcomes, proof, form, contact */
export function RequestLanding() {
  return (
    <>
      {/* 1 and 2. Hero with the centred form */}
      <section
        aria-labelledby="rl-title"
        className="relative overflow-hidden bg-[radial-gradient(80%_60%_at_50%_0%,var(--g-100)_0%,var(--mist)_40%,var(--page)_80%)] pt-[136px] pb-20 md:pt-[168px] md:pb-28"
      >
        <div className="hero-dots opacity-20" aria-hidden="true" />
        <div className="wrap flex flex-col items-center text-center">
          <h1
            id="rl-title"
            className="max-w-[18ch] md:!text-[56px] md:!leading-[64px] lg:!text-[64px] lg:!leading-[72px]"
          >
            {C.hero.title}
          </h1>
          <p className="text-16 text-ink-2 mt-5 max-w-[56ch] md:text-[20px] md:leading-[28px]">
            {C.hero.body}
          </p>
          <StartForm className="mt-12" />
        </div>
      </section>

      {/* 3. Process */}
      <section aria-labelledby="rl-process" className="sec">
        <div className="wrap">
          <h2 id="rl-process" className="text-center">
            {C.process.title}
          </h2>
          <ol className="mx-auto mt-12 grid max-w-[1120px] gap-4 md:grid-cols-5 md:gap-5">
            {C.process.steps.map((s, i) => (
              <li
                key={s.title}
                className="border-line-2 relative flex flex-col rounded-[16px] border bg-white p-6"
              >
                <span className="text-12 bg-g-50 text-g-700 grid size-9 place-items-center rounded-full font-medium tabular-nums">
                  {i + 1}
                </span>
                <h3 className="mt-5 !text-[18px] !leading-[26px]">{s.title}</h3>
                <p className="text-14 text-ink-2 mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Justin */}
      <section
        aria-labelledby="rl-justin"
        className="sec bg-g-900 relative overflow-hidden text-white"
      >
        <div className="hero-dots" aria-hidden="true" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="bg-g-950 relative aspect-video overflow-hidden rounded-[24px]">
            <Image
              src="/images/justin-maguire-white-coat.png"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top opacity-80"
            />
            <span className="absolute inset-0 grid place-items-center">
              <span className="text-g-900 grid size-16 place-items-center rounded-full bg-white/90 shadow-lg">
                <Icon name="i-video-camera" className="fill-g-900 size-6" />
              </span>
            </span>
            <span className="text-12 absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1 text-white backdrop-blur">
              {C.quote.video}
            </span>
          </div>
          <div>
            <p className="text-12 text-g-200 font-medium tracking-[1.2px] uppercase">
              {C.quote.title}
            </p>
            <blockquote
              id="rl-justin"
              className="mt-5 text-[24px] leading-[32px] tracking-[-0.01em] text-white md:text-[32px] md:leading-[40px]"
            >
              “{C.quote.text}”
            </blockquote>
            <p className="text-16 mt-8 font-medium text-white">{C.quote.name}</p>
            <p className="text-14 text-white/70">{C.quote.role}</p>
            <p className="text-12 mt-4 max-w-[52ch] text-white/60">{C.quote.credentials}</p>
          </div>
        </div>
      </section>

      {/* 5. Outcomes */}
      <section aria-labelledby="rl-outcomes" className="sec">
        <div className="wrap">
          <div className="mx-auto max-w-[760px] text-center">
            <h2 id="rl-outcomes">{C.outcomes.title}</h2>
            <p className="text-16 text-ink-2 mt-4 md:text-[20px] md:leading-[28px]">
              {C.outcomes.intro}
            </p>
          </div>
          <ul
            role="list"
            className="mx-auto mt-12 grid max-w-[1120px] gap-4 sm:grid-cols-2 lg:grid-cols-6"
          >
            {C.outcomes.items.map((o, i) => (
              <li
                key={o.n}
                className={`border-line-2 flex flex-col rounded-[20px] border bg-white p-6 lg:col-span-2 ${i === 3 ? 'lg:col-start-2' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="bg-g-50 grid size-11 place-items-center rounded-[12px]">
                    <Icon name={o.icon as IconProps['name']} className="fill-g-700 size-5" />
                  </span>
                  <span className="text-12 text-ink-3 tabular-nums">{o.n}</span>
                </div>
                <h3 className="mt-6 !text-[20px] !leading-[28px]">{o.title}</h3>
                <p className="text-14 text-ink-2 mt-1">{o.body}</p>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 grid max-w-[1120px] gap-4 md:grid-cols-3">
            {C.outcomes.notes.map((n, i) => (
              <p
                key={n}
                className={`text-14 rounded-[16px] p-5 ${i === 2 ? 'bg-n-50 text-ink-2' : 'bg-g-50 text-ink'}`}
              >
                {n}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section aria-labelledby="rl-proof" className="sec bg-mist">
        <div className="wrap">
          <div className="text-center">
            <h2 id="rl-proof">{C.testimonials.title}</h2>
            <p className="text-16 text-ink-2 mt-3 md:text-[20px] md:leading-[28px]">
              {C.testimonials.intro}
            </p>
          </div>
          <ul
            role="list"
            className="mx-auto mt-12 grid max-w-[1120px] grid-cols-2 gap-4 md:grid-cols-3"
          >
            {C.testimonials.videos.map((name, i) => (
              <li
                key={name}
                className="group bg-g-900 relative aspect-[4/5] overflow-hidden rounded-[20px] md:aspect-[4/3]"
              >
                <Image
                  src={`https://images.unsplash.com/${VIDEO_IMAGES[i]}?w=800&h=800&q=75&auto=format&fit=crop&crop=faces`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(1,19,15,.8))]" />
                <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-white/90">
                  <Icon name="i-video-camera" className="fill-g-900 size-5" />
                </span>
                <span className="text-16 absolute right-4 bottom-4 left-4 font-medium text-white">
                  {name}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-12 text-ink-3 mt-4 text-center">{C.testimonials.consent}</p>
          <ul
            role="list"
            className="mx-auto mt-12 max-w-[1120px] columns-1 gap-4 md:columns-2 lg:columns-3"
          >
            {C.testimonials.written.map((t) => (
              <li
                key={t.name}
                className="border-line-2 mb-4 break-inside-avoid rounded-[20px] border bg-white p-6"
              >
                <Icon name="if-quotes" className="fill-g-300 size-6" />
                <p className="text-16 text-ink mt-3">“{t.quote}”</p>
                <p className="text-14 text-ink mt-4 font-medium">{t.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Form */}
      <section aria-labelledby="rl-ready" className="sec">
        <div className="wrap flex flex-col items-center text-center">
          <h2 id="rl-ready">{C.closing.title}</h2>
          <div className="mt-4 max-w-[56ch]">
            {C.closing.body.map((b, i) => (
              <p
                key={b}
                className={`text-16 md:text-[20px] md:leading-[28px] ${i ? 'text-ink-2 mt-2' : 'text-ink'}`}
              >
                {b}
              </p>
            ))}
          </div>
          <StartForm className="mt-10" />
        </div>
      </section>

      {/* 8. Contact */}
      <section aria-labelledby="rl-contact" className="sec !pt-0">
        <div className="wrap">
          <div className="bg-mist mx-auto flex max-w-[1120px] flex-col gap-6 rounded-[24px] p-6 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-[60ch]">
              <h2 id="rl-contact" className="!text-[28px] !leading-[36px]">
                {C.contact.title}
              </h2>
              <p className="text-16 text-ink-2 mt-3">
                {C.contact.body}{' '}
                <Link href={C.contact.faq.href} className="text-ink underline underline-offset-4">
                  {C.contact.faq.label}
                </Link>
                {C.contact.or}{' '}
                <a
                  href={`mailto:${C.contact.email}`}
                  className="text-ink underline underline-offset-4"
                >
                  {C.contact.email}
                </a>
              </p>
              <p className="text-14 text-ink-2 mt-2">{C.contact.whatsapp}</p>
              <p className="text-14 text-g-700 mt-4 font-medium">{C.contact.signoff}</p>
            </div>
            <ul role="list" className="flex gap-2">
              {C.contact.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="border-line hover:border-g-600 grid size-11 place-items-center rounded-full border bg-white"
                  >
                    <Icon name={s.icon as IconProps['name']} className="fill-ink size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
