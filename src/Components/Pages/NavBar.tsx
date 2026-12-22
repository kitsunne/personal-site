import React, { useState } from "react";
import styled from "styled-components";
import { Link, Route, Routes } from "react-router-dom";
import { HiMenu } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import Blog from "./Blog";
import Portfolio from "./Portfolio";
import QA from "./QA";
import Home from "../Home";
import { FaGithub, FaLinkedin, FaStarOfLife } from "react-icons/fa";
import { SiGmail, SiArtstation } from "react-icons/si";

const Brand = () => (
  <>
    <FaStarOfLife /> KITSUNNE
  </>
);

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const handleMenuOpen = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <MobileHeader>
        <Logo>
          <Brand />
        </Logo>
        <Menu onClick={handleMenuOpen}>
          {!isMenuOpen ? <HiMenu /> : <IoMdClose />}
        </Menu>
      </MobileHeader>
      <NavbarWrapper isMenuOpen={isMenuOpen}>
        <Logo>
          <Brand />
        </Logo>
        <LinksContainer>
          <StyledLink to="/" onClick={handleMenuOpen}>
            <span>&#x3c;</span>About
            <span>/&#x3e;</span>
          </StyledLink>
          <StyledLink to="/qa" onClick={handleMenuOpen}>
            <span>&#x3c;</span>QA<span>/&#x3e;</span>
          </StyledLink>
          <StyledLink to="/portfolio" onClick={handleMenuOpen}>
            <span>&#x3c;</span>Portfolio<span>/&#x3e;</span>
          </StyledLink>
          <StyledLink to="/blog" onClick={handleMenuOpen}>
            <span>&#x3c;</span>Blog<span>/&#x3e;</span>
          </StyledLink>

          <CvLink href="/CV.pdf" target="_blank">
            <span>&#x3c;</span>CV<span>/&#x3e;</span>
          </CvLink>
        </LinksContainer>
        <SocialIcons>
          <SocialLinks href="https://github.com/kitsunne" target="_blank">
            <FaGithub />
          </SocialLinks>
          <SocialLinks href="https://www.linkedin.com/in/daria-kiseliova/" target="_blank">
            <FaLinkedin />
          </SocialLinks>
          <SocialLinks href="https://www.artstation.com/kitsunne" target="_blank">
            <SiArtstation />
          </SocialLinks>
          <SocialLinks href="mailto:dariakiseliova312@gmail.com" target="_blank">
            <SiGmail />
          </SocialLinks>
        </SocialIcons>
      </NavbarWrapper>

      <Routes>
        <Route path="/" element={<Home />} ></Route>
        <Route path="/qa" element={<QA />}></Route>
        <Route path="/portfolio" element={<Portfolio />}></Route>
        <Route path="/blog" element={<Blog />}></Route>
      </Routes>
    </>
  );
};

const MobileHeader = styled.div`
  display: none;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 52px;
    padding: 0 16px;
    background: rgba(17, 17, 27, 0.75);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(91, 92, 102, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
    z-index: 1002;
  }
  @media screen and (max-width: 480px) {
    padding: 0 12px;
    height: 48px;
  }
`;

const Menu = styled.div`
  display: none;
  color: white;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    cursor: pointer;
    padding: 4px;
  }
`;

const NavbarWrapper = styled.div <{ isMenuOpen: boolean }>`
  font-size: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  padding: 5px 160px;
  background: rgba(17, 17, 27, 0.75);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(91, 92, 102, 0.3);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
  z-index: 1000;
  @media screen and (max-width: 1920px) {
      font-size: 30px;
  }
  @media screen and (max-width: 1440px) {
    padding: 5px 70px;
    font-size: 22px;
  }
  @media screen and (max-width: 1100px) {
    padding: 12px 30px;
    font-size: 18px;
  }
  @media screen and (max-width: 768px) {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: auto;
    padding: 62px 12px 22px;
    font-size: 15px;
    > h1 {
      display: none;
    }
    position: fixed;
    top: 0;
    left: 0;
    box-shadow: 5px 5px 20px;
    transition: all 0.3s ease;
    ${(props) =>
    props.isMenuOpen
      ? `
      background: rgba(17, 17, 27, 0.88);
      opacity: 1;
      position: fixed;
      top: 0;
      left: 0;
      transition: all 0.3s ease;
      z-index: 1000;
    `
      : `
    opacity: 0;
    pointer-events: none;
    top: -100%;
    `}
  }
  @media screen and (max-width: 480px) {
    padding: 58px 10px 18px;
  }
`;
const Logo = styled.h1`
  font-size: 30px;
  letter-spacing: 1px;
  color: #e1e3ef;
  cursor: pointer;
  margin: 0;
  flex: 0 0 auto;

  svg {
    color: #4bb49d;
    width: 15px;
  }
  @media screen and (max-width: 1920px) {
      font-size: 32px;
  }
  @media screen and (max-width: 1440px) {
    font-size: 25px;
  }
  @media screen and (max-width: 1100px) {
    font-size: 22px;
  }
  @media screen and (max-width: 768px) {
    font-size: 22px;
    letter-spacing: 1px;
    svg {
      width: 13px;
    }
  }
  @media screen and (max-width: 350px) {
    font-size: 19px;
    svg {
      width: 12px;
    }
  }
`;
const LinksContainer = styled.div`
  display: block;
  @media screen and (max-width: 1440px) {
    display: flex;
    flex: 1 1 auto;
    justify-content: center;
    align-items: center;
    min-width: 0;
    white-space: nowrap;
  }
  @media screen and (max-width: 768px) {
    display: flex;
    flex-direction: column;
    text-align: center;
    align-items: center;
    padding: 4px 0 10px;
    gap: 8px;
    white-space: normal;
  }
`;

