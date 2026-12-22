import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ContactConfirmation } from '../components/contact/ContactConfirmation';
import { ContactDetailsColumn } from '../components/contact/ContactDetailsColumn';
import { ContactForm, type ContactSubmitSuccess } from '../components/contact/ContactForm';
import { ContactStatusRail } from '../components/contact/ContactStatusRail';
import styles from '../components/contact/ContactWorkspace.module.css';
import { MascotClipStage } from '../components/motion/MascotClipStage';
import { MASCOT_CLIPS } from '../config/mascotClips';
import { SITE_CONTACT } from '../config/site';
import { createStaticPageHead } from '../lib/seo';
import { useRouteMotion } from '../motion/useRouteMotion';

export const Route = createFileRoute('/contact')({
  head: createStaticPageHead(
    'contact',
    'Get in touch with Jasmine Anderson (Jazicorn) about an engineering role, a technical question, or a project you’re working on.',
  ),
  component: ContactPage,
});

function ContactPage() {
  const [result, setResult] = useState<ContactSubmitSuccess | null>(null);
  const workspace = useRef<HTMLElement>(null);
  const resetPending = useRef(false);
  useRouteMotion(result?.deliveryMode);

  useEffect(() => {
    if (result || !resetPending.current) return;
    resetPending.current = false;
    workspace.current?.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.focus();
  }, [result]);

  if (result) {
    return (
      <ContactConfirmation
        deliveryMode={result.deliveryMode}
        onReset={() => {
          resetPending.current = true;
          setResult(null);
        }}
        submission={result.submission}
      />
    );
  }

  return (
    <section aria-labelledby="contact-heading" className={styles.workspace} ref={workspace}>
      <ContactStatusRail />
      <ContactWorkspace>
        <ContactDetailsColumn />
        {SITE_CONTACT.formEnabled ? <ContactForm onSubmitSuccess={setResult} /> : null}
      </ContactWorkspace>
    </section>
  );
}

function ContactWorkspace({ children }: { readonly children: ReactNode }) {
  return (
    <div className={styles.workspaceBody}>
      <div aria-hidden="true" className={styles.swatchStrip}>
        <span className={styles.swatchSakura} />
        <span className={styles.swatchButter} />
        <span className={styles.swatchSky} />
        <span className={styles.swatchLilac} />
      </div>

      <div aria-hidden="true" className={styles.splitMask}>
        <div className={styles.splitBackdrop}>
          <span className={styles.rightPane} />
        </div>
      </div>

      <div className={styles.inner}>
        <div aria-hidden="true" className={styles.crosshairRow}>
          <span className={styles.crosshair} />
          <span className={styles.crosshair} />
        </div>
        <div className={styles.grid}>{children}</div>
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
    </div>
  );
}
