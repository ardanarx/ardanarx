import Link from 'next/link';
import Image from 'next/image';
import { getPublishedProjects } from '@/lib/data';
import { normalizeTechStack } from '@/lib/projects';
import { SUPPORT } from '@/lib/site';

export const revalidate = 60;
export const metadata = {
  title: 'Support',
  description: 'Support independent work by Ardanarx.',
};

const isHttps = (url) => /^https:\/\/\S+$/i.test(String(url || ''));

export default async function SupportPage() {
  const { data: projects, error } = await getPublishedProjects();
  const paypalReady = isHttps(SUPPORT.paypalUrl);
  const qrisInfoReady = isHttps(SUPPORT.qrisInfoUrl);

  return (
    <main className="support-page">
      <div className="support-container">
        <section aria-labelledby="support-title">
          <span className="support-eyebrow">Support independent work</span>
          <h1 className="support-title" id="support-title">
            Help good ideas grow.
          </h1>
          <p className="support-intro">
            I build independent projects, digital tools, and experiments with the hope of making
            everyday life a little better. If something here is useful to you, your support helps me
            keep learning, building, and sharing.
          </p>
        </section>

        <section className="support-section" aria-labelledby="projects-title">
          <div className="support-section-head">
            <h2 id="projects-title">Projects you can support</h2>
            <p>
              Choose a project that resonates with you. The list follows projects published on the
              Ardanarx website.
            </p>
          </div>

          <div id="support-projects" aria-live="polite">
            {error ? (
              <p className="support-state">
                Projects could not be loaded right now. You can still browse the{' '}
                <Link className="support-text-link" href="/project">
                  Projects page
                </Link>
                .
              </p>
            ) : projects.length === 0 ? (
              <p className="support-state">
                No published projects yet. Check the{' '}
                <Link className="support-text-link" href="/project">
                  Projects page
                </Link>{' '}
                for updates.
              </p>
            ) : (
              projects.map((project, index) => {
                const tags = normalizeTechStack(project.tech_stack);
                return (
                  <article className="support-project" key={project.id}>
                    <div className="support-project-top">
                      <h3>{project.title || 'Untitled project'}</h3>
                      <span className="support-number">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <p>{project.description || 'An independent project by Ardanarx.'}</p>
                    {tags.length > 0 && <p>{tags.join(' · ')}</p>}
                    <Link
                      href={project.slug ? `/project/${encodeURIComponent(project.slug)}` : '/project'}
                    >
                      Explore project ↗
                    </Link>
                  </article>
                );
              })
            )}
          </div>
        </section>

        <section className="support-section" aria-labelledby="donate-title">
          <div className="support-section-head">
            <h2 id="donate-title">Choose how to support</h2>
            <p>Local options for Indonesia and international options for supporters around the world.</p>
          </div>

          <div className="support-payments">
            <article className="support-method">
              <span className="support-method-label">Lokal · Indonesia</span>
              <h3>QRIS</h3>
              {SUPPORT.qrisImage ? (
                <>
                  <p>{SUPPORT.qrisLabel || 'Scan this QRIS code using your preferred Indonesian payment app.'}</p>
                  <div>
                    <Image
                      src={SUPPORT.qrisImage}
                      alt="QRIS donation code"
                      width={684}
                      height={684}
                      style={{
                        width: '100%',
                        maxWidth: 240,
                        height: 'auto',
                        margin: '16px auto 0',
                        border: '1px solid var(--border)',
                        borderRadius: 12,
                      }}
                    />
                  </div>
                  {qrisInfoReady && (
                    <a
                      className="support-action"
                      href={SUPPORT.qrisInfoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      QRIS payment information
                    </a>
                  )}
                </>
              ) : (
                <>
                  <p>
                    Support from Indonesia using QRIS. The QR code will appear here once configured.
                  </p>
                  <span className="support-action" aria-disabled="true">
                    QRIS not set up yet
                  </span>
                </>
              )}
            </article>

            <article className="support-method">
              <span className="support-method-label">Internasional · Worldwide</span>
              <h3>PayPal</h3>
              <p>
                Scan QR untuk membuka halaman PayPal.Me Ardanarx, atau lanjutkan menggunakan tombol
                di bawah.
              </p>
              <div className="paypal-qr-display">
                <Image
                  src={SUPPORT.paypalQrImage}
                  alt="Scan untuk membuka PayPal.Me Ardanarx"
                  width={240}
                  height={240}
                />
              </div>
              {paypalReady ? (
                <a
                  className="support-action"
                  href={SUPPORT.paypalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Continue with PayPal
                </a>
              ) : (
                <span className="support-action" aria-disabled="true">
                  PayPal not set up yet
                </span>
              )}
            </article>
          </div>

          <p className="support-setup-note">
            Pilih QRIS untuk donasi dari Indonesia. Untuk dukungan internasional, scan kode PayPal
            atau tekan “Continue with PayPal”.
          </p>
        </section>

        <p className="support-thanks">
          Thank you for taking the time to explore my work. Whether you contribute, share a project,
          or simply use something I made, I appreciate it.
        </p>
      </div>
    </main>
  );
}
