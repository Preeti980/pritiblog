


import Image from "next/image";

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rahul Verma",
      role: "Frontend Developer",
      text: "PritiBlog helped me share my tutorials with thousands of developers. The platform is smooth and easy to use!",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Ayesha Khan",
      role: "UI/UX Designer",
      text: "I love how simple and clean the blogging experience is. Writing and publishing articles feels effortless.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Daniel Lee",
      role: "Full Stack Engineer",
      text: "Great platform for developers to learn and teach. The community here is really supportive.",
      image: "https://randomuser.me/api/portraits/men/76.jpg",
    },
  ];

  return (
   
<section className="relative py-24 bg-muted/40 overflow-hidden">

  <div className="container mx-auto px-6">

    {/* heading */}
    <div className="text-center max-w-2xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        What Developers Say
      </h2>

      <p className="mt-4 text-muted-foreground">
        Thousands of developers love sharing and learning on PritiBlog.
      </p>
    </div>

    {/* testimonials */}
    <div className="mt-16 grid gap-8 md:grid-cols-3">

      {/* testimonial */}
      <div className="p-8 rounded-2xl border border-border bg-background shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <p className="text-muted-foreground">
          “PritiBlog helped me learn modern React and Next.js faster than any
          other platform.”
        </p>

        <div className="mt-6 flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="text-sm font-semibold text-foreground">
              Arjun Sharma
            </p>

            <p className="text-xs text-muted-foreground">
              Frontend Developer
            </p>
          </div>
        </div>

      </div>

      {/* testimonial */}
      <div className="p-8 rounded-2xl border border-border bg-background shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <p className="text-muted-foreground">
          “A beautiful platform where developers share real-world tutorials and
          ideas.”
        </p>

        <div className="mt-6 flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="text-sm font-semibold text-foreground">
              Sneha Verma
            </p>

            <p className="text-xs text-muted-foreground">
              Software Engineer
            </p>
          </div>
        </div>

      </div>

      {/* testimonial */}
      <div className="p-8 rounded-2xl border border-border bg-background shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

        <p className="text-muted-foreground">
          “The UI is modern and clean. Reading technical blogs here feels
          amazing.”
        </p>

        <div className="mt-6 flex items-center gap-4">
          <img
            src="https://randomuser.me/api/portraits/men/75.jpg"
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="text-sm font-semibold text-foreground">
              Rahul Mehta
            </p>

            <p className="text-xs text-muted-foreground">
              Full Stack Developer
            </p>
          </div>
        </div>

      </div>

    </div>

  </div>

</section>


  );
}

