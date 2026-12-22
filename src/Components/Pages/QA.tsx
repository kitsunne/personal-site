import styled, { keyframes } from "styled-components";

const headingBlink = keyframes`
  50% {
    color: #f37a53;
    text-shadow: 0px 0px 29px #f37a53;
  }
`;

const frameBlink = keyframes`
  50% {
    border-color: #f37a53;
    box-shadow: 0px 0px 29px #f37a53;
  }
`;

const QA = () => {
  document.title = "kitsunne: qa";

  return (
    <QAWrapper>
      <TextInfo>
        <h1>Work experience</h1>
        <SectionLabel>Key responsibilities</SectionLabel>
        <ExperienceFrame>
        <ExperienceList>
            <li>
              Working on a cross-platform AAA project — a multiplayer PVP / PVE
              shooter in the sci-fi realism genre — and CO-OP indie games
            </li>
            <li>
              Conducting in-engine validation of gameplay mechanics inside{" "}
              <Accent>Unreal Engine 5</Accent>
            </li>
            <li>
              Performing functional / smoke / regression testing on{" "}
              <Accent>PC and consoles (PS5, Xbox Series S/X)</Accent>, incl.
              Steam &amp; VK Play
            </li>
            <li>
              Performing <Accent>API testing</Accent> (Swagger / Postman) and
              validating client–server / network scenarios
            </li>
            <li>
              Verifying compatibility and compliance: controllers, localization,
              accessibility, UI/UX standards
            </li>
            <li>
              Creating and maintaining test plans / cases; defining acceptance
              criteria and critical risk paths
            </li>
            <li>
              Analyzing requirements and validating specifications; applying
              shift-left testing and maintaining test documentation in{" "}
              <Accent>TestIt</Accent>
            </li>
            <li>
              Reporting, prioritizing and tracking defects in{" "}
              <Accent>Jira / ClickUp</Accent>, and coordinating with Dev, Art and
              Product teams
            </li>
            <li>
              Debugging issues using logs / crash reports (
              <Accent>Sentry</Accent>) and performance / telemetry tools
            </li>
            <li>
              Using <Accent>DevTools</Accent>, Lens / Kibana / Grafana for error
              monitoring and identifying bottlenecks
            </li>
            <li>
              Supporting releases via <Accent>CI/CD (Jenkins / GitLab)</Accent>:
              assembling game builds, building test environments, deploying game
              servers / backends, managing configs and running regression after
              merges
            </li>
            <li>
              Managing <Accent>Steamworks</Accent> releases: migrating builds
              between Steam branches and tracking versions
            </li>
            <li>
              Mentoring teammates and participating in hiring / onboarding
            </li>
        </ExperienceList>
        </ExperienceFrame>
      </TextInfo>

      <Shipped>
        <SectionLabel>Shipped titles</SectionLabel>
        <MediaInfo>
          <StyledLink
            href="https://store.steampowered.com/app/4193590/Salvation_Denied/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Salvation Denied on Steam
            <Arrow aria-hidden="true">↗</Arrow>
          </StyledLink>
          <StyledLink
            href="https://store.steampowered.com/app/3905450/WheelMates/"
            target="_blank"
            rel="noopener noreferrer"
          >
            WheelMates on Steam
            <Arrow aria-hidden="true">↗</Arrow>
          </StyledLink>
        </MediaInfo>
      </Shipped>

      <OptionalInfo>
        <SectionLabel>Tools &amp; Stack</SectionLabel>
        <SkillsList>
          <Skill>Unreal Engine 5</Skill>
          <Skill>PC / PS5 / Xbox</Skill>
          <Skill>Steam Deck</Skill>
          <Skill>Git / Perforce / Fork</Skill>
          <Skill>Jira / Confluence</Skill>
          <Skill>ClickUp</Skill>
          <Skill>TestIt/TestRail</Skill>
          <Skill>Jenkins/GitLab/TeamCity</Skill>
          <Skill>Postman/Swagger API</Skill>
          <Skill>DevTools</Skill>
          <Skill>Lens</Skill>
          <Skill>Grafana / Kibana</Skill>
          <Skill>Kafka</Skill>
          <Skill>Jaeger UI</Skill>
          <Skill>Apache Bench</Skill>
          <Skill>Sentry</Skill>
          <Skill>Figma</Skill>
        </SkillsList>
      </OptionalInfo>
    </QAWrapper>
  );
};

const QAWrapper = styled.main`
  height: auto;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  margin: 0 auto;
  width: 85%;
  padding: 40px 0 60px;

  @media screen and (max-width: 1920px) {
    width: 90%;
  }
  @media screen and (max-width: 1024px) {
    width: 92%;
    padding: 30px 0 50px;
  }
  @media screen and (max-width: 768px) {
    width: 100%;
    padding: 60px 10px 45px;
  }
  @media screen and (max-width: 480px) {
    padding: 55px 14px 35px;
  }
`;

const TextInfo = styled.section`
  width: 100%;
  max-width: 920px;
  text-align: center;

  h1 {
    font-size: 30px;
    font-weight: bold;
    color: white;
    animation-name: ${headingBlink};
    animation-duration: 2s;
    animation-iteration-count: 100;
  }

  @media screen and (max-width: 480px) {
    h1 {
      font-size: 22px;
    }
  }
`;

const SectionLabel = styled.div`
  color: #5b5c66;
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-align: center;
  margin: 8px 0 18px;

  @media screen and (max-width: 480px) {
    font-size: 11px;
    letter-spacing: 2px;
    margin: 6px 0 14px;
  }
`;

const ExperienceFrame = styled.div`
  border: solid #ffffff;
  border-width: 5px 3px 3px 5px;
  border-radius: 12px 4px 12px 4px;
  background: rgba(17, 17, 27, 0.55);
  padding: 26px 32px;
  animation-name: ${frameBlink};
  animation-duration: 2s;
  animation-iteration-count: 100;

  @media screen and (max-width: 480px) {
    padding: 18px 16px;
    border-width: 3px 2px 2px 3px;
    border-radius: 8px 3px 8px 3px;
  }
`;

const ExperienceList = styled.ul`
  list-style: none;
  margin: 0 auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  text-align: left;

  li {
    position: relative;
    padding-left: 26px;
    color: #e1e3ef;
    font-size: 15px;
    line-height: 1.6;
    overflow-wrap: anywhere;

    &::before {
      content: "▸";
      position: absolute;
      left: 0;
      top: 0;
      color: #4bb49d;
      font-weight: bold;
    }
  }

  @media screen and (max-width: 480px) {
    gap: 12px;
    li {
      font-size: 13.5px;
      padding-left: 20px;
    }
  }
`;

const Accent = styled.span`
  color: #4bb49d;
  font-weight: bold;
`;

const Shipped = styled.div`
  margin: 34px auto 0;
  width: 100%;
  max-width: 920px;
`;

const MediaInfo = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 18px;
  max-width: 100%;
`;

const StyledLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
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

const OptionalInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 920px;
  margin: 38px auto 0;
  height: auto;
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  max-width: 100%;
`;

const Skill = styled.div`
  color: #f37a53;
  font-weight: bold;
  font-size: 14px;
  padding: 6px 12px;
  border: 1px solid #5b5c66;
  border-radius: 4px;
  background: rgba(243, 122, 83, 0.05);
  text-shadow: 0px 0px 14px rgba(75, 180, 157, 0.6);
  transition: all 0.25s ease;

  &:hover {
    border-color: #4bb49d;
    box-shadow: 0px 0px 18px rgba(75, 180, 157, 0.35);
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

export default QA;
