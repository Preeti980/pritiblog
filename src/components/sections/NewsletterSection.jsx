import React from 'react'

const NewsletterSection = () => {
  return (
 
<section className="relative py-24 bg-gradient-to-b from-muted/40 to-background overflow-hidden">

  {/* glow background */}
  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>

  <div className="container mx-auto px-6 relative z-10">

    <div className="max-w-2xl mx-auto text-center">

      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Stay Updated with <span className="text-primary">PritiBlog</span>
      </h2>

      <p className="mt-4 text-muted-foreground">
        Get the latest tutorials, developer tips and trending blog posts
        directly in your inbox.
      </p>

      {/* subscribe form */}
      <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center">

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full sm:w-auto flex-1 px-4 py-3 rounded-lg border border-border bg-background outline-none focus:ring-2 focus:ring-primary transition"
        />

        <button
          className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition shadow-lg"
        >
          Subscribe
        </button>

      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        No spam. Unsubscribe anytime.
      </p>

    </div>

  </div>

</section>


  )
}

export default NewsletterSection