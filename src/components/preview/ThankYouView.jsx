import { useMemo } from 'react'
import { Lottie } from 'lottie-react'
import { useSurvey } from '../../context/SurveyContext'
import { marginCss, textCss } from '../../utils/styleHelpers'
import PreviewButton from './PreviewButton'

export default function ThankYouView({ onClose, onRestart }) {
  const { state } = useSurvey()
  const { thankYou } = state.content
  const ty = state.styles.thankYou
  const media = thankYou.media

  // Lottie can modify the data it receives, so give it a copy
  const lottieData = useMemo(
    () => (media?.type === 'lottie' ? structuredClone(media.data) : null),
    [media]
  )

  const handleCta = () => {
    if (thankYou.redirectType === 'close') onClose()
    if (thankYou.redirectType === 'next') onRestart() // mock: "next survey"
    if (thankYou.redirectType === 'url' && thankYou.redirectUrl.trim()) {
      const url = /^https?:\/\//.test(thankYou.redirectUrl)
        ? thankYou.redirectUrl
        : `https://${thankYou.redirectUrl}`
      window.open(url, '_blank', 'noopener')
    }
  }

  return (
    <div>
      {media && (
        <div style={{ display: 'flex', justifyContent: 'center', ...marginCss(ty.image.margin) }}>
          {media.type === 'image' ? (
            <img
              src={media.url}
              alt=""
              style={{
                width: ty.image.width,
                height: ty.image.height,
                maxWidth: '100%',
                objectFit: 'contain',
              }}
            />
          ) : (
            <div style={{ width: ty.image.width, height: ty.image.height, maxWidth: '100%' }}>
              <Lottie animationData={lottieData} loop style={{ width: '100%', height: '100%' }} />
            </div>
          )}
        </div>
      )}

      <h2 style={textCss(ty.title)}>{thankYou.title}</h2>
      <p style={textCss(ty.subtitle)}>{thankYou.subtitle}</p>

      <PreviewButton style={ty.button} onClick={handleCta}>
        {thankYou.ctaText}
      </PreviewButton>
    </div>
  )
}