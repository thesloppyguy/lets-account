import logo from "@assets/images/Logo.png";

export function Footer() {
  return (
    <footer
      id="contact"
      className="px-6 md:px-16 py-12 border-t border-hairline"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <img src={logo.src} alt="grape" className="h-6 w-6" />
          <span className="text-lg font-semibold tracking-tight">Grape</span>
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#" className="hover:text-foreground">Pricing</a>
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
        </div>
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Grape. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
