import styled from "styled-components";

const Main = () => {
  document.title = "kitsunne: about";
  return (
    <MainWrapper>
      <FieldInfo>
        <CodeLine>
          const <CodeType>human</CodeType> = <CodeBrace>{"{"}</CodeBrace>
        </CodeLine>
        <CodeIndent>
          <CodeLine>
            <CodeKey>name:</CodeKey>{" "}
            <CodeString>"Daria Kiseliova"</CodeString>;
          </CodeLine>
          <CodeLine>
            <CodeKey>position:</CodeKey>{" "}
            <CodeString>"QA Engineer"</CodeString>;
          </CodeLine>
          <CodeLine>
            <CodeMethod>.testing()</CodeMethod>;
          </CodeLine>
        </CodeIndent>
        <CodeLine>
          <CodeBrace>{"}"}</CodeBrace>;
        </CodeLine>
        <Speech>
          <Border>
            <Quote>
              Hi, I am a gamedev ronin with 4+ years of experience working on
              PC/console projects.
            </Quote>
          </Border>
        </Speech>
        <Bio>
          I love games and consider gamedev to be my calling. I have a lot of
          gaming experience, since I was 6 years old I have been constantly
          playing on PlayStation (an advanced gamepad user), and I also play on
          PC. I want to be part of the gamedev community and contribute to cool
          products.
        </Bio>
      </FieldInfo>
      <ImageContainer>
        <img src={require("../Images/me.jpg")} alt="logo" />
      </ImageContainer>
      <OptionalInfo>
        <HobbiesLabel>{"// hobbies"}</HobbiesLabel>
        <HobbyList>
          <HobbyChip>.gameAddiction</HobbyChip>
          <HobbyChip>.fencing</HobbyChip>
          <HobbyChip>.witcherLover</HobbyChip>
          <HobbyChip>.japaneseMythology</HobbyChip>
          <HobbyChip>.travelling</HobbyChip>
        </HobbyList>
      </OptionalInfo>
    </MainWrapper>
  );
};

const MainWrapper = styled.main`
  height: 80vh;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  color: white;
  margin: 0 auto;
  width: 85%;
  @media screen and (max-width: 1920px) {
    width: 90%;
  }
  @media screen and (max-width: 1024px) {
    width: 92%;
    height: auto;
    min-height: calc(100vh - 160px);
    padding: 20px 0;
  }
  @media screen and (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    text-align: center;
    min-height: calc(100vh - 70px);
    padding: 60px 0 30px;
  }
  @media screen and (max-width: 480px) {
    width: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: auto;
    min-height: calc(100vh - 50px);
    padding: 60px 0 30px;
  }
  @media screen and (max-width: 350px) {
    padding: 40px 0 20px;
  }
`;

const CodeIndent = styled.div`
  padding-left: 25px;

  @media screen and (max-width: 480px) {
    padding-left: 12px;
  }
`;

const CodeLine = styled.p``;

const CodeType = styled.span`
  color: #f37a53;
`;

const CodeBrace = styled.span`
  color: #c863be;
`;

const CodeKey = styled.span`
  color: #5b5c66;
`;

const CodeString = styled.span`
  color: #4bb49d;
`;

const CodeMethod = styled.span`
  color: #f37a53;
`;

const HobbiesLabel = styled.div`
  color: #5b5c66;
  font-size: 13px;
  letter-spacing: 1px;
  text-align: center;
  margin-bottom: 22px;

  @media screen and (max-width: 480px) {
    font-size: 11px;
    margin-bottom: 14px;
  }
`;

const HobbyList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 12px;
  max-width: 100%;

  @media screen and (max-width: 480px) {
    gap: 14px 8px;
  }
`;

const HobbyChip = styled.div`
  color: #c863be;
  font-weight: bold;
  font-size: 16px;
  padding: 6px 12px;
  border: 1px solid #5b5c66;
  border-radius: 4px;
  background: rgba(200, 99, 190, 0.05);
  text-shadow: 0px 0px 14px rgba(200, 99, 190, 0.6);
  transition: all 0.25s ease;

  &:hover {
    border-color: #c863be;
    box-shadow: 0px 0px 18px rgba(200, 99, 190, 0.35);
  }

  @media screen and (max-width: 1024px) {
    font-size: 14px;
  }
  @media screen and (max-width: 480px) {
    font-size: 12px;
    padding: 5px 9px;
  }
  @media screen and (max-width: 350px) {
    font-size: 11px;
    padding: 4px 8px;
  }
`;

const OptionalInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 0 1 280px;
  max-width: 100%;
  height: auto;
  padding: 0 20px;

  @media screen and (max-width: 1024px) {
    flex: 1 1 180px;
    padding: 0 10px;
  }
  @media screen and (max-width: 768px) {
    flex: 0 1 auto;
    width: 100%;
    max-width: 560px;
    padding: 20px 10px 0;
  }
  @media screen and (max-width: 480px) {
    padding: 10px 4px 25px;
  }
`;

