
"use client";

import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/data/blogs";

export default function TrendingBlogsSection() {
  const trending = blogs.slice(0, 3);

  return (
    <section className="relative container mx-auto px-6 py-24">

      {/* Background Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full"></div>

      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold">
          Trending <span className="text-primary">Articles</span>
        </h2>

        <p className="mt-4 text-muted-foreground">
          Discover the most popular tutorials and insights from the developer community.
        </p>

      </div>


      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">

        {trending.map((blog) => (

          <Link
            key={blog.slug}
            href={`/blog/${blog.slug}`}
            className="group border border-border rounded-2xl overflow-hidden bg-background transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >

            {/* Image */}
            <div className="relative h-48 overflow-hidden">

              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover group-hover:scale-110 transition duration-500"
              />

            </div>


            {/* Content */}
            <div className="p-6">

              <span className="text-xs text-primary font-semibold uppercase">
                {blog.category}
              </span>

              <h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition">
                {blog.title}
              </h3>

              <p className="mt-3 text-sm text-muted-foreground">
                {blog.description}
              </p>


              <div className="flex items-center justify-between text-xs text-muted-foreground mt-4">

                <span>{blog.author}</span>

                <span>{blog.readTime}</span>

              </div>


              <div className="mt-4 text-primary text-sm font-medium">
                Read Article →
              </div>

            </div>

          </Link>

        ))}

      </div>


      {/* View All */}
      <div className="text-center mt-12">

        <Link
          href="/blog"
          className="inline-block px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition"
        >
          View All Articles
        </Link>

      </div>

    </section>
  );
}
