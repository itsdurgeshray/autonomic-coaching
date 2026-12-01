import Image from 'next/image';
import { VideoRotator } from '@/components/patterns/enhance/VideoRotator';
import { StartForm } from '@/components/sections/request/StartForm';
import { Icon, type IconProps } from '@/components/ui/Icon';
import { SiteButton } from '@/components/ui/SiteButton';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';
import { requestLanding as C } from '@/content/requestLanding';

const VIDEO_IMAGES = [
  'photo-1612374375733-a68c227b72df',
  'photo-1606510236980-c7cc4e05012a',
  'photo-1500648767791-00dcc994a43e',
  'photo-1571019613454-1cb2f99b2d8b',
  'photo-1494790108377-be9c29b29330',
  'photo-1544005313-94ddf0286df2',
];
const STEP_ICONS: IconProps['name'][] = [
  'i-list-checks',
  'i-paper-plane-tilt',
  'i-compass',
  'i-calendar-check',
  'i-path',
];
const initials = (n: string) =>
  n
    .split(' ')
    .slice(-2)
    .map((w) => w[0])
    .join('');

/**
 * "Request Coaching with Justin Maguire", built from the site's own sections:
 * contact hero, the home "Is this for you?" card for the form, contact steps,
 * Meet Justin, the coaching-commitment panel, home results, and the write-directly block.
 */
export function RequestLanding() {
  return (
    <>
      <div data-page="contact" className="page-root">
        <section className="phero c-hero" aria-labelledby="rl-title">
          <div className="phero-in">
            <div className="phero-copy">
              <h1 id="rl-title">{C.hero.title}</h1>
              <p className="sub">{C.hero.body}</p>
              <div className="ctas">
                <SiteButton href="#start" variant="primary">
                  Start the two-minute assessment <Icon name="arrow" />
                </SiteButton>
              </div>
            </div>
            <div className="c-art">
              <div className="media">
                <Image
                  src="/images/justin-maguire-white-coat.png"
                  alt="Justin Maguire"
                  width={588}
                  height={700}
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <div data-page="home" className="page-root">
        <section className="sec" id="start" aria-labelledby="rl-form">
          <div className="wrap">
            <div className="center fit-head">
              <SiteEyebrow>{C.form.eyebrow}</SiteEyebrow>
              <h2 id="rl-form">{C.form.title}</h2>
            </div>
            <StartForm id="rf1" />
          </div>
        </section>
      </div>

      <div data-page="contact" className="page-root">
        <section className="sec pt0" aria-labelledby="rl-process">
          <div className="wrap">
            <div className="head">
              <h2 id="rl-process">{C.process.title}</h2>
            </div>
            <ol className="nsteps rq-five">
              {C.process.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="ic soft">
                    <Icon name={STEP_ICONS[i]} className="pi" />
                  </span>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      <div data-page="home" className="page-root">
        <section className="sec" aria-labelledby="rl-justin">
          <div className="wrap justin">
            <article className="pcard">
              <div className="ph">
                <Image
                  src="/images/justin-maguire-arms-crossed.png"
                  alt="Justin Maguire"
                  width={588}
                  height={700}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <div className="cap">
                <button
                  className="play"
                  aria-label="Play Justin on what coaching means to him"
                  type="button"
                >
                  <Icon name="play" />
                </button>
              </div>
            </article>
            <div className="justin-copy">
              <SiteEyebrow>{C.quote.title}</SiteEyebrow>
              <h2 id="rl-justin">“{C.quote.text}”</h2>
              <p className="lede">
                {C.quote.name} · {C.quote.role}
              </p>
              <p className="body">{C.quote.credentials}</p>
            </div>
          </div>
        </section>
      </div>

      <div data-page="contact" className="page-root">
        <section className="sec pt0" aria-labelledby="rl-outcomes">
          <div className="wrap">
            <div className="commit">
              <div className="commit-copy">
                <h2 id="rl-outcomes">{C.outcomes.title}</h2>
                <p className="lede">{C.outcomes.intro}</p>
                {C.outcomes.notes.map((n) => (
                  <p key={n} className="body">
                    {n}
                  </p>
                ))}
              </div>
              <div className="commit-card">
                <p className="k">Five things coaching works on</p>
                <ul className="ticks">
                  {C.outcomes.items.map((o) => (
                    <li key={o.n}>
                      <span className="tk">
                        <Icon name="check" />
                      </span>
                      <span>
                        <span className="rq-t">{o.title}</span>
                        <span className="rq-d">{o.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div data-page="home" className="page-root">
        <section className="sec" aria-labelledby="rl-proof">
          <div className="wrap">
            <div className="results-head">
              <div>
                <SiteEyebrow>Results</SiteEyebrow>
                <h2 id="rl-proof">{C.testimonials.title}</h2>
              </div>
              <p className="lede">{C.testimonials.intro}</p>
            </div>
            <div className="results-body">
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
              <p className="rq-consent">{C.testimonials.consent}</p>
              <div className="quotes rq-quotes">
                {C.testimonials.written.map((t) => (
                  <figure key={t.name} className="q">
                    <div>
                      <Icon name="if-quotes" className="pi qm" />
                      <blockquote>“{t.quote}”</blockquote>
                    </div>
                    <figcaption>
                      <span className="mono">{initials(t.name)}</span>
                      {t.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec tint" id="start-2" aria-labelledby="rl-ready">
          <div className="wrap">
            <div className="center fit-head">
              <SiteEyebrow>{C.closing.body[2]}</SiteEyebrow>
              <h2 id="rl-ready">{C.closing.title}</h2>
              <p className="lede rq-lede">
                {C.closing.body[0]} {C.closing.body[1]}
              </p>
            </div>
            <StartForm id="rf2" />
          </div>
        </section>
      </div>

      <div data-page="contact" className="page-root">
        <section className="sec" aria-labelledby="rl-contact">
          <div className="wrap">
            <div className="direct">
              <span className="ic soft">
                <Icon name="i-envelope-simple" className="pi" />
              </span>
              <div>
                <h2 id="rl-contact">{C.contact.title}</h2>
                <p className="body">
                  {C.contact.body} <a href={C.contact.faq.href}>{C.contact.faq.label}</a>
                  {C.contact.or} <a href={`mailto:${C.contact.email}`}>{C.contact.email}</a>.
                </p>
                <p className="body">{C.contact.whatsapp}</p>
                <p className="body rq-socials">
                  {C.contact.socials.map((s) => (
                    <a key={s.label} href={s.href}>
                      {s.label}
                    </a>
                  ))}
                </p>
                <p className="lede rq-sign">{C.contact.signoff}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
