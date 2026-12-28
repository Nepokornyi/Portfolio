import { ReactNode, RefObject } from 'react'
import { Glow } from '@/components/Glow/Glow'
import { WorkSlideLines } from '@/app/WorkPage/components/WorkSlideLines'
import { SlideActiveContext } from '@/app/WorkPage/context/SlideActiveContext'

type CarouselSlide = {
    label: string
    content: ReactNode
}

type WorkCarouselProps = {
    slides: CarouselSlide[]
    trackRef: RefObject<HTMLDivElement | null>
    activeIndex: number
    onSelect: (index: number) => void
}

const SLIDE_FADE_OUT_MS = 200
const SLIDE_FADE_IN_MS = 300

const fadeOutTiming = { transitionDuration: `${SLIDE_FADE_OUT_MS}ms` }
const fadeInAfterFadeOutTiming = {
    transitionDuration: `${SLIDE_FADE_IN_MS}ms`,
    transitionDelay: `${SLIDE_FADE_OUT_MS}ms`,
}

export const WorkCarousel = ({
    slides,
    trackRef,
    activeIndex,
    onSelect,
}: WorkCarouselProps) => {
    return (
        <div className="relative lg:col-span-2 h-full">
            <Glow
                color="rgba(5, 106, 225, 0.55)"
                blur="blur-[120px]"
                className="-inset-8 lg:left-1/2"
            />

            <div
                ref={trackRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="Projects"
                tabIndex={0}
                className="flex h-full overflow-x-auto snap-x snap-mandatory overscroll-x-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                <div className="sticky left-0 -mr-[100%] grid w-full shrink-0">
                    {slides.map(({ label, content }, index) => {
                        const isActive = index === activeIndex
                        return (
                            <div
                                key={label}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${index + 1} of ${slides.length}: ${label}`}
                                inert={!isActive}
                                style={
                                    isActive
                                        ? fadeInAfterFadeOutTiming
                                        : fadeOutTiming
                                }
                                className={`col-start-1 row-start-1 transition-opacity motion-reduce:transition-none ${
                                    isActive
                                        ? 'opacity-100'
                                        : 'opacity-0 [&_*]:[animation-play-state:paused]'
                                }`}
                            >
                                <SlideActiveContext value={isActive}>
                                    {content}
                                </SlideActiveContext>
                            </div>
                        )
                    })}
                </div>

                {slides.map(({ label }) => (
                    <div key={label} className="w-full shrink-0 snap-start snap-always" />
                ))}
            </div>

            <WorkSlideLines />

            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-0.5">
                {slides.map(({ label }, index) => {
                    const isActive = index === activeIndex
                    return (
                        <button
                            key={label}
                            type="button"
                            aria-label={`Show ${label}`}
                            aria-current={isActive}
                            onClick={() => onSelect(index)}
                            className="p-1.5 lg:p-2.5"
                        >
                            <span
                                className={`block size-1.5 lg:size-2.5 rotate-45 border border-primary-dark-blue transition-colors duration-300 ${
                                    isActive
                                        ? 'bg-primary-dark-blue'
                                        : 'bg-primary-background'
                                }`}
                            />
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
