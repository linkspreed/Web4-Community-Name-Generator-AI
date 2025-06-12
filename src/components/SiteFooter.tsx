import { Github } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="py-6 md:px-8 md:py-0 border-t border-border/40 mt-12">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <p className="text-balance text-center text-sm leading-loose text-muted-foreground md:text-left">
          Built with <span className="text-primary font-medium">Next.js</span>, <span className="text-accent font-medium">Genkit</span>, and <span className="text-purple-400 font-medium">love</span>.
        </p>
        <a
          href="https://github.com/your-username/web4-community-name-forge" // Replace with actual GitHub link
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg bg-muted px-3 py-1 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          <Github className="h-4 w-4 mr-2" />
          View on GitHub
        </a>
      </div>
    </footer>
  );
}
