import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Film, Sparkles } from "lucide-react"

export function UseCases() {
  const cases = [
    {
      icon: ShoppingBag,
      title: "E-Commerce Marketing",
      description:
        "Transform product and model photos into high-conversion marketing artwork while maintaining every detail crisp and ready to publish.",
      image: "/ecommerce-product-photography-with-professional-li.jpg",
    },
    {
      icon: Film,
      title: "Storyboard Generation",
      description:
        "Expand a single frame into consistent storyboards in minutes while maintaining character consistency and cinematic lighting.",
      image: "/movie-storyboard-frames-with-consistent-characters.jpg",
    },
    {
      icon: Sparkles,
      title: "Premium Sticker Art",
      description:
        "Describe a concept or upload a sketch, and instantly generate vibrant, high-resolution sticker artwork ready for production.",
      image: "/colorful-sticker-designs-with-banana-theme.jpg",
    },
  ]

  return (
    <section id="use-cases" className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Banana AI Pro Use Cases</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quickly create marketing visuals, storyboards, and sticker sets with professional quality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((useCase, index) => {
            const Icon = useCase.icon
            return (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative overflow-hidden bg-muted">
                  <img
                    src={useCase.image || "/placeholder.svg"}
                    alt={useCase.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold">{useCase.title}</h3>
                  </div>
                  <p className="text-base text-muted-foreground mb-4">{useCase.description}</p>
                  <Button variant="link" className="p-0 h-auto text-primary text-base">
                    Start Creating →
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
