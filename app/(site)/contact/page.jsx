import { SITE } from '@/lib/site';

export const metadata = { title: 'Contact', description: 'Contact Ardanarx.' };

export default function ContactPage() {
  return (
    <main>
      <section className="section section-light contact-section">
        <div className="content contact-content">
          <p className="eyebrow">Contact</p>
          <h1>Let’s Talk</h1>
          <p>
            Whether you have an idea, want to talk about a project, or simply want to say hello,
            I’d love to hear from you.
          </p>
          <p>No newsletters, no promotions. Just a simple way to stay in touch.</p>
          <a href={`mailto:${SITE.email}`} className="contact-button">
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  );
}
