export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-4 py-6 text-center text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>Built based on a detailed prompt by a creative user.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground hover:underline">
            Transparency
          </a>
          <a href="#" className="hover:text-foreground hover:underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
