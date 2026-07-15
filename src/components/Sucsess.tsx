import styled from "styled-components";

type UserInfo = {
  Name: string;
  CardNamber: string;
  MM: string;
  YY: string;
  CVC: string;
};

export default function Sucsess({ userInfo }: { userInfo: UserInfo }) {
  return (
    <>
      <MainDiv>
        <div>
          <MainImg src="/images/icon-complete.svg" alt="icon-complete.svg" />
          <ThankYou>THANK YOU!</ThankYou>
          <Descriptio>We’ve added your card details</Descriptio>
        </div>

        <CardNumberOnCard>
          {userInfo.CardNamber || "0000 0000 0000 0000"}
        </CardNumberOnCard>
        <CardName>{userInfo.Name}</CardName>

        <DateONCard>
          {userInfo.MM || "00"}/{userInfo.YY || "00"}
        </DateONCard>
        <CardCVC>{userInfo.CVC || "000"}</CardCVC>

        <Button>Continue</Button>
      </MainDiv>
    </>
  );
}

const CardNumberOnCard = styled.p`
  position: absolute;
  top: 326px;
  left: 200px;
  font-family: SpaceGrotesk;
  color: #fff;
  font-size: 28px;
  font-weight: 500;

  @media (max-width: 500px) {
    width: 100%;
    left: 535px;
  }
`;

const CardName = styled.p`
  position: absolute;
  top: 387px;
  left: 200px;
  font-family: SpaceGrotesk;
  color: #fff;

  @media (max-width: 500px) {
    width: 100%;
    left: 535px;
  }
`;

const DateONCard = styled.span`
  position: absolute;
  top: 387px;
  left: 540px;
  color: #fff;
`;

const CardCVC = styled.span`
  position: absolute;
  top: 580px;
  left: 620px;
`;
const MainDiv = styled.div`
  margin: auto;

  @media (max-width: 500px) {
    margin: 500px 0 0 375px;
  }
`;
const MainImg = styled.img`
  margin: 35px 0 16px -50px;
  width: 80px;
  height: 80px;
  margin: auto;
`;
const ThankYou = styled.h1`
  margin: 35px 0 16px -50px;
  font-family: SpaceGrotesk;
  font-size: 28px;
  font-weight: 500;
  letter-spacing: 3.42px;
  color: #21092f;
`;

const Descriptio = styled.p`
  margin: 35px 0 16px -50px;
  font-family: SpaceGrotesk;
  font-size: 18px;
  font-weight: 500;
  color: #8f8694;
`;

const Button = styled.button`
  width: 381px;
  margin: 35px 0 16px -127px;
  padding: 15px 20px;
  border-radius: 8px;
  background-color: #21092f;
  color: #fff;
  cursor: pointer;
`;
