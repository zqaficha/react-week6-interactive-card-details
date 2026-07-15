import styled from "styled-components";

function cards() {
  return (
    <>
      <BgDesktop src="/images/bg-main-desktop.png" alt="" />
      <BgMobile src="/images/bg-main-mobile.png" alt="" />
      <BackgroundCard src="/images/bg-card-back.png" alt="" />
      <FrontCard src="/images/bg-card-front.png" alt="" />
      <CardLogo src="/images/card-logo.svg" alt="" />
    </>
  );
}

export default cards;

const BgDesktop = styled.img`
  display: block;

  @media (max-width: 500px) {
    display: none;
  }
`;
const BgMobile = styled.img`
  transform: scaleX(-10);
  height: 240px;
  display: none;

  @media (max-width: 500px) {
    display: block;
  }
`;
const FrontCard = styled.img`
  position: absolute;
  top: 187px;
  left: 165px;

  @media (max-width: 500px) {
    top: 180px;
    left: 500px;
  }
`;
const CardLogo = styled.img`
  position: absolute;
  top: 210px;
  left: 200px;

  @media (max-width: 500px) {
    left: 535px;
  }
`;
const BackgroundCard = styled.img`
  position: absolute;
  top: 470px;
  left: 258px;

  @media (max-width: 500px) {
    position: absolute;
    top: 32px;
    left: 650px;
  }
`;