const StyledLink = styled(Link)`
  margin: 0 20px;
  transition: all 0.2s ease-in-out;
  position: relative;
  color: #5b5c66;
  font-weight: lighter;
  text-decoration: none;
  font-size: 1.1rem;
  letter-spacing: 5px;
  border-radius: 4px;
  padding: 5px;
  font-size: 18px;
  span {
    font-size: 18px;
    font-weight: bold;
    color: #c863be;
  }

  &:hover {
    color: white;
    transition: all 0.3s linear;
    span {
      color: #c863be;
    }
  }
  @media screen and (max-width: 1440px) {
    margin: 0 10px;
    letter-spacing: 2px;
    font-size: 16px;
    span {
      font-size: 16px;
    }
  }
  @media screen and (max-width: 1100px) {
    margin: 0 7px;
    letter-spacing: 1px;
    font-size: 15px;
    span {
      font-size: 15px;
    }
  }
  @media screen and (max-width: 768px) {
    margin: 0;
    letter-spacing: 2px;
    font-size: 17px;
    line-height: 1.4;
    span {
      font-size: 17px;
    }
  }
  @media screen and (max-width: 320px) {
    font-size: 15px;
    letter-spacing: 1px;
    span {
      font-size: 15px;
    }
  }
`;

const SocialIcons = styled.ul`
  display: flex;
  list-style: none;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  padding: 0;
  margin: 0;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #5b5c66;
    cursor: pointer;
    font-size: 30px;
    margin: 15px;
    text-align: center;
    &:hover {
      color: #f37a53;
      transition: all 0.3s linear;
      transform: scale(1.5);
    }
    @media screen and (max-width: 1920px) {
      font-size: 35px;
    }
    @media screen and (max-width: 1440px) {
      font-size: 26px;
      margin: 10px 8px;
    }
    @media screen and (max-width: 1100px) {
      font-size: 20px;
      margin: 8px 6px;
    }
    @media screen and (max-width: 768px) {
      font-size: 24px;
      margin: 10px;
    }
    @media screen and (max-width: 320px) {
      font-size: 22px;
      margin: 8px;
    }
  }
`;
const SocialLinks = styled.a`
  text-decoration: none;
`;

const CvLink = styled.a`
  margin: 0 20px;
  transition: all 0.2s ease-in-out;
  position: relative;
  color: #5b5c66;
  font-weight: lighter;
  text-decoration: none;
  font-size: 1.1rem;
  letter-spacing: 5px;
  border-radius: 4px;
  padding: 5px;
  font-size: 18px;
  span {
    font-size: 18px;
    font-weight: bold;
    color: #c863be;
  }

  &:hover {
    color: white;
    transition: all 0.3s linear;
    span {
      color: #c863be;
    }
  }
  @media screen and (max-width: 1440px) {
    margin: 0 10px;
    letter-spacing: 2px;
    font-size: 16px;
    span {
      font-size: 16px;
    }
  }
  @media screen and (max-width: 1100px) {
    margin: 0 7px;
    letter-spacing: 1px;
    font-size: 15px;
    span {
      font-size: 15px;
    }
  }
  @media screen and (max-width: 768px) {
    margin: 0;
    letter-spacing: 2px;
    font-size: 17px;
    line-height: 1.4;
    span {
      font-size: 17px;
    }
  }
  @media screen and (max-width: 320px) {
    font-size: 15px;
    letter-spacing: 1px;
    span {
      font-size: 15px;
    }
  }
`;

export default NavBar;
