import { person } from "@/content/site";
import type { Content } from "@/content/types";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";

const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export function Contact({ t }: { t: Content }) {
  return (
    <section id="contact" className={styles.band} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <div>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p className={styles.intro}>{t.contact.intro}</p>
          <dl className={styles.details}>
            <div>
              <dt>{t.contact.email}</dt>
              <dd>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </dd>
            </div>
            <div>
              <dt>{t.contact.phone}</dt>
              <dd>
                <a href={person.phoneHref}>{person.phone}</a>
              </dd>
            </div>
          </dl>
          <p className={styles.links}>
            <a href={person.whatsapp} target="_blank" rel="noopener">
              WhatsApp
            </a>
            <a href={person.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={person.github} target="_blank" rel="noopener">
              GitHub
            </a>
          </p>
        </div>
        {serviceId && templateId && publicKey && (
          <ContactForm
            labels={t.contact.form}
            email={person.email}
            serviceId={serviceId}
            templateId={templateId}
            publicKey={publicKey}
          />
        )}
      </div>
    </section>
  );
}
