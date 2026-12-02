import { sceneBoxLayoutClassName } from '@/app/WorkPage/components/WorkScenePreview'

export const WorkSlideLines = () => {
    return (
        <div className="pointer-events-none absolute inset-0 grid grid-rows-[1fr_auto] lg:grid-cols-2 lg:grid-rows-2 [container-type:inline-size]">
            <div className={`border-primary-hairline ${sceneBoxLayoutClassName}`} />
            <div className="border-b border-primary-hairline" />
        </div>
    )
}
