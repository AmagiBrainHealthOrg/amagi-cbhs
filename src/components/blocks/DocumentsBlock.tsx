import { Download, FileText } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

import { Section } from '@/components/Section'
import { fileSize } from '@/utils/fileSize'

import type { BlockProps } from './types'

export function DocumentsBlock({ block, blockId }: BlockProps<'documents'>) {
  const documents = (block.items ?? []).flatMap(({ file, cover, ...item }) =>
    file && typeof file === 'object' && file.url
      ? [
          {
            ...item,
            url: file.url,
            filename: file.filename ?? '',
            details: ['PDF', fileSize(file.filesize)].filter(Boolean).join(' · '),
            cover: cover && typeof cover === 'object' && cover.url ? cover : undefined,
          },
        ]
      : [],
  )
  if (documents.length === 0) return null

  // Plain links: next/link would prefetch the files.
  const tracking = { 'data-journey': 'awareness', 'data-destination-type': 'internal' }
  return (
    <Section {...block} blockId={blockId} className="v1-reveal">
      <ul className="v1-documents">
        {documents.map(({ id, title, description, url, filename, details, cover }, index) => (
          <li key={id ?? index}>
            <div className="v1-document-cover">
              {cover ? (
                <Image
                  src={cover.url!}
                  alt=""
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 400px"
                />
              ) : (
                <FileText aria-hidden="true" />
              )}
            </div>
            <div className="v1-document-text">
              <h3>{title}</h3>
              <p className="v1-document-details">{details}</p>
              {description && <p>{description}</p>}
              <div className="v1-document-actions">
                <a
                  href={url}
                  download={filename}
                  className="button button-outline"
                  data-action="download-document"
                  {...tracking}
                >
                  <Download aria-hidden="true" />
                  Download<span className="v1-sr-only"> {title}</span>
                </a>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener"
                  className="v1-text-link"
                  data-action="view-document"
                  {...tracking}
                >
                  View<span className="v1-sr-only"> {title} (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
