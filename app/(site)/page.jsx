import Image from 'next/image';
import Link from 'next/link';

const Icon = ({ children }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const QUICK_LINKS = [
  { href: '/project', label: 'Projects', icon: <path d="M3 6.5h7l2 2h9v10.8H3z" /> },
  { href: '/notes', label: 'Notes', icon: <path d="M6 3.5h8l4 4v13H6zM14 3.5v4h4M9 12h6M9 16h6" /> },
  {
    href: '/about',
    label: 'About',
    icon: (
      <>
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M4.5 20a7.5 7.5 0 0 1 15 0z" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <main className="personal-page">
      <div className="personal-shell">
        <section className="personal-hero">
          <div className="personal-copy">
            <h1>
              My Own
              <br />
              Personal Space
              <br />
              to Be Myself
            </h1>
            <p>Building, learning, exploring, and collecting experiences along the way.</p>
          </div>
          <div className="personal-portrait">
            <Image
              src="/assets/foto-ardanarx.png"
              alt="Portrait of Ardana"
              width={456}
              height={547}
              priority
              sizes="(max-width: 700px) 285px, 340px"
            />
          </div>
        </section>

        <Link href="/contact" className="personal-collab">
          <span className="personal-icon">
            <Icon>
              <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.8-3.2A7.5 7.5 0 1 1 20 11.5Z" />
            </Icon>
          </span>
          <span className="personal-collab-copy">
            <strong>Let’s Collaborate</strong>
            <small>Have an idea? Let’s talk.</small>
          </span>
          <span className="personal-arrow">
            <Icon>
              <path d="M5 12h13M12 5l7 7-7 7" />
            </Icon>
          </span>
        </Link>

        <nav className="personal-tiles" aria-label="Explore Ardanarx">
          {QUICK_LINKS.map((item) => (
            <Link key={item.href} href={item.href}>
              <Icon>{item.icon}</Icon>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
