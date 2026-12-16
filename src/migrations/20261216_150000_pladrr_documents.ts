import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import type { Page } from '@/payload-types'
import { hasContent } from '@/seed/hasContent'
import { pladrrPage } from '@/seed/pladrr'

// Adds the document gallery to the PLADRR page, just above "Who the meeting is for"
// (16 December 2026). It stays hidden until an editor adds a PDF. A fresh database gets it from
// `pnpm db:seed`.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  if (!(await hasContent(db))) {
    payload.logger.info('pladrr_documents: fresh database, content comes from pnpm db:seed')
    return
  }
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: pladrrPage.slug } },
    limit: 1,
    depth: 0,
    req,
  })
  const page = docs[0] as Page | undefined
  const layout = page?.layout ?? []
  if (!page || layout.some(({ blockType }) => blockType === 'documents')) return

  const position = layout.findIndex(({ blockType }) => blockType === 'comparison')
  if (position === -1) {
    payload.logger.warn('pladrr_documents: no "Who the meeting is for" section, nothing added')
    return
  }
  const gallery = pladrrPage.layout!.find(({ blockType }) => blockType === 'documents')!
  await payload.update({
    collection: 'pages',
    id: page.id,
    data: {
      layout: [...layout.slice(0, position), gallery, ...layout.slice(position)],
      _status: 'published',
    },
    context: { disableRevalidate: true },
    req,
  })
  payload.logger.info('pladrr_documents: document gallery added')
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  payload.logger.info('pladrr_documents down: content left in place')
}
