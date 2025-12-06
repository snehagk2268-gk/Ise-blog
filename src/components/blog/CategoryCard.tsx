import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  count: number;
  slug: string;
}

export const CategoryCard = ({ name, count, slug }: CategoryCardProps) => {
  return (
    <Link
      to={`/categories/${slug}`}
      className="group flex items-center justify-between p-5 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
    >
      <div>
        <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-sm text-muted-foreground">{count} articles</p>
      </div>
      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary transition-colors">
        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary-foreground transition-colors" />
      </div>
    </Link>
  );
};
