import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-text-muted font-mono-ui">
        <p>
          Built by <span className="text-text">{profile.initials}</span>
        </p>
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
