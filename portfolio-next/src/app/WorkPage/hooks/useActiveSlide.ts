import { RefObject, useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/app/hooks/useShouldAnimate'

const getScrolledIndex = (track: HTMLElement) =>
    Math.round(track.scrollLeft / track.clientWidth)

export const useActiveSlide = (trackRef: RefObject<HTMLElement | null>) => {
    const [activeIndex, setActiveIndex] = useState(0)
    const targetIndexRef = useRef<number | null>(null)
    const settledIndexRef = useRef(0)
    const prefersReducedMotion = usePrefersReducedMotion()

    useEffect(() => {
        const track = trackRef.current
        if (!track) return

        const browserFiresScrollEnd = 'onscrollend' in window

        const limitToOneSlideFromSettled = (index: number) => {
            if (!browserFiresScrollEnd) return index
            const settledIndex = settledIndexRef.current
            return Math.min(Math.max(index, settledIndex - 1), settledIndex + 1)
        }

        const settleOn = (index: number) => {
            targetIndexRef.current = null
            settledIndexRef.current = index
            setActiveIndex(index)
        }

        settleOn(getScrolledIndex(track))

        const updateActiveIndex = () => {
            const scrolledIndex = getScrolledIndex(track)
            const targetIndex = targetIndexRef.current
            if (targetIndex === null) {
                setActiveIndex(limitToOneSlideFromSettled(scrolledIndex))
            } else if (targetIndex === scrolledIndex) {
                settleOn(scrolledIndex)
            }
        }

        const settleAtScrollEnd = () => {
            const scrolledIndex = getScrolledIndex(track)
            // A swipe can stop the scroll before it reaches the target
            const settledIndex =
                targetIndexRef.current === null
                    ? limitToOneSlideFromSettled(scrolledIndex)
                    : scrolledIndex
            if (settledIndex !== scrolledIndex) {
                track.scrollTo({
                    left: settledIndex * track.clientWidth,
                    behavior: 'instant',
                })
            }
            settleOn(settledIndex)
        }

        track.addEventListener('scroll', updateActiveIndex, { passive: true })
        track.addEventListener('scrollend', settleAtScrollEnd)
        return () => {
            track.removeEventListener('scroll', updateActiveIndex)
            track.removeEventListener('scrollend', settleAtScrollEnd)
        }
    }, [trackRef])

    const scrollToSlide = (index: number) => {
        const track = trackRef.current
        if (!track || index === activeIndex) return

        const isTrackAtSlide = index === getScrolledIndex(track)
        targetIndexRef.current = isTrackAtSlide ? null : index
        if (isTrackAtSlide) settledIndexRef.current = index
        setActiveIndex(index)
        track.scrollTo({
            left: index * track.clientWidth,
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
        })
    }

    return { activeIndex, scrollToSlide }
}
