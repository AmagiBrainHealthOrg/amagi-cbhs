import type { Block } from 'payload'

import { sectionFields } from '@/fields/section'

export const Documents: Block = {
  slug: 'documents',
  interfaceName: 'DocumentsBlock',
  labels: { singular: 'Document gallery', plural: 'Document galleries' },
  fields: [
    ...sectionFields,
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Document', plural: 'Documents' },
      admin: {
        description:
          'PDFs people can view or download, shown as cards in this order. The section stays hidden until it has one.',
      },
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'textarea', admin: { description: 'Optional.' } },
        {
          name: 'file',
          label: 'PDF',
          type: 'upload',
          relationTo: 'media',
          required: true,
          filterOptions: { mimeType: { equals: 'application/pdf' } },
          admin: { description: 'PDF files only. Keep each one under 20 MB.' },
        },
        {
          name: 'cover',
          label: 'Cover image',
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { contains: 'image/' } },
          admin: {
            description:
              'Optional. A picture for the card, such as the first page. Without one the card shows a document icon.',
          },
        },
      ],
    },
  ],
}
