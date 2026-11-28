import styled from "styled-components";

export interface Props {
  height?: string;
}

export const MainContainer = styled.div`
  overflow-x: hidden;
  position: relative;
  overflow-y: hidden;
  height: auto;
`;

export const BodyB = styled.div`
  width: auto;
  margin-top: 15vh;

  @media (max-width: 1224px) {
  }
`;

export const ImageWrapper = styled.div`
  position: absolute;
  top: -5%;
  left: 7rem;
  width: 100%;
  z-index: -1;
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #3b3b3b78;
  border-bottom: 1px solid #3b3b3b78;
  @media (max-width: 1224px) {
    display: block;
    border: none;
  }
`;

export const HomeroFullImgFrame = styled.div`
  position: relative;
  width: 75%;
  height: 80vh;
  overflow: hidden;
  margin-bottom: 8rem;
  z-index: 1;
  @media (max-width: 1224px) {
    width: 100%;
    height: auto;
    margin-bottom: 2rem;
  }
`;

export const GradientOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(to left, rgba(0, 0, 0, 0) 0%, black 100%);
  pointer-events: none;
`;

export const OverlayContainer = styled.div`
  display: flex;
  align-items: center;
  z-index: 1000;
  width: auto;
`;

export const OverlayContent = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  @media (max-width: 1224px) {
    padding-left: 0;
    gap: 4vw;
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const SmallImageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-right: 3vw;
  width: 30%;
  height: 100vh;
  padding-right: 3vw;
  margin-top: -1%;
  border-right: 1px solid #3b3b3b78;
  @media (max-width: 1224px) {
    border-right: none;
    width: 50%;
    gap: 3.5vw;
    height: auto;
  }
  @media (max-width: 768px) {
    width: 100%;
    gap: 3.5vw;
    height: auto;
  }
`;

export const NewTextSection = styled.div`
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  display: flex;
  flex-direction: column;
  z-index: 2; 
`;

export const NewTextContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: auto;
  gap: 1rem;
`;

export const NewTextContainerTitle = styled.h1`
  color: white;
  padding-left: 10vw !important;
  z-index: 300;
  @media (max-width: 768px) {
    text-align: start;
    font-size: 2rem !important ;
  }
`;

export const NewTextContainerTitleText = styled.div`
  width: 100%;
`;

export const NewTextContainerTitleSub = styled.h2`
  color: #ce0000;
  padding-left: 10vw !important;
  @media (max-width: 900px) {
    font-size: 1.8rem !important ;
  }

  @media (max-width: 390px) {
    text-align: start;
    font-size: 1.8rem !important ;
  }
`;

export const NewTextContainerTitleSubAlt = styled(NewTextContainerTitleSub)`
  padding-left: 13vw !important;
`;


export const NewTextContainerText = styled.p`
  color: white;
  width: 45rem;
  padding-left: 15vw !important;
  padding-right: 2vw;
  @media (max-width: 900px) {
    width: 80vw;
    font-size: 1.4rem !important ;
  }
`;

export const LineTitle = styled.h2`
  color: #ffffff;
  padding-left: 10vw !important;
  white-space: nowrap;
`;

export const CardIten = styled.div`
  display: flex;
  flex-direction: row;
  color: white;
  padding-left: 10vw !important;

  padding-right: 2vw;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const DataCardIten = styled.p`
  color: #ce0000;
  font-weight: bolder;
  padding-right: 1rem;
  width: 6rem !important;
  @media (max-width: 768px) {
    width: 16vw !important;
    font-size: 1.4rem !important ;
  }
`;

export const TxtCardIten = styled.p`
  color: white;
  width: 100%;
  @media (max-width: 768px) {
    font-size: 1.4rem !important ;
  }
`;

export const SmallImage = styled.img`
  width: 100%;
  margin-top: 1rem;
`;

export const SmallImageText = styled.h1`
  font-weight: lighter;
  margin-top: 2rem;
  width: 100%;
  color: #ffffffb0;
  text-align: start;
  line-height: 1;
  @media (max-width: 1224px), (max-width: 768px) {
    margin-top: 1rem !important;
  }
`;

export const TextSection = styled.div`
  width: 70%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: -5vh;
  @media (max-width: 1224px) {
    margin-top: 0;
    width: 100%;
    height: auto;
  }
`;

export const TextTitle = styled.h2`
  color: white;
  font-size: 3rem !important;
  font-weight: lighter;
  line-height: 1;
  margin: 0 !important;
  padding: 0 !important;
`;

