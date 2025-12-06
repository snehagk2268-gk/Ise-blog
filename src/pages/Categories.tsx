import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { BlogCard } from "@/components/blog/BlogCard";
import { CategoryCard } from "@/components/blog/CategoryCard";
import { categories, blogPosts, getPostsByCategory } from "@/data/blogData";

const Categories = () => {
  const { slug } = useParams<{ slug: string }>();

  // If a specific category is selected
  if (slug) {
    const category = categories.find((c) => c.slug === slug);
    const posts = getPostsByCategory(category?.name || "");

    if (!category) {
      return (
        <Layout>
          <div className="container py-20 text-center">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
              Category Not Found
            </h1>
            <p className="text-muted-foreground mb-8">
              The category you're looking for doesn't exist.
            </p>
            <Link
              to="/categories"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              View All Categories
            </Link>
          </div>
        </Layout>
      );
    }

    return (
      <Layout>
        {/* Header */}
        <section className="py-12 bg-muted/30 border-b border-border">
          <div className="container">
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              All Categories
            </Link>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
              {category.name}
            </h1>
            <p className="text-muted-foreground">
              {posts.length} article{posts.length !== 1 ? "s" : ""} in this category
            </p>
          </div>
        </section>

        {/* Posts */}
        <section className="py-12">
          <div className="container">
            {posts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post, index) => (
                  <div
                    key={post.id}
                    className="animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <BlogCard post={post} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground mb-4">
                  No articles found in this category yet.
                </p>
                <Link
                  to="/categories"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  Browse other categories
                </Link>
              </div>
            )}
          </div>
        </section>
      </Layout>
    );
  }

  // Show all categories
  return (
    <Layout>
      {/* Header */}
      <section className="py-12 md:py-16 bg-muted/30 border-b border-border">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">
            Categories
          </h1>
          <p className="text-muted-foreground max-w-xl">
            Explore our collection of articles organized by topic. Find content that interests you.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-12">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {categories.map((category, index) => (
              <div
                key={category.slug}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>

          {/* All Posts */}
          <div className="pt-12 border-t border-border">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
              All Articles
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Categories;
