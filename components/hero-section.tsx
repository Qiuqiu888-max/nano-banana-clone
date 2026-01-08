"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Decorative banana elements */}
      <div className="absolute top-20 left-10 text-6xl opacity-20 rotate-12 hidden lg:block">🍌</div>
      <div className="absolute bottom-20 right-10 text-8xl opacity-10 -rotate-12 hidden lg:block">🍌</div>

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-base font-medium text-primary">
            <Sparkles className="h-5 w-5" />
            AI-Powered Image Generation & Editing
          </div>

          <h1 className="mb-6 text-6xl md:text-8xl font-bold tracking-tight text-balance">
            Transform Your Images with <span className="text-primary">AI Magic</span>
          </h1>

          <p className="mb-10 text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Create stunning 4K quality images with precise control, exceptional lighting, and outstanding character
            consistency. No design skills required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                Try for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 bg-transparent" onClick={() => document.getElementById('use-cases')?.scrollIntoView({ behavior: 'smooth' })}>
                View Examples
              </Button>
            </div>

          <div className="mt-12 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-primary">8x</div>
              <div className="text-base text-muted-foreground">Faster Generation</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">4K</div>
              <div className="text-base text-muted-foreground">Resolution</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary">10k+</div>
              <div className="text-base text-muted-foreground">Happy Users</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
