
import ProfileCard from "@/components/sections/ProfileCard";
import TechStackSection from "@/components/sections/TechStackSection";

import Image from "next/image";
import Link from "next/link";

export default function page() {
  return (
    <main className="container mx-auto px-6 py-24">

      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold">
          About <span className="text-primary">PritiBlog</span>
        </h1>

        <p className="mt-6 text-muted-foreground text-lg">
          A place where developers learn modern web technologies like React,
          Next.js and Tailwind CSS through practical tutorials and real-world examples.
        </p>
      </div>
      {/* Profile Card */}
<section className="mt-16">
  <ProfileCard />
</section>

<section className="mt-24">

  <div className="grid md:grid-cols-3 gap-8 text-center">

    <div className="p-8 border rounded-xl">
      <h3 className="text-4xl font-bold text-primary">
        20+
      </h3>
      <p className="mt-2 text-muted-foreground">
        Tutorials Written
      </p>
    </div>

    <div className="p-8 border rounded-xl">
      <h3 className="text-4xl font-bold text-primary">
        5K+
      </h3>
      <p className="mt-2 text-muted-foreground">
        Developers Reached
      </p>
    </div>

    <div className="p-8 border rounded-xl">
      <h3 className="text-4xl font-bold text-primary">
        10+
      </h3>
      <p className="mt-2 text-muted-foreground">
        Technologies Covered
      </p>
    </div>

  </div>

</section>




      {/* Author Profile */}
      


      {/* Stats Section */}
      <TechStackSection />


      {/* Tech Stack */}
      <div className="mt-24 text-center">

        <h2 className="text-3xl font-bold">
          Technologies I Write About
        </h2>

        <div className="mt-10 flex flex-wrap justify-center gap-6">

          <span className="px-5 py-2 border rounded-full">Html</span>
          <span className="px-5 py-2 border rounded-full">CSS</span>
          <span className="px-5 py-2 border rounded-full">Tailwind CSS</span>
          <span className="px-5 py-2 border rounded-full">JavaScript</span>
          <span className="px-5 py-2 border rounded-full">Node.js</span>
          <span className="px-5 py-2 border rounded-full">Express.js</span>
          <span className="px-5 py-2 border rounded-full">Next.js</span>
          <span className="px-5 py-2 border rounded-full">React.js</span>

        </div>

      </div>


<section className="mt-24">

  <div className="text-center max-w-2xl mx-auto">

    <h2 className="text-3xl font-bold">
      What I Write About
    </h2>

    <p className="mt-4 text-muted-foreground">
      I share tutorials and insights on modern web development.
    </p>

  </div>

  <div className="grid md:grid-cols-3 gap-8 mt-12">

    <div className="border rounded-xl p-6 hover:shadow-lg transition">
      <h3 className="font-semibold text-lg">
        React Development
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Learn hooks, performance techniques and real-world React patterns.
      </p>
    </div>

    <div className="border rounded-xl p-6 hover:shadow-lg transition">
      <h3 className="font-semibold text-lg">
        Next.js Full Stack Apps
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Build scalable web applications using Next.js and modern tools.
      </p>
    </div>

    <div className="border rounded-xl p-6 hover:shadow-lg transition">
      <h3 className="font-semibold text-lg">
        UI with Tailwind
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Design beautiful interfaces using Tailwind CSS utilities.
      </p>
    </div>

  </div>

</section>


      {/* Journey Timeline */}
      <div className="mt-24">

        <h2 className="text-3xl font-bold text-center">
          My Developer Journey
        </h2>

        <div className="mt-12 space-y-10 max-w-2xl mx-auto">

          <div>
            <h3 className="font-semibold">
              Started Learning Web Development
            </h3>
            <p className="text-sm text-muted-foreground">
              Began exploring HTML, CSS and JavaScript fundamentals.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Built Projects with React
            </h3>
            <p className="text-sm text-muted-foreground">
              Started building interactive applications and learning component architecture.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">
              Created PritiBlog
            </h3>
            <p className="text-sm text-muted-foreground">
              Launched this blog to share knowledge and help other developers.
            </p>
          </div>

        </div>

      </div>

<section className="mt-28 text-center border rounded-2xl p-12 bg-muted/40">

  <h2 className="text-3xl font-bold">
    Start Exploring the Blog
  </h2>

  <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
    Discover tutorials, tips and insights to improve your web development
    skills and build better applications.
  </p>

  <Link
    href="/blog"
    className="inline-block mt-6 px-6 py-3 bg-primary text-black rounded-lg hover:opacity-90 transition"
  >
    Read Articles
  </Link>

</section>


    </main>
  );
}

