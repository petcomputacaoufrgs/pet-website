import styled from 'styled-components'
import { devices } from '@/styles/devices'

export const Container = styled.div`
  position: relative;
  cursor: default;
`

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  background: rgba(0, 0, 0, 0.88);
  cursor: zoom-out;
`

export const ModalImage = styled.img`
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  cursor: default;
`

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1.25rem;
  border: 0;
  padding: 0.25rem 0.75rem;
  color: ${(props) => props.theme.colors.white};
  background: transparent;
  font-size: 2.5rem;
  line-height: 1;
  cursor: pointer;
`

export const InfoContainer = styled.header`
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100%;
  padding: 1.5rem;
  pointer-events: none;
`

export const TopBanner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  pointer-events: auto;
`

export const ZoomHint = styled.span`
  position: absolute;
  right: 1.5rem;
  bottom: 1.25rem;
  padding: 0.5rem 0.75rem;
  color: ${(props) => props.theme.colors.white};
  background: rgba(0, 0, 0, 0.45);
  font-size: 0.9rem;
  pointer-events: none;
`

export const Description = styled.p`
  font-size: 1.3rem;
  color: ${(props) => props.theme.colors.white};
  text-align: center;

  @media ${devices.desktopS} {
    font-size: 1.5rem;
  }
`
