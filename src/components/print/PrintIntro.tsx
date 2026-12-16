import { profile } from "@/content/profile";

export function PrintIntro() {
  const links = [
    { term: "이메일", text: profile.email, href: `mailto:${profile.email}` },
    { term: "GitHub", text: profile.github, href: profile.github },
    { term: "사이트", text: profile.siteUrl, href: profile.siteUrl },
  ];
  return (
    <header>
      <h1 className="text-[2.5rem] leading-tight font-[780] tracking-[-0.045em] text-ink">{profile.name}</h1>
      <p className="mt-1 text-[1.125rem] font-semibold text-accent">
        {profile.role}, 경력 {profile.years}년
      </p>
      <dl className="mt-5 grid gap-1 text-[0.9375rem] print:mt-3 print:gap-0">
        {links.map((l) => (
          <div key={l.term} className="flex gap-3">
            <dt className="w-[3.5rem] shrink-0 font-semibold text-ink-subtle">{l.term}</dt>
            <dd>
              <a href={l.href} className="text-ink hover:text-accent print:after:content-none">
                {l.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 border-t border-ink pt-6 text-[1rem] text-ink-muted print:mt-4 print:pt-4">{profile.summary}</p>
    </header>
  );
}
