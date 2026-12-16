import React from 'react'

import { AccordionBlock } from './AccordionBlock'
import { ActionAreasBlock } from './ActionAreasBlock'
import { AnchorDayBlock } from './AnchorDayBlock'
import { CardGridBlock } from './CardGridBlock'
import { DocumentsBlock } from './DocumentsBlock'
import { DonateBannerBlock } from './DonateBannerBlock'
import { EventsBlock } from './EventsBlock'
import { FaqListBlock } from './FaqListBlock'
import { ComparisonBlock, FunnelBlock, ScaleStripBlock, VennBlock } from './DiagramBlocks'
import { FlowBlock } from './FlowBlock'
import { FormBlock } from './FormBlock'
import { HeroBlock } from './HeroBlock'
import { HostMapBlock } from './HostMapBlock'
import { LogoGridBlock } from './LogoGridBlock'
import { NewsTeaserBlock } from './NewsTeaserBlock'
import { RichTextBlock } from './RichTextBlock'
import { RoadmapBlock } from './RoadmapBlock'
import { ScheduleBlock } from './ScheduleBlock'
import { StatementBlock } from './StatementBlock'
import { SummitWeekBlock } from './SummitWeekBlock'
import { SupporterLevelsBlock } from './SupporterLevelsBlock'
import { TeamBlock } from './TeamBlock'
import type { LayoutBlock } from './types'

type RenderProps = {
  block: LayoutBlock
  blockId: string
  /** Titles from the page's action areas block, so the consultation form lists them in the same order. */
  actionAreas: string[]
}

function RenderBlock({ block, blockId, actionAreas }: RenderProps) {
  switch (block.blockType) {
    case 'hero':
      return <HeroBlock block={block} blockId={blockId} />
    case 'richText':
      return <RichTextBlock block={block} blockId={blockId} />
    case 'statement':
      return <StatementBlock block={block} blockId={blockId} />
    case 'hostMap':
      return <HostMapBlock block={block} blockId={blockId} />
    case 'summitWeek':
      return <SummitWeekBlock block={block} blockId={blockId} />
    case 'events':
      return <EventsBlock block={block} blockId={blockId} />
    case 'schedule':
      return <ScheduleBlock block={block} blockId={blockId} />
    case 'roadmap':
      return <RoadmapBlock block={block} blockId={blockId} />
    case 'flow':
      return <FlowBlock block={block} blockId={blockId} />
    case 'scaleStrip':
      return <ScaleStripBlock block={block} blockId={blockId} />
    case 'venn':
      return <VennBlock block={block} blockId={blockId} />
    case 'funnel':
      return <FunnelBlock block={block} blockId={blockId} />
    case 'comparison':
      return <ComparisonBlock block={block} blockId={blockId} />
    case 'cardGrid':
      return <CardGridBlock block={block} blockId={blockId} />
    case 'documents':
      return <DocumentsBlock block={block} blockId={blockId} />
    case 'accordion':
      return <AccordionBlock block={block} blockId={blockId} />
    case 'actionAreas':
      return <ActionAreasBlock block={block} blockId={blockId} />
    case 'supporterLevels':
      return <SupporterLevelsBlock block={block} blockId={blockId} />
    case 'logoGrid':
      return <LogoGridBlock block={block} blockId={blockId} />
    case 'team':
      return <TeamBlock block={block} blockId={blockId} />
    case 'faqList':
      return <FaqListBlock block={block} blockId={blockId} />
    case 'newsTeaser':
      return <NewsTeaserBlock block={block} blockId={blockId} />
    case 'donateBanner':
      return <DonateBannerBlock block={block} blockId={blockId} />
    case 'form':
      return <FormBlock block={block} blockId={blockId} actionAreas={actionAreas} />
    case 'anchorDay':
      return <AnchorDayBlock block={block} blockId={blockId} />
    default: {
      const unhandled: never = block
      throw new Error(`No renderer for block ${JSON.stringify(unhandled)}`)
    }
  }
}

export function RenderBlocks({ blocks }: { blocks?: LayoutBlock[] | null }) {
  const actionAreas = (blocks ?? []).flatMap((block) =>
    block.blockType === 'actionAreas' ? (block.areas ?? []).map(({ title }) => title) : [],
  )
  return (
    <>
      {(blocks ?? []).map((block, index) => {
        const blockId = `block-${block.id ?? index}`
        return (
          <RenderBlock key={blockId} block={block} blockId={blockId} actionAreas={actionAreas} />
        )
      })}
    </>
  )
}
