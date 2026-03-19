
export default function StatsSection() {
  return (

<section className="relative py-24 bg-gradient-to-b from-background to-muted/40 overflow-hidden">

  {/* background glow */}
  <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full"></div>

  <div className="container mx-auto px-6 relative z-10">

    {/* heading */}
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        Our Growing Community
      </h2>

      <p className="mt-4 text-muted-foreground">
        Thousands of developers are already sharing knowledge on
        <span className="text-primary font-medium"> PritiBlog</span>.
      </p>
    </div>

    {/* stats */}
    <div className="mt-16 grid gap-8 md:grid-cols-4">

      <div className="group p-8 text-center rounded-2xl border border-border bg-background/70 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <h3 className="text-4xl font-bold text-primary">10K+</h3>
        <p className="mt-2 text-muted-foreground text-sm">
          Active Readers
        </p>
      </div>

      <div className="group p-8 text-center rounded-2xl border border-border bg-background/70 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <h3 className="text-4xl font-bold text-primary">500+</h3>
        <p className="mt-2 text-muted-foreground text-sm">
          Published Blogs
        </p>
      </div>

      <div className="group p-8 text-center rounded-2xl border border-border bg-background/70 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <h3 className="text-4xl font-bold text-primary">120K+</h3>
        <p className="mt-2 text-muted-foreground text-sm">
          Monthly Views
        </p>
      </div>

      <div className="group p-8 text-center rounded-2xl border border-border bg-background/70 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-xl">
        <h3 className="text-4xl font-bold text-primary">45+</h3>
        <p className="mt-2 text-muted-foreground text-sm">
          Contributors
        </p>
      </div>

    </div>

  </div>

</section>


  );
}

