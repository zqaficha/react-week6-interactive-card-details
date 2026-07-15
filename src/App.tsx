import Cards from "./components/cards.tsx";
import Inputs from "./components/inputs.tsx";
import Sucsess from "./components/Sucsess.tsx";
import GlobalStyles from "./components/GlobalStyles";
import styled from "styled-components";
import { useState } from "react";

function App() {
  const [isCuccess, setisCuccess] = useState<boolean>(false);
  const [userInfo, setUserInfo] = useState({
    Name: localStorage.getItem("Name") || "",
    CardNamber: localStorage.getItem("CardNamber") || "",
    MM: localStorage.getItem("MM") || "",
    YY: localStorage.getItem("YY") || "",
    CVC: localStorage.getItem("CVCs") || "",
  });
  return (
    <>
      <GlobalStyles />
      <MainDiv>
        <Cards />
        {isCuccess ? (
          <Sucsess userInfo={userInfo} />
        ) : (
          <Inputs
            userInfo={userInfo}
            setUserInfo={setUserInfo}
            setisCuccess={setisCuccess}
          />
        )}
      </MainDiv>
    </>
  );
}

export default App;

const MainDiv = styled.div`
  display: flex;
  flex-direction: row;
`;
