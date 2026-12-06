import { profile } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="flex flex-wrap gap-5">
          <a className="link-underline hover:text-ink" href={`mailto:${profile.email}`}>Email</a>
          <a className="link-underline hover:text-ink" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="link-underline hover:text-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="link-underline hover:text-ink" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        </div>
      </div>
    </footer>
  );
}
