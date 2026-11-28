import { Button, ButtonBase } from "@mui/material";
import styled from "styled-components";

interface Props {
  height?: string;
  InvertCard?: boolean;
}

export const MainContainer = styled.div`
  background: #000000;
  overflow-x: hidden;
  position: relative;
  overflow-y: hidden;
  margin-top: 5rem;
  padding-bottom: 5rem;
`;

export const Body = styled.div`
  width: auto;
  height: auto;
  padding-top: 5rem;
`;

export const ContainerSubA = styled.div`
  width: auto;
  height: auto;
  display: flex;
  margin-bottom: 0;
  align-items: start;
  flex-direction: row;
  justify-content: center;
  padding-left: 3rem;

  @media (max-width: 900px) {
    width: 100%;
    flex-direction: column;
  }
`;

export const ContainerLeftA = styled.div`
  width: 30%;
  display: flex;
  justify-content: center;

  @media (max-width: 900px) {
    width: 80%;
    padding-bottom: 3rem;
    flex-direction: column;
  }
`;

export const TitleA = styled.h1`
  line-height: 1;
  margin: 0 !important;
  padding: 0 !important;
`;

export const TextoAContiner = styled.div`
  height: 100% !important;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
`;

export const TextoA = styled.p`
  line-height: 1;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const ContainerRightA = styled.div`
  width: 70%;
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: start;
  text-align: start;
  margin-bottom: 5rem;
  padding-left: 3rem;
  padding-right: 3rem;

  @media (max-width: 900px) {
    padding-left: 0;
  }
`;

export const ImgFoto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ButtonB = styled(ButtonBase)`
  margin-top: 2rem !important;
  background-color: #253529 !important;
  color: #c2cfb4 !important;
  border-radius: 30px !important;
  padding: 1rem 2rem !important;
  font-weight: bold !important;
  font-size: 1.2rem;
  font-family: "Arsenal", sans-serif !important;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: white;
  font-size: 2rem;
  cursor: pointer;
  z-index: 101;
  border-radius: 50%;
  background-color: #2b2b2b;
  width: 3rem;
  height: 3rem;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: auto;
  gap: 12px;
  width: 100%;
  margin: 1rem 0;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const GalleryItem = styled.div`
  display: flex;
  margin: 0.5rem 0.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  overflow: hidden;

  transform: scale(1);
  transition: transform 0.3s ease-in-out;
  z-index: 90;

  &:hover {
    z-index: 99;
    cursor: pointer;
    transform: scale(1.01);
  }
`;

export const GalleryImg = styled.img`
  max-width: 100%;
  max-height: 100%;

  object-fit: contain;
`;
