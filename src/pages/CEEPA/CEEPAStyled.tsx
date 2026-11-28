import PlaceIcon from "@mui/icons-material/Place";
import styled from "styled-components";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";

export const Container = styled.div`
  background: #e4ebdd;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: auto;
  overflow: hidden;
  width: 100%;
`;

interface Props {
  src?: string;
}


export const Body = styled.div`
  height: auto;
  width: 100vw;

  display: flex;
  flex-direction: column;
  z-index: 10;
`;

export const BodyListCardContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 10vh;
  @media (max-width: 1224px) {
    margin-top: 0;
  }
`;

export const BodyListCard = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

export const Card = styled.div`
  width: 50vw;
  height: 17vh;
  margin-bottom: 20vh;
  color: #000000;
  border-radius: 10px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: start;
  @media (max-width: 1224px) {
    width: 90vw;
    height: auto;
  }
`;

export const CardTitleContainer = styled.div``;

export const TitleCard = styled.h1`
  font-weight: bolder;
`;

export const SUbText = styled.p``;

export const CardContent = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: start;
  align-items: center;
  margin-top: 1.5rem;
  width: 100%;

  @media (max-width: 1224px) {
    margin-top: 2rem;
  }
  @media (max-width: 768px) {
    margin-top: 2rem;
    align-items: start;
    flex-direction: column;
  }
`;

export const CardIcon = styled.div`
  margin-right: 2rem;

  @media (max-width: 1224px) {
    margin-bottom: 2rem;
  }
`;

export const CardIconImg = styled.img`
  height: 5rem;
`;

export const CardText = styled.div`
  margin-left: 1rem;
  width: 100% !important;
`;


export const Galeria = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  width: 70%; 
  margin: 0 auto; 
  padding: 2rem 0; 
  background-color: #e4ebdd;
  margin-bottom: 5rem;

  @media (max-width: 1224px) {
    width: 85%; 
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }

  @media (min-width: 1600px) {
    max-width: 1200px; 
  }
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
  aspect-ratio: 1/1; 

  &:hover {
    transform: scale(1.03);
    z-index: 2;
  }

  @media (max-width: 768px) {
    aspect-ratio: 16/9; 
  }
`;

export const ImgContainer = styled.div`
  position: relative;
  overflow: hidden;

  &:hover {
    img {
      transform: scale(1.05);
    }
  }
`;

export const VideoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 1rem;
  margin-bottom: 2rem;
  padding: 0 1rem;
  z-index: 99;
`;

export const VideoContainerAlt = styled(VideoContainer)`
  width: 100%;
`;

export const VideoGrid = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
`;

export const VideoCard = styled.div`
  flex: 0 1 calc(45% - 1rem); 
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
  &:hover {
    transform: scale(1.03);
  }

  @media (max-width: 720px) {
    flex: 0 1 100%; 
  }
