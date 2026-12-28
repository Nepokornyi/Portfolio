import { ComponentType } from 'react'
import { sceneBoxLayoutClassName } from '@/app/WorkPage/lib/slideLayout'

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
