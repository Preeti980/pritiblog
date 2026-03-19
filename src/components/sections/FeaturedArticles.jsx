
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/data/blogs";

export default function FeaturedArticles() {

  const featured = blogs[0];
  const sideBlogs = blogs.slice(1,3);

  return (
    <section className="container mx-auto px-6 py-24">

      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Featured Articles
        </h2>

        <p className="mt-4 text-muted-foreground">
          Explore trending tutorials and insights from the community.
        </p>
      </div>


      <div className="grid lg:grid-cols-3 gap-10">

        {/* Main Article */}
        <Link href={`/blog/${featured.slug}`} className="lg:col-span-2 group">

          <div className="relative h-[360px] rounded-2xl overflow-hidden">

            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/40"></div>

            <div className="absolute bottom-0 p-8 text-white">

              <span className="text-xs uppercase text-primary font-semibold">
                {featured.category}
              </span>

              <h3 className="text-3xl font-bold mt-2">
                {featured.title}
              </h3>

              <p className="mt-3 text-sm opacity-90 max-w-lg">
                {featured.description}
              </p>

            </div>

          </div>

        </Link>


        {/* Side Articles */}
        <div className="flex flex-col gap-6">

          {sideBlogs.map((blog) => (

            <Link key={blog.slug} href={`/blog/${blog.slug}`}>

              <div className="flex gap-4 group cursor-pointer border border-border rounded-xl p-4 hover:shadow-md transition">

                <div className="relative w-28 h-20 rounded-lg overflow-hidden">

                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-110 transition"
                  />

                </div>

                <div>

                  <span className="text-xs text-primary uppercase">
                    {blog.category}
                  </span>

                  <h4 className="font-semibold mt-1 group-hover:text-primary transition">
                    {blog.title}
                  </h4>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </div>

    </section>
  );
}

