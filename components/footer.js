"use client"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">LUXE</h3>
            <p className="text-primary-foreground/70 text-sm">Modern furniture for contemporary living spaces.</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  All Products
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Sale
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary-foreground transition">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li>
                <a href="mailto:hello@luxe.com" className="hover:text-primary-foreground transition">
                  hello@luxe.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-primary-foreground transition">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>&copy; 2025 LUXE. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary-foreground transition">
                Privacy
              </a>
              <a href="#" className="hover:text-primary-foreground transition">
                Terms
              </a>
              <a href="#" className="hover:text-primary-foreground transition">
                Social
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
