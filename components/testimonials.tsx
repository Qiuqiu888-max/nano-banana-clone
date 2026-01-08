import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Digital Artist",
      avatar: "S",
      rating: 5,
      content:
        "Banana AI Pro's generation speed is incredibly fast! Compared to other tools, it's 50% faster, greatly improving my workflow efficiency.",
    },
    {
      name: "Michael Rodriguez",
      role: "Game Concept Designer",
      avatar: "M",
      rating: 5,
      content:
        "The character consistency is truly impressive. Character features remain perfect across multiple edits, which is critical for my work.",
    },
    {
      name: "Emily Watson",
      role: "Illustrator",
      avatar: "E",
      rating: 5,
      content:
        "The iterative editing feature is fantastic! I can continuously refine based on previous results with precise adjustments without starting over.",
    },
    {
      name: "David Kim",
      role: "UI/UX Designer",
      avatar: "D",
      rating: 5,
      content:
        "My productivity has tripled. Design work that used to take a full day now only takes a few hours to complete.",
    },
    {
      name: "Lisa Anderson",
      role: "Content Creator",
      avatar: "L",
      rating: 5,
      content:
        "Perfect combination of speed and quality. Character consistency across different scenarios lets me complete entire series quickly.",
    },
    {
      name: "James Taylor",
      role: "Independent Developer",
      avatar: "J",
      rating: 5,
      content:
        "The iterative feature completely changed my workflow. I can quickly try different approaches, greatly improving creative efficiency and quality.",
    },
  ]

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-xl text-muted-foreground">
            See what creators and designers are saying about Banana AI Pro
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="text-lg font-semibold">{testimonial.name}</div>
                    <div className="text-base text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-base text-muted-foreground leading-relaxed">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-8 text-base">
            <div>
              <div className="text-3xl font-bold text-primary">10,000+</div>
              <div className="text-muted-foreground">Satisfied Users</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div className="h-12 w-px bg-border" />
            <div>
              <div className="text-3xl font-bold text-primary">1M+</div>
              <div className="text-muted-foreground">Images Created</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
