import Image from 'next/image';
import { Icon } from '@/components/ui/Icon';
import { FormValidate } from '@/components/patterns/enhance/FormValidate';
import { SiteEyebrow } from '@/components/ui/SiteEyebrow';

export function ReadTheFirstChapterFreeSection() {
  return (
    <section
      className="sec pt0"
      id="chapter"
      aria-labelledby="responsive-living-readthefirstchapterfree-title"
    >
      {' '}
      <div className="wrap">
        {' '}
        <div className="panel chapter">
          {' '}
          <div className="chapter-art" aria-hidden="true">
            {' '}
            <div className="page">
              {' '}
              <SiteEyebrow>Chapter 1</SiteEyebrow>{' '}
              <p>Mitochondria: the unseen engine of immunity and energy</p> <i></i>
              <i style={{ width: '92%' }}></i>
              <i></i>
              <i style={{ width: '78%' }}></i>
              <i></i>
              <i style={{ width: '64%' }}></i>
              <i></i>
              <i style={{ width: '84%' }}></i>{' '}
            </div>{' '}
            <div className="cover">
              <Image
                src="/images/responsive-living-book-cover.jpg"
                alt=""
                width={1004}
                height={1500}
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>{' '}
          </div>{' '}
          <FormValidate>
            <div className="chapter-copy" id="chapterBox">
              {' '}
              <h2 id="responsive-living-readthefirstchapterfree-title">
                Get a first look inside Responsive Living
              </h2>{' '}
              <p className="lede">
                Start with the introduction and Chapter 1, “Mitochondria: The Unseen Engine of
                Immunity and Energy.” Enter your email to receive both chapters.
              </p>{' '}
              <form className="rform" data-form="chapter" noValidate>
                {' '}
                <label className="rf">
                  <span>
                    First name <small>(optional)</small>
                  </span>
                  <input
                    type="text"
                    name="first_name"
                    autoComplete="given-name"
                    placeholder="First name"
                  />
                </label>{' '}
                <label className="rf">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    data-req=""
                    data-msg="Please add a valid email address."
                  />
                </label>{' '}
                <div className="rform-foot full">
                  <span className="err" role="alert"></span>
                  <button className="btn btn-primary" type="submit">
                    Send Me the Chapter <Icon name="arrow" />
                  </button>
                </div>{' '}
                <p className="fine full">
                  You’ll also receive occasional notes from Justin. Unsubscribe any time.
                </p>{' '}
              </form>{' '}
              <div className="fdone" role="status">
                {' '}
                <span className="ok">
                  <Icon name="check" />
                </span>{' '}
                <strong>Thank you. The chapter is on its way.</strong>{' '}
                <p>You’ll also receive occasional notes from Justin. Unsubscribe any time.</p>{' '}
              </div>{' '}
            </div>
          </FormValidate>{' '}
        </div>{' '}
      </div>{' '}
    </section>
  );
}
