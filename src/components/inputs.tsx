import { useState } from "react";
import styled from "styled-components";
import GlobalStyles from "./GlobalStyles.ts";

type UserInfo = {
  Name: string;
  CardNamber: string;
  MM: string;
  YY: string;
  CVC: string;
};

export default function main({
  setisCuccess,
  userInfo,
  setUserInfo,
}: {
  setisCuccess: React.Dispatch<React.SetStateAction<boolean>>;
  userInfo: UserInfo;
  setUserInfo: React.Dispatch<React.SetStateAction<UserInfo>>;
}) {
  const [errors, setErrors] = useState<{
    Name: boolean;
    CardNamber: boolean;
    MM: boolean;
    YY: boolean;
    CVC: boolean;
  }>({
    Name: false,
    CardNamber: false,
    MM: false,
    YY: false,
    CVC: false,
  });
  const cardRegex = /^\d{16}$/;
  // const cardRegex = /^[0-9]+$/;

  // const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();

  //   setErrors({
  //     Name: !userInfo.Name,
  //     CardNamber: !cardRegex.test(userInfo.CardNamber),
  //     MM: !/^\d{2}$/.test(userInfo.MM),
  //     YY: !/^\d{2}$/.test(userInfo.YY),
  //     CVC: !/^\d{3}$/.test(userInfo.CVC),
  //   });

  //   if (
  //     !errors.Name &&
  //     !errors.CardNamber &&
  //     !errors.MM &&
  //     !errors.YY &&
  //     !errors.CVC
  //   ) {
  //     setisCuccess(true);
  //   }

  //   // if (
  //   //   !errors.Name &&
  //   //   !errors.CardNamber &&
  //   //   !errors.MM &&
  //   //   !errors.YY &&
  //   //   !errors.CVC
  //   // ) {
  //   //   setUserInfo({
  //   //     Name: "",
  //   //     CardNamber: "",
  //   //     MM: "",
  //   //     YY: "",
  //   //     CVC: "",
  //   //   });
  //   // }
  // };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors = {
      Name: !userInfo.Name,
      CardNamber: !cardRegex.test(userInfo.CardNamber),
      MM: !/^\d{2}$/.test(userInfo.MM),
      YY: !/^\d{4}$/.test(userInfo.YY),
      CVC: !/^\d{3}$/.test(userInfo.CVC),
    };

    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((error) => error === true);

    if (!hasErrors) {
      setisCuccess(true);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setUserInfo({
      ...userInfo,
      [event.target.name]: event.target.value,
    });
    localStorage.setItem(event.target.name, event.target.value);
  };

  // const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = event.target;

  //   setUserInfo((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));

  //   localStorage.setItem(name, value);
  // };
  return (
    <>
      <GlobalStyles />

      <form onSubmit={handleSubmit}>
        <StyledMain>
          <Name>Cardholder Name</Name>
          <NameInput
            error={errors.Name}
            type="text"
            id="Name"
            name="Name"
            value={userInfo.Name}
            placeholder="e.g. Jane Appleseed"
            onChange={handleChange}
          />
          <NameErrorMessage>{errors.Name && "Can't be blank"}</NameErrorMessage>

          <CardNumber>Card Number</CardNumber>
          <CardNumberInput
            error={errors.CardNamber}
            type="text"
            id="CardNamber"
            value={userInfo.CardNamber}
            name="CardNamber"
            placeholder="e.g. 1234 5678 9123 0000"
            maxLength={19}
            onChange={handleChange}
          />
          <CardNubrerError>
            {errors.CardNamber && (
              <p style={{ color: "#ff5050 " }}>Wrong format, numbers only</p>
            )}
          </CardNubrerError>

          <DatesCVCDiv>
            <DatedDiv>
              <EXPDate>Exp. Date (MM/YY)</EXPDate>

              <InpitWrapper>
                <div>
                  <MMInput
                    error={errors.MM}
                    type="text"
                    id="MM"
                    value={userInfo.MM}
                    name="MM"
                    placeholder="MM"
                    onChange={handleChange}
                    maxLength={2}
                  />
                  <ErrorMessage>{errors.MM && "Can't be blank"}</ErrorMessage>
                </div>

                <div>
                  <YYInput
                    error={errors.YY}
                    type="text"
                    id="YY"
                    name="YY"
                    value={userInfo.YY}
                    placeholder="YY"
                    onChange={handleChange}
                    maxLength={4}
                  />
                  <ErrorMessage>{errors.YY && "Can't be blank"}</ErrorMessage>
                </div>
              </InpitWrapper>
            </DatedDiv>
            <div>
              <CVC>CVC</CVC>
              <CVCInput
                error={errors.CVC}
                type="text"
                id="CVC"
                name="CVC"
                value={userInfo.CVC}
                placeholder="e.g. 123"
                onChange={handleChange}
                maxLength={3}
              />
              <ErrorMessage>{errors.CVC && "Can't be blank"}</ErrorMessage>
            </div>
          </DatesCVCDiv>
          <Confirm type="submit">Confirm</Confirm>

          <CardNumberOnCard>
            {userInfo.CardNamber || "0000 0000 0000 0000"}
          </CardNumberOnCard>
          <CardName>{userInfo.Name || "Your Name"}</CardName>

          <DateONCard>
            {userInfo.MM || "00"}/{userInfo.YY || "00"}
          </DateONCard>
          <CardCVC>{userInfo.CVC || "000"}</CardCVC>
        </StyledMain>
      </form>
    </>
  );
}
const StyledMain = styled.div`
  margin: 275px 227px 275px 275px;
  @media (max-width: 500px) {
    margin: 500px 200px 275px 275px;
  }
`;

const InpitWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const Name = styled.h2`
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2px;
  color: #21092f;
`;
const NameInput = styled.input<{ error: boolean }>`
  width: 381px;
  margin: 9px 0 0;
  padding: 11px 20px 11px 16px;
  border: ${(props) => (props.error ? "solid 1px red" : "solid 1px #dfdee0")};
  /* border: solid 1px #dfdee0; */
  border-radius: 8px;
`;

const CardNumber = styled.h2`
  margin: 26px 0 9px 0;
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2px;
  color: #21092f;
`;
const CardNumberInput = styled.input<{ error: boolean }>`
  width: 381px;
  margin: 9px 0 0;
  padding: 11px 20px 11px 16px;
  border-radius: 8px;
  border: ${(props) => (props.error ? "solid 1px red" : "solid 1px #dfdee0")};
  /* border: solid 1px #dfdee0; */
  background-color: #fff;
`;

const DatesCVCDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

const DatedDiv = styled.div``;

const EXPDate = styled.h2`
  margin: 26px 30px 9px 0;
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2px;
  color: #21092f;
`;

const MMInput = styled.input<{ error: boolean }>`
  width: 80px;
  margin: 9px 10px 0 0;
  padding: 11px 32px 11px 16px;
  border-radius: 8px;
  border: ${(props) => (props.error ? "solid 1px red" : "solid 1px #dfdee0")};
  /* border: solid 1px #dfdee0; */
  background-color: #fff;
`;
const YYInput = styled.input<{ error: boolean }>`
  width: 80px;
  margin: 9px 0 0 10px;
  padding: 11px 41px 11px 16px;
  border-radius: 8px;
  border: ${(props) => (props.error ? "solid 1px red" : "solid 1px #dfdee0")};
  /* border: solid 1px #dfdee0; */
  background-color: #fff;
`;

const CVC = styled.h2`
  margin-top: 30px;
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 2px;
  color: #21092f;
`;

const CVCInput = styled.input<{ error: boolean }>`
  width: 191px;
  margin: 9px 0 0;
  padding: 11px 0px 11px 16px;
  border-radius: 8px;
  border: ${(props) => (props.error ? "solid 1px red" : "solid 1px #dfdee0")};
  /* border: solid 1px #dfdee0; */
  background-color: #fff;
`;

const Confirm = styled.button`
  width: 381px;
  margin: 40px 0 0;
  padding: 15px 156px 15px 157px;
  border-radius: 8px;
  background-color: #21092f;
  color: #fff;
  cursor: pointer;
`;

const ErrorMessage = styled.span`
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  color: #ff5050;
  flex-direction: column;
  display: block;
`;

const NameErrorMessage = styled.p`
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  color: #ff5050;
  flex-direction: column;
`;

const CardNubrerError = styled.p`
  font-family: SpaceGrotesk;
  font-size: 12px;
  font-weight: 500;
  color: #ff5050;
`;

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

  @media (max-width: 500px) {
    left: 870px;
  }
`;

const CardCVC = styled.span`
  position: absolute;
  top: 580px;
  left: 620px;

  @media (max-width: 500px) {
    top: 140px;
    left: 1000px;
  }
`;
