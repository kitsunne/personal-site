import styled from "styled-components";
import Main from "./Main";

const Home = () => {
  document.title = "kitsunne: home";
  return( 
    <Container>
      <Main />
    </Container>
  );
};

const Container = styled.div`
  margin: 0 50px;
  animation-name: fadeInFromNone;
  animation-duration: 1.5s;
  animation-fill-mode: forwards;
  @keyframes fadeInFromNone {
    0% {
      display: none;
      opacity: 0;
    }
    1% {
      display: block;
      opacity: 0;
    }
    100% {
      display: block;
      opacity: 1;
    }
  }

  @media screen and (max-width: 1024px) {
    margin: 0 20px;
  }
  @media screen and (max-width: 768px) {
    margin: 0;
    padding: 0 10px;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  @media screen and (max-width: 480px) {
    padding: 0 10px;
  }
`;

export default Home;
