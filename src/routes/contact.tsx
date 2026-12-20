import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ContactConfirmation } from '../components/contact/ContactConfirmation';
import { ContactDetailsColumn } from '../components/contact/ContactDetailsColumn';
import { ContactForm, type ContactSubmitSuccess } from '../components/contact/ContactForm';
import { ContactStatusRail } from '../components/contact/ContactStatusRail';
import styles from '../components/contact/ContactWorkspace.module.css';
import { MascotClipStage } from '../components/motion/MascotClipStage';
import { MASCOT_CLIPS } from '../config/mascotClips';
import { ROUTES } from '../config/site';
import { buildPageHead } from '../lib/seo';

export const Route = createFileRoute('/contact')({
  head: () => {
    const head = buildPageHead({
      title: 'Contact',
      description: 'Direct contact channels and inquiry form for Jasmine Anderson (Jazicorn).',
      pathname: ROUTES.contact,
    });

    return {
      meta: [...head.meta],
      links: [...head.links],
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const [result, setResult] = useState<ContactSubmitSuccess | null>(null);

  if (result) {
    return (
      <ContactConfirmation
        deliveryMode={result.deliveryMode}
        onReset={() => setResult(null)}
        submission={result.submission}
      />
    );
  }

  return (
    <section aria-labelledby="contact-heading" className={styles.workspace}>
      <ContactStatusRail />

      <div aria-hidden="true" className={styles.swatchStrip}>
        <span className={styles.swatchSakura} />
        <span className={styles.swatchButter} />
        <span className={styles.swatchSky} />
        <span className={styles.swatchLilac} />
      </div>

      <div aria-hidden="true" className={styles.splitMask}>
        <span className={styles.rightPane} />
        <span className={styles.horizonRule} />
        <span className={styles.intersectionCross} />
        <span className={styles.desktopSwatch}>
          <span className={styles.swatchSakura} />
          <span className={styles.swatchButter} />
          <span className={styles.swatchSky} />
          <span className={styles.swatchLilac} />
        </span>
      </div>

      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>

        <div className={styles.grid}>
          <ContactDetailsColumn />
          <ContactForm onSubmitSuccess={setResult} />
        </div>
      </div>

      <MascotClipStage
        blendMode="multiply"
        className={styles.peekingMascot}
        dataMotion="parallax-peeking"
        height={180}
        isDecorative
        media={MASCOT_CLIPS.peekingFooter}
        width={180}
      />
    </section>
  );
}