const Speech = styled.div`
  margin: 10px;
  border: solid black;
  max-width: 100%;
  border-width: 5px 3px 3px 5px;
  border-color: #ffffff;
  border-radius: 95% 4% 97% 5% / 4% 94% 3% 95%;
  transform: rotate(2deg);
  animation-name: blinking;
  animation-duration: 2s;
  animation-iteration-count: 100;

  @media screen and (max-width: 768px) {
    margin: 10px auto;
  }
  @media screen and (max-width: 480px) {
    margin: 15px 0 0;
    transform: rotate(1deg);
  }
  @keyframes blinking {
    50% {
      border-color: #f37a53;
      box-shadow: 0px 0px 29px #f37a53;
    }
  }
`;

const Border = styled.div`
  margin: 30px;

  @media screen and (max-width: 1920px) {
    margin: 20px;
  }
  @media screen and (max-width: 768px) {
    margin: 15px;
  }
  @media screen and (max-width: 480px) {
    margin: 10px 5px;
    text-align: center;
  }
`;

const Quote = styled.p`
  font-size: 25px;
  line-height: 1.5;
  overflow-wrap: anywhere;

  @media screen and (max-width: 1920px) {
    font-size: 20px;
  }
  @media screen and (max-width: 480px) {
    font-size: 15px;
  }
`;

const Bio = styled.div`
  color: #e1e3ef;
  font-size: 15px;
  font-weight: normal;
  line-height: 1.65;
  letter-spacing: 0.3px;
  margin: 22px 12px 0;
  padding: 18px 22px;
  max-width: 560px;
  border: solid #ffffff;
  border-width: 5px 3px 3px 5px;
  border-radius: 95% 4% 97% 5% / 4% 94% 3% 95%;
  transform: rotate(-2deg);

  @media screen and (max-width: 1440px) {
    font-size: 14px;
    margin: 18px 8px 0;
    padding: 16px 18px;
  }
  @media screen and (max-width: 768px) {
    margin: 18px auto 0;
  }
  @media screen and (max-width: 480px) {
    font-size: 13px;
    margin: 16px 0 0;
    padding: 12px 14px;
    line-height: 1.6;
    transform: rotate(-1deg);
  }
`;

const FieldInfo = styled.div`
  line-height: 35px;
  padding-left: 35px;
  border-left: 3px solid #5b5c66;
  width: 800px;
  max-width: 100%;
  flex: 0 1 auto;

  @media screen and (max-width: 1920px) {
    margin-left: 55px;
  }
  @media screen and (max-width: 1440px) {
    width: 48%;
    margin-left: 20px;
  }
  @media screen and (max-width: 768px) {
    width: 100%;
    max-width: 560px;
    margin: 0 auto;
    padding: 20px 0 20px 20px;
    text-align: center;
  }
  @media screen and (max-width: 480px) {
    text-align: left;
    line-height: 1.4;
    border-left: 3px solid #5b5c66;
    margin: 15px 0 0;
    padding: 0 0 0 12px;
    width: 100%;
    max-width: 100%;
    height: fit-content;
  }

  p {
    font-weight: bold;
    color: #e1e3ef;
    font-size: 22px;
    letter-spacing: 2px;

    @media screen and (max-width: 1920px) {
      font-size: 25px;
    }
    @media screen and (max-width: 1440px) {
      font-size: 20px;
      line-height: 30px;
    }
    @media screen and (max-width: 1024px) {
      font-size: 20px;
      line-height: 29px;
    }
    @media screen and (max-width: 768px) {
      font-size: 20px;
      line-height: 29px;
    }
    @media screen and (max-width: 480px) {
      font-size: 15px;
      line-height: 1.45;
      letter-spacing: 1px;
    }
    @media screen and (max-width: 350px) {
      font-size: 14px;
    }
  }
`;

const ImageContainer = styled.div`
  margin: 0 auto;

  img {
    width: 420px;
    max-width: 100%;
    height: auto;
    border-radius: 50%;
    border: 2px solid rgba(75, 180, 157, 0.45);
    box-shadow: 0px 0px 24px rgba(75, 180, 157, 0.2);

    @media screen and (max-width: 1920px) {
      width: 450px;
    }
    @media screen and (max-width: 1440px) {
      width: 300px;
    }
    @media screen and (max-width: 1024px) {
      width: 300px;
    }
    @media screen and (max-width: 768px) {
      width: 280px;
      align-self: center;
      text-align: center;
    }
    @media screen and (max-width: 480px) {
      width: 250px;
      align-self: center;
      margin: 20px 0;
    }
    @media screen and (max-width: 320px) {
      width: 180px;
      align-self: center;
    }
  }
`;

export default Main;
