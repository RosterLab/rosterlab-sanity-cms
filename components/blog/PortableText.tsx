import React from 'react'
import { PortableText as BasePortableText } from '@portabletext/react'
import Image from 'next/image'
import { urlFor } from '@/sanity/lib/client'
import { canonicalArticleHref } from '@/lib/posts/article-redirects'
import RosteringSoftwareTable, { rosteringSoftwareTableImages } from './RosteringSoftwareTable'
import BuyersChecklist from './BuyersChecklist'
import { RosteringAutomationTable } from './RosteringAutomationTables'
import { withRosteringAutomationTables } from '@/lib/posts/rostering-automation-tables'
import { withInteractiveChecklist } from '@/lib/posts/interactive-checklist'

const components = {
  block: {
    h1: ({ children, value }: any) => {
      const text = Array.isArray(children) ? children.join('') : children
      const id = value?._key || (typeof text === 'string' ? text.toLowerCase().replace(/\s+/g, '-') : '')
      return (
        <h1 id={id} className="text-4xl font-bold mb-6 mt-8 text-neutral-900 scroll-mt-24">{children}</h1>
      )
    },
    h2: ({ children, value }: any) => {
      const text = Array.isArray(children) ? children.join('') : children
      const textString = typeof text === 'string' ? text : ''
      const id = value?._key || (textString.toLowerCase().replace(/\s+/g, '-') || '')
      
      // Debug: Log H2 rendering
      console.log('[PortableText] Rendering H2:', {
        children: children,
        text: text,
        textString: textString,
        id: id,
        value: value,
        hasEmptyText: !textString || textString.trim() === ''
      })
      
      return (
        <h2 id={id} className="text-3xl font-bold mb-4 mt-8 text-neutral-900 scroll-mt-24">{children}</h2>
      )
    },
    h3: ({ children, value }: any) => {
      const text = Array.isArray(children) ? children.join('') : children
      const id = value?._key || (typeof text === 'string' ? text.toLowerCase().replace(/\s+/g, '-') : '')
      return (
        <h3 id={id} className="text-2xl font-bold mb-3 mt-6 text-neutral-900 scroll-mt-24">{children}</h3>
      )
    },
    h4: ({ children, value }: any) => {
      const text = Array.isArray(children) ? children.join('') : children
      const id = value?._key || (typeof text === 'string' ? text.toLowerCase().replace(/\s+/g, '-') : '')
      return (
        <h4 id={id} className="text-xl font-bold mb-2 mt-4 text-neutral-900 scroll-mt-24">{children}</h4>
      )
    },
    normal: ({ children, value }: any) => (
      <p className={['8a6bf4d70fdc', '25f9ced36753'].includes(value?._key)
        ? '-mt-4 mb-8 text-center text-sm text-neutral-500 leading-relaxed'
        : 'mb-4 text-neutral-700 leading-relaxed'}>{children}</p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-primary-500 pl-6 py-2 mb-4 italic text-neutral-600 bg-neutral-50 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-outside mb-4 space-y-2 text-neutral-700 ml-8">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-outside mb-4 space-y-2 text-neutral-700 ml-8">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li className="pl-2">{children}</li>,
    number: ({ children }: any) => <li className="pl-2">{children}</li>,
  },
  marks: {
    usPreserve: ({ children }: any) => <>{children}</>,
    strong: ({ children }: any) => (
      <strong className="font-semibold text-neutral-900">{children}</strong>
    ),
    em: ({ children }: any) => (
      <em className="italic">{children}</em>
    ),
    code: ({ children }: any) => (
      <code className="bg-neutral-100 text-neutral-800 px-1 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    link: ({ value, children }: any) => {
      const target = value?.blank ? '_blank' : undefined
      return (
        <a
          href={canonicalArticleHref(value?.href)}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          className="text-primary-600 hover:text-primary-800 underline"
        >
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({ value }: any) => {
      if (!value?.asset?._ref) {
        return null
      }

      // Article images render at up to 720 CSS pixels, so a 1440px source
      // covers 2x displays. Keep the original available through the zoom link.
      const dimensions = value.asset._ref.match(/-(\d+)x(\d+)-/)
      const crop = value.crop
      const width = dimensions
        ? Math.max(1, Math.round(Number(dimensions[1]) * (1 - (crop?.left || 0) - (crop?.right || 0))))
        : 800
      const height = dimensions
        ? Math.max(1, Math.round(Number(dimensions[2]) * (1 - (crop?.top || 0) - (crop?.bottom || 0))))
        : 400
      const src = urlFor(value).url()
      const displaySrc = urlFor(value)
        .width(Math.min(width, 1440))
        .fit('max')
        .auto('format')
        .url()
      
      return (
        <div className="my-8">
          <a href={src} target="_blank" rel="noopener noreferrer" title="Open image at full size">
            <Image
              src={displaySrc}
              alt={value.alt || 'Blog image'}
              width={width}
              height={height}
              sizes="(min-width: 1536px) 640px, (min-width: 1280px) 580px, (min-width: 1024px) 450px, (min-width: 768px) 720px, (min-width: 640px) 592px, calc(100vw - 32px)"
              quality={80}
              className="rounded-lg shadow-md w-full h-auto cursor-zoom-in"
            />
          </a>
        </div>
      )
    },
    youtube: ({ value }: any) => {
      const { url } = value
      if (!url) return null
      
      const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1]
      if (!videoId) return null
      
      return (
        <div className="my-8">
          <div className="relative aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video"
              className="absolute inset-0 w-full h-full rounded-lg"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )
    },
  },
}

interface PortableTextProps {
  value: any
  isUS?: boolean
  articleSlug?: string
}

export default function PortableText({ value, isUS = false, articleSlug }: PortableTextProps) {
  const body = articleSlug === 'the-six-levels-of-rostering-automation' && Array.isArray(value)
    ? withRosteringAutomationTables(value)
    : withInteractiveChecklist(value)
  return <BasePortableText value={body} components={{
    ...components,
    types: {
      ...components.types,
      autonomousDrivingIllustration: () => (
        <figure className="my-6">
          <Image
            src="/images/blog/six-levels-of-autonomous-driving.webp"
            alt="Six examples of driving automation: manual driving, lane-departure warning, cruise control, automated driving, AI-assisted decisions, and fully autonomous driving."
            width={1670}
            height={942}
            sizes="(max-width: 768px) 100vw, 720px"
            className="h-auto w-full rounded-xl"
            unoptimized
          />
        </figure>
      ),
      rosteringAutomationTable: ({ value }) => <RosteringAutomationTable kind={value.kind} isUS={isUS} />,
      buyersChecklist: ({ value }: any) => <BuyersChecklist intro={value.intro} groups={value.groups} />,
      image: (props: any) => rosteringSoftwareTableImages.has(props.value?.asset?._ref)
        ? <RosteringSoftwareTable isUS={isUS} />
        : components.types.image(props),
    },
  }} />
}
