import { FlexContainer } from '@/components/FlexContainer/FlexContainer'
import { Frame } from '@/components/Frame/Frame'
import { SectionHeadline } from '@/components/Text/components/TextVariants'
import { Text } from '@/components/Text/Text'

import { workProjects } from './const'
import { WorkDescription } from './components/WorkDescription'
import { WorkImage } from './components/WorkImage'
import { WorkScenePreview } from '@/app/WorkPage/components/WorkScenePreview'
import { WorkShowcase } from './components/WorkShowcase'

export const WorkPage = () => {
    return (
        <Frame
            id="work"
            header={<SectionHeadline>{'<work>'}</SectionHeadline>}
            contentGridLayout="grid-rows-[auto_1fr] lg:grid-cols-2"
        >
            <FlexContainer className="hidden h-full lg:flex items-center border-b border-r">
                <Text className="lg:text-4xl my-6 lg:my-8">{'<work>'}</Text>
            </FlexContainer>

            <WorkShowcase
                projects={workProjects.map((project) => ({
                    title: project.title,
                    slide: (
                        <div className="grid grid-rows-[1fr_auto_auto] lg:grid-cols-2 lg:grid-rows-2 h-full [container-type:inline-size]">
                            {project.Scene ? (
                                <WorkScenePreview Scene={project.Scene} />
                            ) : (
                                <WorkImage
                                    image={project.image}
                                    alt={project.imageAlt}
                                />
                            )}
                            <WorkDescription project={project} />
                        </div>
                    ),
                }))}
            />
        </Frame>
    )
}
