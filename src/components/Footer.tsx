export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap flex flex-wrap justify-between gap-4">
        <span>© {new Date().getFullYear()} Lorvix Solutions</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3">
          <a href="/#services">Services</a>
          <a href="/#about">About</a>
          <a href="/contact">Contact</a>
          <a href="/privacy-policy">Privacy policy</a>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  )
}
