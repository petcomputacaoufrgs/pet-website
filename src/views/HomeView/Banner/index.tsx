import { useEffect, useState } from 'react'
import ImgBanner from '@/components/ImgBanner'
import NavBar from '@/components/NavBar'
import Title from '@/components/Title'
import useIsMobile from '@/hooks/isMobile'
import Image from 'next/image'
import bgImg from '../../../images/encontro2026.JPG'
import logoPet from '../../../images/LogoPET.png'
import {
  CloseButton,
  Container,
  Description,
  InfoContainer,
  ModalImage,
  ModalOverlay,
  ZoomHint,
  TopBanner,
} from './styles'
import { IBanner } from './types'

const Banner = ({ title, description, navbar }: IBanner) => {
  const mobile = useIsMobile()
  const [isImageOpen, setIsImageOpen] = useState(false)

  useEffect(() => {
    if (!isImageOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsImageOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isImageOpen])

  return (
    <Container>
      <ImgBanner
        src={bgImg.src}
        alt="PET group"
        height={mobile ? 450 : 628}
        onClick={() => setIsImageOpen(true)}
      />
      <InfoContainer>
        <TopBanner>
          <Image src={logoPet.src} alt="PET logo" height={90} width={90} />
          <NavBar navData={navbar} />
        </TopBanner>
        <div>
          <Title type={'page'} text={title} />
          {description &&
            description.map((paragraph, index) => (
              <Description key={`banner-paragraph-${index}`}>
                {paragraph}
              </Description>
            ))}
        </div>
        <ZoomHint>Clique para aproximar</ZoomHint>
      </InfoContainer>
      {isImageOpen && (
        <ModalOverlay
          role="dialog"
          aria-modal="true"
          aria-label="Imagem do banner em tamanho completo"
          onClick={() => setIsImageOpen(false)}
        >
          <CloseButton
            type="button"
            aria-label="Fechar imagem"
            onClick={() => setIsImageOpen(false)}
          >
            ×
          </CloseButton>
          <ModalImage
            src={bgImg.src}
            alt="PET group"
            onClick={(event) => event.stopPropagation()}
          />
        </ModalOverlay>
      )}
    </Container>
  )
}
export default Banner
