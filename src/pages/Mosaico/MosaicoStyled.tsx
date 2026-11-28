import styled, { keyframes, css } from "styled-components";


export const Container = styled.div`
  position: relative;
  width: auto;
`;

export const VideoWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  z-index: 1;
  background-color: white;
`;

export const FullScreenVideo = styled.video<{ $isLoaded: boolean }>`
  width: 100%;
  height: 100vh;
  object-fit: cover;
  transition: filter 1s ease, transform 2s ease, opacity 1s ease;
  opacity: 0.7;

  ${({ $isLoaded }) =>
    $isLoaded
      ? `
        filter: blur(0px);
        transform: scale(1);
        opacity: 1;
      `
      : `
        filter: blur(10px);
        transform: scale(1.05);
        opacity: 0.6;
      `}
`;

export const LogoImg = styled.img`
  width: 40vw;

  @media (max-width: 768px) {
    width: 90vw;
  }
`;

export const TitleLogo = styled.div`
  position: relative;
`;

export const TitleOverlayContainer = styled.div`
  position: absolute;
  top: 17%;
  left: 50%;
  width: auto;
  transform: translate(-50%, -50%);
  z-index: 112;
  font-family: "Montserrat";
  color: white;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

export const TextOverlay = styled.div`
  font-size: 1.2rem;
  font-weight: 900;
  color: #000000;
  letter-spacing: 0.6em;
  text-align: center;
  @media (max-width: 768px) {
    
    font-size: 1rem;
    font-weight: 900;
    color: #000000;
    margin-left: 10%;
    letter-spacing: 0.05rem;
    white-space: nowrap;
    text-align: center;
    padding-right: 2.5em;
  }
`;

export const SectionBelowVideo = styled.div`
  height: 170vh; 
  background-color: #c2cfb4; 
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const spin = keyframes`
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
`;

export const LogoImgA = styled.img<{ $isPlaying: boolean; $blur?: boolean }>`
  width: 7vw;
  position: absolute;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 27%;
  transition: filter 0.3s ease;

  ${(props) =>
    props.$isPlaying &&
    css`
      animation: ${spin} 5s linear infinite;
    `}
  ${(props) =>
    props.$blur &&
    css`
      filter: blur(2px);
    `}

  @media (max-width: 768px) {
    width: 15vw;
  }
`;

export const LogoContainer = styled.div`
  position: absolute;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 27%;
  cursor: pointer;

  /* &:hover ${LogoImgA} {
    filter: blur(2px);
  } */
`;
export const PlayPauseIcon = styled.div<{
  $isVisible: boolean;
  isMobileVisible: boolean;
}>`
  opacity: ${(props) => {
    if (!props.isMobileVisible) {
      return props.$isVisible ? 1 : 0;
    }
    return props.$isVisible && props.isMobileVisible ? 1 : 0;
  }};
  transition: opacity ${(props) => (props.isMobileVisible ? "1s" : "0.3s")}
    ease-in-out;
  ${(props) =>
    props.isMobileVisible &&
    props.$isVisible &&
    css`
      animation: ${fadeIn} 1s ease-in-out, ${fadeOut} 1s ease-in-out 1s forwards;
    `}
`;
