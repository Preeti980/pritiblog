export default function FooterSection() {
  return (
    
<section className="relative pt-24 pb-10 bg-gradient-to-b from-muted/40 to-background overflow-hidden">

  {/* background glow */}
  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>

  <div className="container mx-auto px-6 relative z-10">

    <div className="grid gap-10 md:grid-cols-4">

      {/* brand */}
      <div>
        <h3 className="text-xl font-bold text-primary">
          PritiBlog
        </h3>

        <p className="mt-4 text-sm text-muted-foreground">
          A platform where developers share tutorials,
          ideas and knowledge with the community.
        </p>

        {/* social */}
        <div className="flex gap-4 mt-6 text-muted-foreground">

          <a className="hover:text-primary transition cursor-pointer">🐦</a>
          <a className="hover:text-primary transition cursor-pointer">💼</a>
          <a className="hover:text-primary transition cursor-pointer">📸</a>
          <a className="hover:text-primary transition cursor-pointer">💻</a>

        </div>
      </div>

      {/* links */}
      <div>
        <h4 className="font-semibold text-foreground">
          Product
        </h4>

        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li className="hover:text-primary transition cursor-pointer">Features</li>
          <li className="hover:text-primary transition cursor-pointer">Pricing</li>
          <li className="hover:text-primary transition cursor-pointer">Blog</li>
          <li className="hover:text-primary transition cursor-pointer">Updates</li>
        </ul>
      </div>

      {/* resources */}
      <div>
        <h4 className="font-semibold text-foreground">
          Resources
        </h4>

        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li className="hover:text-primary transition cursor-pointer">Docs</li>
          <li className="hover:text-primary transition cursor-pointer">Guides</li>
          <li className="hover:text-primary transition cursor-pointer">Community</li>
          <li className="hover:text-primary transition cursor-pointer">Support</li>
        </ul>
      </div>

      {/* newsletter */}
      <div>
        <h4 className="font-semibold text-foreground">
          Subscribe
        </h4>

        <p className="mt-4 text-sm text-muted-foreground">
          Get the latest blog updates directly in your inbox.
        </p>

        <div className="mt-5 flex border border-border rounded-lg overflow-hidden">

          <input
            type="email"
            placeholder="Your email"
            className="flex-1 px-3 py-2 bg-transparent outline-none text-sm"
          />

          <button className="px-4 bg-primary text-primary-foreground text-sm hover:opacity-90 transition">
            Subscribe
          </button>

        </div>
      </div>

    </div>

    {/* bottom */}
    <div className="mt-16 pt-6 border-t border-border text-center text-sm text-muted-foreground">
      © 2026 PritiBlog. All rights reserved.
    </div>

  </div>

</section>


  );
}