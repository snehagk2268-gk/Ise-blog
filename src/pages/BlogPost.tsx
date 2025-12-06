import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, Share2, Bookmark } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BlogCard } from "@/components/blog/BlogCard";
import { getPostById, getRelatedPosts } from "@/data/blogData";

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = getPostById(id || "");

  if (!post) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">
            Post Not Found
          </h1>
          <p className="text-muted-foreground mb-8">
            The article you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  const relatedPosts = getRelatedPosts(post, 3);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative">
        <div className="aspect-[21/9] md:aspect-[3/1] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        </div>
        <div className="container absolute bottom-0 left-0 right-0 pb-8 md:pb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
            {post.category}
          </Badge>
          <h1 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold text-primary-foreground max-w-4xl mb-4 animate-fade-up">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 md:gap-6 text-primary-foreground/80">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full object-cover border-2 border-primary-foreground/20"
              />
              <div>
                <p className="text-sm font-medium text-primary-foreground">{post.author.name}</p>
                <p className="text-xs text-primary-foreground/70">{post.author.role}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12">
            {/* Main Content */}
            <article className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6 font-medium">
                {post.excerpt}
              </p>
              {post.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-foreground/90 leading-relaxed mb-4">
                  {paragraph}
                </p>
              ))}

              {/* Tags */}
              <div className="mt-10 pt-8 border-t border-border">
                <h4 className="text-sm font-medium text-muted-foreground mb-3">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="mt-8 flex items-center gap-4">
                <Button variant="outline" size="sm">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                {/* Author Card */}
                <div className="p-6 bg-card rounded-xl shadow-card mb-6">
                  <h4 className="font-heading font-semibold text-foreground mb-4">About the Author</h4>
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="h-14 w-14 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-foreground">{post.author.name}</p>
                      <p className="text-sm text-muted-foreground">{post.author.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    A dedicated member of the ISE Department committed to advancing knowledge and inspiring students.
                  </p>
                </div>

                {/* Related Posts */}
                {relatedPosts.length > 0 && (
                  <div className="p-6 bg-card rounded-xl shadow-card">
                    <h4 className="font-heading font-semibold text-foreground mb-4">Related Articles</h4>
                    <div className="space-y-1">
                      {relatedPosts.map((relatedPost) => (
                        <BlogCard key={relatedPost.id} post={relatedPost} variant="compact" />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* More Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-12 bg-muted/30 lg:hidden">
          <div className="container">
            <h2 className="font-heading text-xl font-bold text-foreground mb-6">Related Articles</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {relatedPosts.slice(0, 2).map((relatedPost) => (
                <BlogCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default BlogPost;
