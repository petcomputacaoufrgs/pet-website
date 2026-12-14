import { Container, Image, ImgFilter } from './styles'
import { IImgBanner } from './types'
const ImgBanner = ({ src, alt, height, onClick }: IImgBanner) => {
  return (
    <Container
      height={height}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onClick?.()
        }
      }}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? 'Abrir imagem do banner' : undefined}
    >
      <Image src={src} height={height} alt={alt} />
      <ImgFilter></ImgFilter>
    </Container>
  )
}
export default ImgBanner
