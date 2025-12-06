import { Layout } from "@/components/layout/Layout";
import { Users, Award, BookOpen, Lightbulb } from "lucide-react";

const stats = [
  { icon: Users, label: "Faculty Members", value: "45+" },
  { icon: BookOpen, label: "Courses Offered", value: "80+" },
  { icon: Award, label: "Research Papers", value: "500+" },
  { icon: Lightbulb, label: "Patents Filed", value: "25+" },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center animate-fade-up">
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
              About the ISE Department
            </h1>
            <p className="text-lg text-muted-foreground">
              Empowering minds, fostering innovation, and shaping the future of technology since 1995.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-fade-up">
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To provide world-class education in Information Science & Engineering, fostering critical thinking, creativity, and ethical responsibility. We aim to produce graduates who are industry-ready, research-oriented, and committed to contributing positively to society through technological innovation.
              </p>
            </div>
            <div className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To be a center of excellence in information technology education and research, recognized globally for our contributions to knowledge creation, technological advancement, and the development of socially responsible professionals who lead and transform the digital landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-primary-foreground/10 mb-4">
                  <stat.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <p className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-primary-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About the Blog */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">
              About This Blog
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The ISE Department Blog serves as a digital chronicle of our academic journey, capturing the essence of what makes our department special. Here, we share stories of innovation, celebrate achievements, and provide valuable insights to our community.
              </p>
              <p>
                From groundbreaking research publications to student project showcases, from industry partnerships to tutorial guides, this platform bridges the gap between our academic pursuits and the wider world.
              </p>
              <p>
                Our blog is maintained by faculty, staff, and student contributors who are passionate about sharing knowledge and inspiring the next generation of technologists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-10 text-center">
            Our Core Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Excellence",
                description: "Striving for the highest standards in education, research, and professional practice.",
              },
              {
                title: "Innovation",
                description: "Encouraging creative thinking and pioneering solutions to complex challenges.",
              },
              {
                title: "Integrity",
                description: "Upholding ethical principles and academic honesty in all our endeavors.",
              },
              {
                title: "Collaboration",
                description: "Fostering partnerships with industry, academia, and the global community.",
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="p-6 bg-card rounded-xl shadow-card animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
