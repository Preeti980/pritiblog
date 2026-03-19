
import Image from "next/image";
import { blogs } from "@/data/blogs";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  return {
    title: blog.title,
    description: blog.description,
  };
}

export default async function BlogDetails({ params }) {

  const { slug } = await params;   // ✅ FIX HERE

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className="container mx-auto px-6 py-20 max-w-3xl">

      <h1 className="text-4xl font-bold">
        {blog.title}
      </h1>

      <div className="mt-3 text-sm text-muted-foreground">
        {blog.author} • {blog.date}
      </div>

      <div className="relative h-[350px] w-full mt-8 rounded-xl overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Table of Contents */}
      <div className="mt-10 border border-border rounded-xl p-6 bg-muted/30">

        <h2 className="font-semibold text-lg">
          Table of Contents
        </h2>

        <ul className="mt-4 space-y-2 text-sm">
          {blog.sections?.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="text-primary hover:underline"
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>

      </div>

      {/* Blog Content */}
      <article className="mt-12 space-y-10">
        {blog.sections?.map((section) => (
          <div key={section.id} id={section.id}>
            <h2 className="text-2xl font-bold mb-4">
              {section.title}
            </h2>

            <p className="text-muted-foreground leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </article>

    </main>
  );
}

