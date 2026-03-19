
import Image from "next/image";
import Link from "next/link";

export default function FeaturedArticles() {

  const articles = [
    {
      title: "Mastering React in 2026",
      description: "Learn modern React patterns, hooks, and performance techniques.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
      category: "React",
      link: "/blog/mastering-react-hooks",
    },
    {
      title: "Next.js for Production Apps",
      description: "Build scalable and fast web apps using Next.js best practices.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      category: "Next.js",
      link: "/blog/nextjs-production-apps",
    },
    {
      title: "Tailwind CSS Advanced Guide",
      description: "Create beautiful modern interfaces using Tailwind utilities.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      category: "CSS",
      link: "/blog/tailwind-css-guide",
    },
  ];

  const mainArticle = articles[0];
  const sideArticles = articles.slice(1);

  return (
    <section className="container mx-auto px-6 py-24">

      {/* heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Featured Articles
        </h2>

        <p className="mt-4 text-muted-foreground">
          Explore trending tutorials and insights from the community.
        </p>
      </div>


      <div className="grid lg:grid-cols-3 gap-10">

        {/* Big Featured Article */}
        <Link
          href={mainArticle.link}
          className="lg:col-span-2 group rounded-2xl overflow-hidden border border-border hover:shadow-xl transition"
        >

          <div className="relative h-[360px] overflow-hidden">
            <Image
              src={mainArticle.image}
              alt={mainArticle.title}
              fill
              priority
              className="object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 p-8 text-white">

              <span className="text-xs uppercase text-primary font-semibold">
                {mainArticle.category}
              </span>

              <h3 className="text-3xl font-bold mt-2">
                {mainArticle.title}
              </h3>

              <p className="mt-3 text-sm opacity-90 max-w-lg">
                {mainArticle.description}
              </p>

            </div>

          </div>

        </Link>


        {/* Side Articles */}
        <div className="flex flex-col gap-8">

          {sideArticles.map((article, index) => (

            <Link
              key={index}
              href={article.link}
              className="group flex gap-4 items-center border border-border rounded-xl p-4 hover:shadow-md transition"
            >

              <div className="relative w-28 h-20 rounded-lg overflow-hidden">

                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-110 transition"
                />

              </div>

              <div>

                <span className="text-xs text-primary uppercase">
                  {article.category}
                </span>

                <h4 className="font-semibold mt-1 group-hover:text-primary transition">
                  {article.title}
                </h4>

                <p className="text-xs text-muted-foreground mt-1">
                  {article.description}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}

