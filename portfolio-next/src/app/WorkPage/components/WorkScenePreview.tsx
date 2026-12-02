import { ComponentType } from 'react'

export const sceneBoxLayoutClassName =
    'order-last w-full max-lg:aspect-[3/4] max-lg:max-h-[85svh] max-lg:scene-landscape:aspect-[3/2] lg:order-none lg:row-span-2 lg:h-full lg:min-h-[350px] lg:border-r'

type WorkScenePreviewProps = {
    Scene: ComponentType
}

export const WorkScenePreview = ({ Scene }: WorkScenePreviewProps) => {
    return (
        <div
            className={`relative overflow-clip border-transparent [container-type:size] ${sceneBoxLayoutClassName}`}
        >
            <div className="absolute -inset-px">
                <Scene />
            </div>
        </div>
    )
}
