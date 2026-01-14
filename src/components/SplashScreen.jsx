// src/components/SplashScreen.js
import React, { useEffect, useState } from "react";
import styled, { keyframes, css } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const fadeOut = keyframes`
  from { opacity: 1; }
  to { opacity: 0; }
`;

const slideUp = keyframes`
  0% { transform: translateY(100%); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
`;

const Wrapper = styled.div`
  position: fixed;
  inset: 0;
  background: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
`;

const WelcomeText = styled.h1`
  font-size: 2rem;
  color: #333;
  opacity: 0;
  animation: ${fadeIn} 2s ease forwards;

  ${({ isClosing }) =>
    isClosing &&
    css`
      animation: ${fadeOut} 1.5s ease forwards;
    `}
`;

const EnterText = styled.p`
  position: absolute;
  bottom: 40px;
  font-size: 1.2rem;
  color: #555;
  animation: ${slideUp} 2s ease forwards;
  animation-delay: 1s;
`;

export default function SplashScreen({ onFinish }) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Enter") {
        setIsClosing(true);
        setTimeout(onFinish, 1500); // чекаємо завершення fadeOut
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [onFinish]);

  return (
    <Wrapper>
      <WelcomeText isClosing={isClosing}>
        Тетяна, раді бачити вас знову
      </WelcomeText>
      <EnterText>натисніть Enter щоб подивитися дз</EnterText>
    </Wrapper>
  );
}
