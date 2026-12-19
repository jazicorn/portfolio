import type { CapabilityGroup } from '../../content/profile';
import styles from './InfoCapabilities.module.css';

export interface InfoCapabilitiesProps {
  readonly groups: readonly CapabilityGroup[];
}

/**
 * Three-column Capabilities & Stack section matching Figma 04 — Capabilities & Stack
 * with the four-color decorative mascot swatch accent.
 */
export function InfoCapabilities({ groups }: InfoCapabilitiesProps) {
  if (groups.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="info-capabilities-heading" className={styles.section}>
      <div aria-hidden="true" className={styles.swatchBar}>
        <span className={styles.swatchSakura} />
        <span className={styles.swatchButter} />
        <span className={styles.swatchSky} />
        <span className={styles.swatchLilac} />
      </div>

      <header className={styles.header}>
        <h2 className={styles.heading} id="info-capabilities-heading">
          Capabilities &amp; Stack
        </h2>
        <p className={styles.subtitle}>TOOLS · LANGUAGES · INFRASTRUCTURE</p>
      </header>

      <div className={styles.grid} data-motion="stagger">
        {groups.map((group) => (
          <div className={styles.column} key={group.id}>
            <h3 className={styles.groupHeading}>{group.title.toUpperCase()}</h3>
            <ul className={styles.itemList}>
              {group.items.map((item) => (
                <li className={styles.item} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