export const TextContent = styled.p`
  color: white;
  line-height: 1;
  margin: 0 !important;
  padding-right: 7rem !important;
  @media (max-width: 768px) {
    font-size: 1.4rem !important;
  }
`;

export const TextContentA = styled.p`
  color: white;
  line-height: 1;
  margin: 0 !important;
  @media (max-width: 768px) {
    font-size: 1.4rem !important;
  }
`;

export const TextContentDesc = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 10%;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin-bottom: 2rem;
`;

export const Line = styled.div`
  height: 0.5rem; 
  justify-self: stretch; 
  margin-bottom: 1rem; 
`;

export const LineA = styled.div`
  height: 2.5rem; 
  justify-self: stretch; 
  margin-bottom: 1rem; 
`;

export const FlexTemple = styled.div`
  margin-top: 20vh;
  padding-left: 7rem;
  padding-right: 7rem;
  position: relative;
  z-index: 2; 

  @media (max-width: 768px) {
    padding-left: 2rem;
    padding-right: 2rem;
  }
`;

export const FlexTempleCard = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 8vh !important;
`;

export const FlexTempleTitle = styled.h2`
  color: white;
  margin-bottom: 10vh !important;
`;

export const FlexTempleTitleA = styled(FlexTempleTitle)`
  margin-bottom: 0 !important;
`;

export const FlexTempleCardTitle = styled.p`
  font-weight: bolder;
  color: white;
`;

export const FlexTempleCardLInk = styled.a`
  color: white;
  font-size: 1.6rem;

  word-wrap: break-word; 
  @media (max-width: 768px) {
    width: 100%; 
    font-size: 1.3rem !important;
  }
`;

export const ImgCardFlex = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: stretch;
  width: 80vw;
  max-height: 100%; 
  margin-bottom: 10vh;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    width: 100%;
    max-height: 100%;
  }
`;

export const ImgCardFlexTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
  width: 60%;
  flex: 1;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ImgCardFlexTextContainerA = styled(ImgCardFlexTextContainer)`
  height: 100%;
  justify-content: center;
  padding-left: 2rem;
  @media (max-width: 768px) {
    padding-left: 0;
    padding-top: 2rem;
  }
`;

export const ImgCardFlexA = styled(ImgCardFlex)`
  flex-direction: row-reverse;

  @media (max-width: 768px) {
    flex-direction: column-reverse;
    width: 100%;
    max-height: 100%;
  }
`;

export const ImgCardFlexTitle = styled.h1`
  color: white;
  width: 80%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ImgCardFlexTitleA = styled.h1`
  color: white;
  width: 40%;
`;

export const ImgCardFlexSubTitle = styled.p`
  color: white;
  font-weight: bolder;
  font-style: italic;
`;

export const ImgCardFlexSubTitleA = styled(ImgCardFlexSubTitle)`
`;

export const ImgCardFlexImgContainer = styled.div`
  height: auto;
  width: 40%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ImgCardFlexImgContainerB = styled.div<{ width?: string, widthAlt?: string }>`
  height: auto;
  width: ${({ width }) => width || "20%"};
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  @media (max-width: 768px) {
    width: ${({ widthAlt }) => widthAlt || "100%"};
  }
`;

export const ImgCardFlexImgContainerA = styled(ImgCardFlexImgContainer)`
  width: 60%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ImgCardFlexImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const ImgA = styled.img`
  width: 1.5rem;
  height: auto;
  object-fit: cover;
  object-position: center;
  margin-bottom: 1rem;
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

export const ImgContainer = styled.div`
  background-color: #d9d9d967;
  height: auto;
  width: 15vw;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    width: 60vw;
  }
`;

export const ImgContainerA = styled(ImgContainer)`
  width: 27vw;

  @media (max-width: 768px) {
    width: 90%;
  }
`;

export const ImgBig = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain; 
  object-position: center;
`;

export const ImgBigContainer = styled.div`
  height: 120vh;
  width: 100%;
  display: flex;
  justify-content: start;
  align-items: start;
  overflow: hidden;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    height: auto;
  }
`;

export const SecaoApresentacao = styled.div`
  width: auto;
  height: auto;
  position: relative;
  margin-top: 15vh;
  margin-bottom: 5vh;
  padding-left: 7rem;
  @media (max-width: 1224px) {
    padding: 0 2rem;
  }
`;

export const ImgStyled = styled.img<{ isMobile: boolean }>`
  width: 100%;
  height: 80vh;
  object-fit: cover;
  object-position: 50% 30%;
  opacity: 0.2;
  z-index: 1;
  ${(props) =>
    props.isMobile &&
    `
    opacity: 0.1;
    object-position: right center;
  `}
`;
