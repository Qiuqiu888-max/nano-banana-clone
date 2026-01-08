import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "What exactly is Banana AI Pro and how does it work?",
      answer:
        "Banana AI Pro is a revolutionary AI-driven image generation and editing platform. Unlike traditional text-to-image models, it combines text and image inputs for seamless visual concept extraction and modification, providing consistent character editing and scene preservation.",
    },
    {
      question: "What types of edits can I make with Banana AI Pro?",
      answer:
        "The platform supports comprehensive image editing including character consistency maintenance, local element editing, style reference generation, scene transformation, and iterative refinement. You can modify expressions, add objects, change backgrounds, or transform entire scenes with simple text prompts.",
    },
    {
      question: "How fast is Banana AI Pro compared to other AI models?",
      answer:
        "Banana AI Pro operates with extremely low latency, up to 8x faster than current leading models. Real-time processing ensures instant image generation and editing, making it ideal for rapid creative workflows and iterative design processes.",
    },
    {
      question: "What does character consistency mean?",
      answer:
        "Character consistency allows you to maintain the same person, character, or object features across multiple edits and different scenes. Whether you change the background, adjust expressions, or add new elements, the subject remains consistent in identity, style, and details.",
    },
    {
      question: "Can I use Banana AI Pro for commercial projects?",
      answer:
        "Yes, all AI-generated images can be used for commercial purposes. The platform is perfect for content creators, marketers, designers, and businesses that need high-quality visual content for both personal and commercial projects.",
    },
    {
      question: "Do I need design skills to use Banana AI Pro?",
      answer:
        "No design skills required! Simply describe what you want in natural language or upload a reference image, and our AI will handle the complex editing automatically. The intuitive interface makes professional-quality image creation accessible to everyone.",
    },
  ]

  return (
    <section id="faq" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground">Find answers about Banana AI Pro</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-left hover:no-underline py-4 text-lg">
                <span className="font-semibold">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pb-4">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 text-center text-base text-muted-foreground">
          Still have questions? Contact us at the bottom of the page for more information.
        </div>
        </div>
      </div>
    </section>
  )
}
