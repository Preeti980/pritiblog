
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/data/blogs";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "React", "Next.js", "CSS"];

  const filteredBlogs = blogs.filter((blog) => {
    const matchSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || blog.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <main className="container mx-auto px-6 py-20">

      <h1 className="text-4xl font-bold text-center">
        Blog Articles
      </h1>

      {/* Search */}
      <div className="mt-8 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search blogs..."
          className="w-full px-4 py-3 border border-border rounded-lg"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category Filter */}
      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full border transition
            ${
              category === cat
                ? "bg-primary text-black"
                : "border-border"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-3">

        {filteredBlogs.length === 0 ? (
          <p className="text-center col-span-full text-muted-foreground">
            No blogs found.
          </p>
        ) : (
          filteredBlogs.map((blog, index) => (
            <article
              key={blog.slug}
              className="group border border-border rounded-2xl overflow-hidden hover:shadow-xl transition"
            >

              <div className="relative h-52">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  priority={index === 0}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">

                <span className="text-xs text-primary">
                  {blog.category}
                </span>

                <h2 className="mt-2 text-xl font-semibold">
                  {blog.title}
                </h2>

                <p className="mt-3 text-sm text-muted-foreground">
                  {blog.description}
                </p>

                <div className="flex items-center justify-between text-xs mt-4 text-muted-foreground">
                  <span>{blog.author}</span>
                  <span>{blog.readTime}</span>
                </div>

                <Link
                  href={`/blog/${blog.slug}`}
                  className="inline-block mt-4 text-primary font-medium hover:underline"
                >
                  Read Article →
                </Link>

              </div>

            </article>
          ))
        )}

      </div>

    </main>
  );
}

