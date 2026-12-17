"use client"

import { useState } from "react"
import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Maximize2 } from "lucide-react"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

import { SectionHeading } from "@/components/section-heading"
import { portfolioItems } from "@/lib/portfolio"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Portfolio() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredItems =
    activeTab === "all" ? portfolioItems : portfolioItems.filter((item) => item.category === activeTab)

  return (
    <section id="portfolio" className="border-t border-[#202722]/12 bg-[#f7f7f4] py-24 md:py-32">
      <div className="container px-4 md:px-6">
        <SectionHeading
          eyebrow="Portfolio"
          title="My Work"
          description="A selection of projects demonstrating my approach to thoughtful design and reliable digital delivery."
        />
        <Tabs defaultValue="all" className="mt-14" onValueChange={setActiveTab}>
          <div className="max-w-full overflow-x-auto border-b border-[#202722]/15">
            <TabsList className="h-auto min-w-max justify-start gap-7 rounded-none bg-transparent p-0">
              {[
                ["all", "All"],
                ["web", "Web & Platforms"],
                ["graphic", "Digital Campaigns"],
                ["ux", "UX & Prototypes"],
              ].map(([value, label]) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="rounded-none border-b border-transparent px-0 py-4 text-xs uppercase tracking-[0.16em] shadow-none data-[state=active]:border-[#55705d] data-[state=active]:bg-transparent data-[state=active]:text-[#55705d] data-[state=active]:shadow-none"
                >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <TabsContent value={activeTab} className="mt-10">
            <div className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article key={item.slug} className="group relative border border-[#202722]/20 p-[10px]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className={`${item.imageClassName} transition-transform duration-500 group-hover:scale-[1.02]`}
                    />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-5 border-t border-[#202722]/15 pt-5">
                    <div>
                      <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[#55705d]">{item.categoryLabel}</p>
                      <h3 className="mt-2 font-serif text-xl font-normal leading-snug">{item.title}</h3>
                    </div>
                    <Dialog>
                      <DialogTrigger
                        aria-label={`View ${item.title}`}
                        className="flex shrink-0 items-center gap-2 py-1 text-sm text-[#55705d] after:absolute after:inset-0 hover:text-[#202722] focus-visible:after:outline"
                      >
                        View <Maximize2 className="h-4 w-4" />
                      </DialogTrigger>
                      <DialogContent
                        aria-describedby={undefined}
                        className="max-h-[90dvh] w-[94vw] max-w-4xl overflow-y-auto bg-[#f7f7f4] px-3 pb-5 pt-12 md:px-8 md:pb-8"
                      >
                        <div className="grid min-w-0 gap-5">
                          {item.detailImages?.length ? (
                            <Carousel className="mx-auto w-full min-w-0 max-w-[38rem]" aria-label={item.title}>
                              <CarouselContent>
                                {[{ src: item.image, alt: item.title }, ...item.detailImages].map((slide, index, slides) => (
                                  <CarouselItem key={slide.src}>
                                    <a href={slide.src} target="_blank" rel="noopener noreferrer" className="block">
                                      <Image src={slide.src} alt={slide.alt} width={1600} height={1200}
                                        className="max-h-[70dvh] w-full object-contain" />
                                      <span className="mt-3 flex h-8 items-center justify-center text-sm text-[#55705d]">
                                        {index + 1} / {slides.length} · Open full size ↗
                                      </span>
                                    </a>
                                  </CarouselItem>
                                ))}
                              </CarouselContent>
                              <CarouselPrevious className="bottom-0 left-0 top-auto translate-y-0" />
                              <CarouselNext className="bottom-0 right-0 top-auto translate-y-0" />
                            </Carousel>
                          ) : (
                            <Image
                              src={item.image}
                              alt={item.title}
                              width={1000}
                              height={1000}
                              className="mx-auto h-auto max-h-[70dvh] w-full max-w-[38rem] bg-white object-contain"
                            />
                          )}
                          <DialogTitle className="font-serif text-[1.75rem] font-normal leading-9">{item.title}</DialogTitle>
                          <dl className="grid gap-x-6 gap-y-5 md:grid-cols-3">
                            {[
                              ["Project overview", item.description],
                              ["The Challenge", item.challenge],
                              ["Solution", item.solution],
                              ["My Role", item.role],
                              ["Key Features", item.features],
                              ["Built with", item.builtWith],
                            ].map(([heading, text]) => text && (
                              <div key={heading} className="border-t border-[#202722]/15 pt-3">
                                <dt className="font-serif text-lg">{heading}</dt>
                                <dd className="mt-1 text-sm leading-6 text-[#59615b]">{text}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </article>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
