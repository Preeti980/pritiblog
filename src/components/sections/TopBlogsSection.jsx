
import Link from "next/link";
import Image from "next/image";
import { blogs } from "@/data/blogs";

export default function TopBlogsSection() {

  const topBlogs = blogs.slice(0, 3);

  return (

<section className="relative py-24 bg-gradient-to-b from-background to-muted/40 overflow-hidden">

{/* glowing background */}
<div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full"></div>

<div className="container mx-auto px-6 relative z-10">

{/* heading */}
<div className="text-center max-w-2xl mx-auto">
  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
    Top Blogs on <span className="text-primary">PritiBlog</span>
  </h2>

  <p className="mt-4 text-muted-foreground">
    Discover the most popular tutorials and articles loved by our developer community.
  </p>
</div>

{/* blog cards */}
<div className="mt-16 grid gap-8 md:grid-cols-3">

{topBlogs.map((blog, index) => (

<Link key={blog.slug} href={`/blog/${blog.slug}`}>

<div className="group rounded-2xl border border-border bg-background overflow-hidden transition duration-300 hover:-translate-y-3 hover:shadow-xl cursor-pointer">

<div className="relative h-52 overflow-hidden">

<Image
  src={blog.image}
  alt={blog.title}
  fill
  priority={index === 0}
  className="object-cover transition duration-500 group-hover:scale-110"
/>

</div>

<div className="p-6">

<span className="text-xs font-semibold text-primary uppercase">
  {blog.category}
</span>

<h3 className="mt-2 text-xl font-semibold group-hover:text-primary transition">
  {blog.title}
</h3>

<p className="mt-3 text-sm text-muted-foreground">
  {blog.description}
</p>

<div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">

<span>{blog.readTime}</span>

<span className="text-primary font-medium">
  Read →
</span>

</div>

</div>

</div>

</Link>

))}

</div>

</div>

</section>

  );
}

