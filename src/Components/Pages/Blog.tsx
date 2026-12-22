import styled from "styled-components";


const Blog = () => {
  document.title = "kitsunne: blog";

  return (
    <BlogWrapper>
      <Posts>
      <Post>
          <Border>
         <Quote> 
           <b>2020-2021. </b>I had a small hobby - <b>Frontend</b>. This site, as well as a couple of other works, are the result of it. <br></br>
           <b>My stack:</b> HTML / JS / CSS / React / Redux / Bootstrap / Styled Components /  Jest <br></br>
           <b>My GitHub:</b> <InlineLink href="https://github.com/kitsunne" target="_blank" rel="noopener noreferrer">https://github.com/kitsunne</InlineLink> <br></br>
           <b>Demo:</b> <InlineLink href="https://social-network-besocial.netlify.app/" target="_blank" rel="noopener noreferrer">Social Network</InlineLink> and <InlineLink href="https://multifunctional.netlify.app/" target="_blank" rel="noopener noreferrer">Multifunctional App</InlineLink>.
         </Quote>
          </Border>
        </Post>
        <Post>
           <Border>
         <Quote> 
           <b>2023.</b> Started working as a QA Engineer on an AAA project in Gamedev. <br></br>
         </Quote>
          </Border>
        </Post>
        <Post>
           <Border>
             <Quote> 
             <ImageContainer>
                Short trip to Paris and Normandy.<br></br>
             <img src={require("../../Images/photo1.jpg")} alt="logo"></img>
             <img src={require("../../Images/photo2.jpg")} alt="logo"></img>
             <img src={require("../../Images/photo3.jpg")} alt="logo"></img>
              </ImageContainer>
           </Quote>
           </Border>
        </Post>
        <Post>
           <Border>
             <Quote> 
             <ImageContainer>
                Fencing <br></br>
             <img src={require("../../Images/mef1.jpg")} alt="logo"></img>
             <img src={require("../../Images/mef2.jpg")} alt="logo"></img>
             <img src={require("../../Images/mef3.jpg")} alt="logo"></img>
              </ImageContainer>
           </Quote>
           </Border>
        </Post>
        <Post>
           <Border>
             <Quote> 
              <b>2025.</b> Started working as a QA Engineer on CO-OP indie games. <br></br>
              <LinksRow>
                 <StyledLink href="https://store.steampowered.com/app/4193590/Salvation_Denied/" target="_blank" rel="noopener noreferrer">
                    Salvation Denied on Steam
                    <Arrow aria-hidden="true">↗</Arrow>
                  </StyledLink>
                 <StyledLink href="https://store.steampowered.com/app/3905450/WheelMates/" target="_blank" rel="noopener noreferrer">
                    WheelMates on Steam
                    <Arrow aria-hidden="true">↗</Arrow>
                  </StyledLink>
              </LinksRow>
           </Quote>
           </Border>
        </Post>
        <Post>
          <Border>
            <Quote>
              <b>2026.</b> Started working as a QA Engineer on an NDA project at Lesta Games. <br></br>
            </Quote>
          </Border>
        </Post>
        <Post>
          <Border>
            <Quote>
              <ImageContainer>
                2026. Short trip to Rome. <br></br>
                <img src={require("../../Images/rome1.jpg")} alt="Rome 1"></img>
                <img src={require("../../Images/rome2.jpg")} alt="Rome 2"></img>
                <img src={require("../../Images/rome3.jpg")} alt="Rome 3"></img>
              </ImageContainer>
            </Quote>
          </Border>
        </Post>
      </Posts>
    </BlogWrapper>
  );
};
const BlogWrapper = styled.div`
  display: flex;
  margin:0  auto;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding-top: 150px;
  background-color: #11111b;
  @media screen and (max-width: 1920px) {
   padding-top:50px;
}
@media screen and (max-width: 1440px) {
   padding-top:130px;
}
@media screen and (max-width: 768px) {
   padding-top: 70px;
}
@media screen and (max-width: 480px) {
    width: 100%;
    padding-top: 60px;
    margin-top: 0;
  }
  @media screen and (max-width: 350px) {
    padding-top: 55px;
  }
`;
const Posts = styled.div`
display: flex;
flex-direction: column-reverse;
width: 100%;
align-items: center;


  h1 {
    color: white;
    font-size: 30px;
    font-family: "Raleway", sans-serif;
    letter-spacing: 6px;
    margin: 0;
    @media screen and (max-width: 480px) {
      padding-top: 20px;
      font-size: 20px;
    }
  }
`;

const Post = styled.div`
  margin:10px;
  max-width: 100%;
  border: solid black;
  border-width: 5px 3px 3px 5px;
  border-color:  #ffffff;
  animation-name: blinking;
  animation-duration: 2s;
  animation-iteration-count: 100;
  @media screen and (max-width: 480px) {
    margin: 8px 0;
    width: 100%;
  }
  @keyframes blinking {
  50% {
    border-color: #f37a53;
    box-shadow: 0px 0px 29px #f37a53;
  }
}
 `;
const Border = styled.div`
  margin:30px;
  @media screen and (max-width: 1920px) {
    margin:20px;
  }
  @media screen and (max-width: 480px) {
    margin: 12px 8px;
    text-align: center;
  }
  @media screen and (max-width: 320px) {
    margin: 10px 4px;
  }
`;
const Quote = styled.main`
color: white;
font-size:25px;
line-height: 1.5;
overflow-wrap: anywhere;
@media screen and (max-width: 1920px) {
    font-size:20px;
  }
    @media screen and (max-width: 480px) {
    font-size: 15px;
  }`;

const ImageContainer = styled.div`
  margin: 0 auto;
  img {
    width: 420px;
    max-width: 100%;
    height: auto;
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
      width: min(250px, 100%);
      align-self: center;
      margin:20px 0;
    }
    @media screen and (max-width: 320px) {
      width: min(180px, 100%);
      align-self: center;
    }
  }
`;

const LinksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px 12px;
  width: 100%;
  text-align: center;
`;

const StyledLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 8px 10px;
  max-width: 100%;
  color: #4bb49d;
  font-weight: bold;
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 1px;
  padding: 10px 18px;
  border: 1px solid rgba(75, 180, 157, 0.4);
  border-radius: 6px;
  background: rgba(75, 180, 157, 0.06);
  transition: all 0.25s ease-in-out;

  &:hover {
    color: white;
    border-color: #4bb49d;
    background: rgba(75, 180, 157, 0.14);
    box-shadow: 0 0 18px rgba(75, 180, 157, 0.3);
  }

  @media screen and (max-width: 480px) {
    letter-spacing: 0.5px;
    font-size: 12px;
    padding: 8px 12px;
    gap: 7px;
    overflow-wrap: anywhere;
  }
  @media screen and (max-width: 350px) {
    font-size: 11px;
    padding: 7px 10px;
  }
`;

const Arrow = styled.span`
  font-size: 15px;
  line-height: 1;
  transition: transform 0.25s ease-in-out;

  ${StyledLink}:hover & {
    transform: translate(2px, -2px);
  }
`;

const InlineLink = styled.a`
  color: #4bb49d;
  font-weight: bold;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: all 0.2s ease-in-out;
  &:hover {
    color: white;
    text-decoration: underline;
  }
`;

export default Blog;
