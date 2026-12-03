import {
    sceneBoxLayoutClassName,
    slideLinesGridClassName,
} from '@/app/WorkPage/lib/slideLayout'

export const WorkSlideLines = () => {
    return (
        <div
            className={`pointer-events-none absolute inset-0 ${slideLinesGridClassName}`}
        >
            <div className={`border-primary-hairline ${sceneBoxLayoutClassName}`} />
            <div className="border-b border-primary-hairline" />
        </div>
    )
}