`;

export const VideoCardAlt = styled(VideoCard)`
  flex: 0 1 90%;
  padding-left: 3rem;
  padding-right: 3rem;
  
  @media (max-width: 900px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const VideoThumbnail = styled.div`
  height: 30rem;
  width: 100%;
  @media (max-width: 900px) {
    height: 15rem;
  }
  @media (max-width: 720px) {
    height: 15rem;
  }
`;

export const VideoThumbnailAlt = styled.div`
  height: 30rem;
  width: 50%;
  @media (max-width: 900px) {
    width: 100%;
    height: 20rem;
  }
  @media (max-width: 720px) {
    height: 18rem;
  }
`;

export const VideoCardTitle = styled.div`
  padding-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #000000;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  color: white;
  font-size: 2.5rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.8;
  }
`;

export const InicialSecao = styled.section`
  width: 100%;
  min-height: 100vh;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem 0;
  box-sizing: border-box;

  @media (max-width: 600px) {
    padding: 1rem 0;
  }
`;

export const CardImgFremeProjetoA = styled.div`
  width: 100%;
  max-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    max-width: 10rem;
    height: auto;
    display: block;
  }

  @media (max-width: 600px) {
    max-width: 180px;
  }
`;

export const CardImgProjetoA = styled.img<Props>`
  height: 100%; 
  width: 100%; 
  object-fit: cover; 
  object-position: center; 
`;

export const CardImgProjetoB = styled.img<Props>`
  height: 100%; 
  width: 100%; 
  object-fit: cover; 
  object-position: center; 
  z-index: 0;
`;

export const TitleSectio = styled.h1`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: end;
  position: relative;
`;

export const TitleInicial = styled.h1`
  font-size: 10rem !important;
  margin-top: 5vh;
  color: #000000;

  @media (max-width: 1224px) {
    font-size: 6rem !important;
  }
`;

export const TextoSubInicial = styled.p`
  color: #000000;
  text-align: center;
  margin: 0 2rem !important;
`;

export const TextoSubInicialContainer = styled.div`
  font-size: 1.4rem !important;
  color: #988041;
  font-style: italic;
  display: flex;
  flex-direction: row;
  margin: 0 2rem !important;
`;

export const TextoSubInicialA = styled.p`
  font-size: 1.4rem !important;
  color: #988041;
  font-style: italic;
  display: flex;
  flex-direction: row;
  text-align: center;
`;

export const PlaceIconA = styled(PlaceIcon)`
  color: #988041;
`;

export const TextImgCardMain = styled.div`
  width: 100%;
  min-height: 70vh;
  display: flex;
  padding-left: 7rem;
  padding-right: 7rem;
  justify-content: end;
  align-items: center;
  margin-bottom: 25vh;
  margin-top: 1rem;
`;

export const TextImgCard = styled.div`
  position: relative; 
  width: 96%;
  height: 97%;
  padding-right: 3%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: row;
  z-index: 0;

  @media (max-width: 1224px) {
    flex-direction: column-reverse;
  }

  
  &::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 98%;
    border-top: 2px solid #c6baaf;
    z-index: 0;
  }

  @media (min-width: 768px) {
    &::before {
      content: "";
      position: absolute;
      bottom: 0;
      right: 0;
      width: 70%;
      border-bottom: 2px solid #c6baaf;
      z-index: 0;

      @media (max-width: 1224px) {
        width: 100%;
      }
    }
  }
`;

export const ImgCard = styled.div`
  position: relative; 
  height: 99%;
  width: 88%;

  
  
  &::before {
    content: "";
    position: absolute; 
    left: 0;
    top: -100px; 
    height: 140%; 
    width: 2px;
    background: #c6baaf;
    z-index: 0; 
  }

  
  &::after {
    content: "";
    position: absolute; 
    right: 0;
    top: -60px; 
    height: 120vh; 

    width: 2px;
    background: #c6baaf;
    z-index: 0; 
  }
`;

export const TextCard = styled.p`
  width: 70%;
  font-size: 1.4rem !important;
  padding-left: 10rem !important;
  padding-right: 4rem !important;
  padding-bottom: 2rem !important;
  padding-top: 1rem !important;

  @media (max-width: 1224px) {
    padding-left: 2rem !important;
    padding-right: 5rem !important;
  }
`;

export const StyledListItem = styled.p`
  list-style: none; 
  position: relative;
  padding-left: 1.2em;
  padding-right: 2rem;
  &::before {
    content: "•";
    position: absolute;
    left: 0;
    top: 0;
  }
`;

export const MainTitleContainer = styled.div`
  width: 100%;
`;

export const MainTitle = styled.h1`
  padding-left: 3rem;
  padding-right: 3rem;
  
  @media (max-width: 900px) {
    padding-left: 1rem;
    padding-right: 1rem;
  }
`;

export const OrganisationCard = styled.ul`
  width: 100%;
  text-align: left;
  padding-left: 5rem;
  padding-bottom: 3rem;

  @media (max-width: 1224px) {
    width: 85%;
  }

  @media (max-width: 768px) {
    padding-left: 2rem;
  }
`;

export const LinhaHorizontal = styled.div`
  width: 90%;
  height: 2px;
  background-color: #c6baaf;
  margin: 1rem 0;
  margin-bottom: 5rem;
`;

export const CreditosTitle = styled.h2``;
export const CreditosList = styled.ul``;
export const CreditosItem = styled.li`
  font-size: 1.2rem;
`;

export const CreditosContainer = styled.div`
  background-color: #b8c5aa;
  display: flex;
  flex-direction: column;
  height: auto;
  padding-top: 5vh;
  padding: 80px;
  position: relative;

  @media (max-width: 768px) {
    padding: 20px !important;
  }
`;

export const Organizacao = styled.div`
  display: flex;
  flex-direction: row;
  align-items: start;
  width: 100%;
  @media (max-width: 1224px) {
    align-items: center;
    flex-direction: column-reverse;
  }
`;

export const OrganizacaoCard = styled.div`
  width: 100%;
`;
