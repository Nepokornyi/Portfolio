import React from 'react'
import Image, { StaticImageData } from 'next/image'
import { FlexContainer } from '@/components/FlexContainer/FlexContainer'
import { sceneBoxLayoutClassName } from '@/app/WorkPage/components/WorkScenePreview'

type WorkImageProps = {
    image: StaticImageData
    alt: string
}

export const WorkImage = ({ image, alt }: WorkImageProps) => {
    return (
        <FlexContainer
            border=""
            className={`items-center justify-center border-transparent bg-primary-dark-blue bg-clip-padding ${sceneBoxLayoutClassName}`}
        >
            <div className="relative w-3/5 h-1/2 lg:w-1/2 lg:h-2/5">
                <Image src={image} alt={alt} fill className="object-contain" />
            </div>
        </FlexContainer>
    )
}
