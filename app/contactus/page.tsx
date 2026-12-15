import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import eye from "../assets/visualcamp-contact-eye.webp";
import { SiteFooter, SiteHeader } from "../site-navigation";
import CopyContact from "./CopyContact";
import { hqEmail, hqNumbers, offices } from "./offices";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact us | VisualCamp",
  description: "Contact VisualCamp in Seoul, Silicon Valley, or Beijing about eye tracking, education products, and partnerships.",
};

export default function ContactPage() {
  return (
    <div id="top" className={`vc ${styles.page}`}>
      <SiteHeader page="contact" />
      <main id="main">
        <section className={styles.hero} aria-labelledby="contact-heading">
          <Image className={styles.eye} src={eye} alt="" loading="eager" fetchPriority="high" unoptimized />
          <div className={`vc-shell ${styles.intro}`}>
            <p className="vc-kicker">Eyes don’t lie</p>
            <h1 id="contact-heading">Contact <em>us</em></h1>
            <p className={styles.description}>Tell us how you’d like to use eye tracking in your product, research, or classroom.</p>
            <a className="vc-primary" href={`mailto:${hqEmail}`}>
              <Mail size={18} aria-hidden="true" />Email VisualCamp
            </a>
          </div>
        </section>

        <section id="offices" className={`vc-shell ${styles.offices}`} aria-label="Office locations">
          {offices.map(office => {
            const query = office.address.join(office.lang === "zh-Hans" ? "" : ", ");
            return (
              <article key={office.city} className={styles.office}>
                <p className={styles.region}>{office.region}</p>
                <h2>{office.city}</h2>
                <address>
                  <p lang={office.lang}>{office.address[0]}<br />{office.address[1]}</p>
                  <a className={styles.mapLink} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                    aria-label={`View on map — ${office.city}`}>
                    <MapPin size={16} aria-hidden="true" />View on map <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <div className={styles.method}>
                    {"email" in office ? (
                      <>
                        <a href={`mailto:${office.email}`}><Mail size={17} aria-hidden="true" />{office.email}</a>
                        <CopyContact label={`Copy ${office.city} email address`} value={office.email} />
                      </>
                    ) : (
                      <>
                        <span><MessageCircle size={17} aria-hidden="true" />WeChat ID {office.wechat}</span>
                        <CopyContact label="Copy WeChat ID" value={office.wechat} />
                      </>
                    )}
                  </div>
                </address>
              </article>
            );
          })}
        </section>
        <section className={styles.phones} aria-labelledby="hq-heading">
          <div className="vc-shell">
            <h2 id="hq-heading">Seoul HQ</h2>
            <dl>
              {hqNumbers.map(({ label, number }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{label === "Fax" ? number : <a href={`tel:${number.replace(/[- ]/g, "")}`}>{number}</a>}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
