import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { getHome } from '@/content/home'
import { getSite, logo } from '@/content/site'
import type { Locale } from '@/i18n/config'
import { ogImageSize } from '@/lib/page-meta'

/**
 * The share images: the steel desk with either the red ID card or a taped
 * project print on it.
 *
 * Satori has no access to next/font and cannot parse variable fonts, so the
 * card reads static WOFF files: DM Sans 700 and Caveat 700, latin subset,
 * from the Fontsource packages (@fontsource/dm-sans and @fontsource/caveat
 * 5.3.0). Both SIL Open Font License 1.1; see src/app/fonts/og/OFL-*.txt.
 */
const fontDir = join(process.cwd(), 'src', 'app', 'fonts', 'og')

// Satori cannot read CSS variables, so the colours are literal copies of the
// light tokens.
const STEEL = '#D6DDE4'
const INK = '#17202A'
const MUTED = '#485461'
const CRIMSON = '#A8141C'
const CRIMSON_DARK = '#7A0E14'
const GOLD = '#E3A92B'

/** A file under public/ as a data URI, or undefined when it isn't there. */
async function publicImage(path?: string): Promise<string | undefined> {
  if (!path) return undefined
  try {
    const data = await readFile(join(process.cwd(), 'public', ...path.split('/').filter(Boolean)))
    return `data:image/jpeg;base64,${data.toString('base64')}`
  } catch {
    return undefined
  }
}

/** A small copy of the ID card on Home (StaticCard.tsx), hanging from its strap. */
function IdCard({ locale, photo }: { locale: Locale; photo?: string }) {
  const { card } = getHome(locale)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'rotate(-3deg)', marginTop: -30 }}>
      <div style={{ display: 'flex', width: 22, height: 120, background: CRIMSON, borderLeft: `4px solid ${GOLD}`, borderRight: `4px solid ${GOLD}` }} />
      <div style={{ display: 'flex', width: 46, height: 26, borderRadius: 6, background: '#1E1C1A' }} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: 294,
          height: 414,
          marginTop: 8,
          borderRadius: 17,
          overflow: 'hidden',
          background: CRIMSON,
          color: '#FFFFFF',
          boxShadow: '0 22px 42px rgba(23, 32, 42, 0.25)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', height: 62, paddingBottom: 13, fontSize: 19, letterSpacing: '0.1em' }}>
          {card.name}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: 254, height: 246, margin: '0 20px', borderRadius: 8, overflow: 'hidden', background: '#C2CCD6', color: CRIMSON, fontFamily: 'Caveat', fontSize: 150 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {photo ? <img src={photo} alt="" width={254} height={246} style={{ objectFit: 'cover' }} /> : 'C'}
        </div>
        <div style={{ display: 'flex', padding: '14px 22px 0', fontSize: 21 }}>{card.role}</div>
        <div style={{ display: 'flex', padding: '2px 22px 0', fontSize: 17, color: '#F3E4E0' }}>{card.location}</div>
        <div style={{ display: 'flex', position: 'absolute', left: 0, right: 0, bottom: 0, height: 14, background: CRIMSON_DARK }} />
      </div>
    </div>
  )
}

/** A project screenshot, taped down like the prints on Work. */
function Print({ image }: { image: string }) {
  return (
    <div style={{ display: 'flex', padding: 14, paddingBottom: 20, background: '#FFFFFF', transform: 'rotate(2deg)', boxShadow: '0 20px 40px rgba(23, 32, 42, 0.18)' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt="" width={500} height={250} style={{ objectFit: 'cover' }} />
      <div style={{ display: 'flex', position: 'absolute', left: 170, top: -18, width: 160, height: 36, background: 'rgba(227, 169, 43, 0.7)', transform: 'rotate(-3deg)' }} />
    </div>
  )
}

export async function shareCard({
  locale,
  heading,
  line,
  photo,
  print,
}: {
  locale: Locale
  heading: string
  line: string
  /** Paths under public/. A `print` replaces the ID card. */
  photo?: string
  print?: string
}) {
  const [dmSans, caveat, photoData, printData] = await Promise.all([
    readFile(join(fontDir, 'dm-sans-latin-700-normal.woff')),
    readFile(join(fontDir, 'caveat-latin-700-normal.woff')),
    publicImage(photo),
    publicImage(print),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: printData ? 'center' : 'flex-start',
          background: STEEL,
          color: INK,
          padding: printData ? '0 56px 0 64px' : '0 96px 0 72px',
          fontFamily: 'DM Sans',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: printData ? 500 : 640,
            height: '100%',
            padding: '56px 0 64px',
          }}
        >
          <div style={{ display: 'flex', fontFamily: 'Caveat', fontSize: 84, lineHeight: 1, color: CRIMSON }}>{logo}</div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: printData ? 58 : 76, lineHeight: 1.08, letterSpacing: '-0.015em' }}>{heading}</div>
            <div style={{ display: 'flex', marginTop: 22, fontSize: 32, lineHeight: 1.35, color: MUTED }}>{line}</div>
          </div>
        </div>
        {printData ? <Print image={printData} /> : <IdCard locale={locale} photo={photoData} />}
      </div>
    ),
    {
      ...ogImageSize,
      fonts: [
        { name: 'DM Sans', data: dmSans, weight: 700, style: 'normal' },
        { name: 'Caveat', data: caveat, weight: 700, style: 'normal' },
      ],
    }
  )
}

/** Alt text for the main card. */
export function shareCardAlt(locale: Locale): string {
  const { site } = getSite(locale)
  return `${site.name}, ${site.role}`
}
