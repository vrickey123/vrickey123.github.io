import './App.css';
import Strings from './res/strings';
import Dimens from './res/dimens';
import { Accordion, Alert, Card, Container, Image, Row, Col, Table } from 'react-bootstrap';
import StretchedLinkedData from './data/StretchedLinkData';
import TableContent from './data/TableContent';
import TopNavBar from './ui/TopNavBar';
import OpenSourceCard from './ui/OpenSourceCard';
import LandingPage from './ui/LandingPage';
import LeftAlignedImageContentRow from './ui/LeftAlignedImageContentRow';
import RightAlignedImageContentRow from './ui/RightAlignedImageContentRow';
import Footer from './ui/Footer';
import Divider from './ui/Divider';
import RightAlignedTableContentRow from './ui/TableContentRow';
import RoleItem from './ui/RoleItem';
import HeadlineSummaryBulletImgInset from './ui/HeadlineSummaryBulletImgInset';
import imgMvi from './assets/panel-mvi.png';
import imgWebshop from './assets/panel-wsj-2026-01-webshop-v1.png';
import imgPerformance from './assets/panel-performance.png';
import imgRedesign from './assets/panel-redesign.png';
import imgCompose from './assets/panel-compose.png'
import imgPyramid5 from './assets/img-android-5-layer-test-pyramid-markup.png';
import imgThreeEnv from './assets/img-three-env.png';
import imgMultiApp from './assets/img-multimodule-app.png';
import imgCleanArch from './assets/img-bobkt-6-layer-clean-architecture.png';
import imgTrunkScale from './assets/img-trunk-scale.png';
import imgCollab from './assets/img-discovery-collaboration-breakout-labels.png';
import imgPlatform from './assets/panel-wsj-2026-01-blue.png';
import imgMountains from './assets/img-mountains.jpg';
import imgThreeHorsemen from './assets/panel-three-horsemen-ai-productivity-bobkt-style.jpg';
import imgBobktLogo from './assets/panel-bobkt-compose-agent-skills-logo.jpg';
import imgAgenticWorkflow from './assets/img-algomonster-multi-agent-orchestration-graph.png';
import imgFactoryArms from './assets/img-factory-arms-gears-playbook-bobkt-style.jpg';
import imgMetShowcase from './assets/img-the-met-impressionist-showcase-list.png';
import imgBobktLogo916 from './assets/img-bobkt-compose-agent-skills-logo-9-16.jpg';
import imgComposeCards from './assets/img-jetpack-compose-cards.png';

const renderWhyAlert = (why) => (
  <Alert variant="info">
    <div><strong>{why.title}</strong></div>
    <div>{why.pro}</div>
    <div>{why.con}</div>
  </Alert>
);

function App() {
  return (
    <div>
      <TopNavBar resumeUrl={Strings.URL_RESUME} />
      <Container>
        <Row>
          <Col md={{ span: 8, offset: 0 }}>
            <LandingPage title={Strings.NAME} summary={Strings.LANDING_SUBTITLE} />
          </Col>
        </Row>
        <h2 className="display-2" id="about">{Strings.ABOUT_TITLE}</h2>
        <Row className="mt-5 mb-5">
          <Col className="justify-content-around">
            <p className="lead">{Strings.ABOUT_DESCRIPTION}</p>
            <p>{Strings.ABOUT_DESCRIPTION_P1}</p>
            <p>{Strings.ABOUT_DESCRIPTION_P2}</p>
            <p>{Strings.ABOUT_DESCRIPTION_P3}</p>
          </Col>
        </Row>
        <h2 className="display-2" id="wsj">{Strings.WSJ}</h2>
        <Row>
          <Col className="justify-content-around">
            <RightAlignedTableContentRow
              title={Strings.KEY_RESULTS_TITLE}
              subtitle={Strings.KEY_RESULTS_SUBTITLE}
              summary={[
                new StretchedLinkedData(Strings.URL_PLAY_WSJ, Strings.KEY_RESULT_PLAY_ANCHOR, Strings.KEY_RESULT_PLAY_TEXT)
              ]}
              tableContent={new TableContent()} />
            <h1>{Strings.ROLES_TITLE}</h1>
            <h2 className="text-muted">{Strings.ROLES_SUBTITLE}</h2>
            <br></br>
            <RoleItem
                title={Strings.ROLES_STAFF}
                date={Strings.ROLES_STAFF_DATE}
                summaries={[Strings.ROLES_STAFF_SUMMARY]} />
            <RoleItem
                title={Strings.ROLES_LEAD}
                date={Strings.ROLES_LEAD_DATE}
                summaries={[Strings.ROLES_LEAD_SUMMARY]} />
            <RoleItem
                title={Strings.ROLES_SENIOR}
                date={Strings.ROLES_SENIOR_DATE}
                summaries={[Strings.ROLES_SENIOR_SUMMARY]} />
            <RoleItem
                title={Strings.ROLES_SOFTWARE}
                date={Strings.ROLES_SOFTWARE_DATE}
                summaries={[Strings.ROLES_SOFTWARE_SUMMARY]} />
            <p className="mb-5"><a href={Strings.URL_RESUME} target="_blank" rel="noopener noreferrer">{Strings.ROLES_RESUME_LINK}</a></p>
            <h1>{Strings.PROJECT_SNAPSHOTS_TITLE}</h1>
            <h2 className="text-muted">{Strings.PROJECT_SNAPSHOTS_SUBTITLE}</h2>
            <LeftAlignedImageContentRow
              title={Strings.PLATFORM_TITLE}
              subtitle={Strings.PLATFORM_SUBTITLE}
              summary={Strings.PLATFORM_SUMMARY}
              img={imgPlatform} />
            <Divider
              height={Dimens.DIVIDER_HEIGHT} />
            <RightAlignedImageContentRow
              title={Strings.WEBSHOP_TITLE}
              subtitle={Strings.WEBSHOP_SUBTITLE}
              summary={Strings.WEBSHOP_SUMMARY}
              img={imgWebshop} />
            <Divider
              height={Dimens.DIVIDER_HEIGHT} />
            <LeftAlignedImageContentRow
              title={Strings.REDESIGN_TITLE}
              subtitle={Strings.REDESIGN_SUBTITLE}
              summary={Strings.REDESIGN_SUMMARY}
              img={imgRedesign} />
            <Accordion className="mt-4 mb-5">
              <Accordion.Item eventKey="0">
                <Accordion.Header>{Strings.PROJECT_SNAPSHOTS_ACCORDION_TITLE}</Accordion.Header>
                <Accordion.Body>
                  <LeftAlignedImageContentRow
                    title={Strings.ARCH_TITLE}
                    subtitle={Strings.ARCH_SUBTITLE}
                    summary={Strings.ARCH_SUMMARY}
                    img={imgMvi} />
                  <Divider
                    height={Dimens.DIVIDER_HEIGHT} />
                  <RightAlignedImageContentRow
                    title={Strings.UI_TITLE}
                    subtitle={Strings.UI_SUBTITLE}
                    summary={Strings.UI_SUMMARY}
                    img={imgCompose} />
                  <Divider
                    height={Dimens.DIVIDER_HEIGHT} />
                  <LeftAlignedImageContentRow
                    title={Strings.GRAPH_TITLE}
                    subtitle={Strings.GRAPH_SUBTITLE}
                    summary={Strings.GRAPH_SUMMARY}
                    img={imgPerformance} />
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
        <h2 className="display-2" id="opensource">{Strings.OPEN_SOURCE}</h2>
        <Row xs={1} md={3} className="g-4 mt-4 mb-5">
          <Col>
            <OpenSourceCard
              header={Strings.BOBKT_SKILLS_HEADER}
              title={Strings.BOBKT_SKILLS_TITLE}
              summary={Strings.BOBKT_SKILLS_SUMMARY}
              img={imgBobktLogo916}
              gitHubUrl={Strings.URL_GITHUB_BOBKT_SKILLS}
              sampleAppUrl={Strings.URL_GITHUB_BOBKT_WEATHER} />
          </Col>
          <Col>
            <OpenSourceCard
              header={Strings.ANDROID_KOTLIN}
              title={Strings.MET_TITLE}
              summary={Strings.MET_SUMMARY}
              img={imgMetShowcase}
              gitHubUrl={Strings.URL_GITHUB_MET} />
          </Col>
          <Col>
            <OpenSourceCard
              header={Strings.ANDROID_KOTLIN}
              title={Strings.COMPOSE_TITLE}
              summary={Strings.COMPOSE_SUMMARY}
              img={imgComposeCards}
              gitHubUrl={Strings.URL_GITHUB_COMPOSE} />
          </Col>
        </Row>
        <h2 className="display-2" id="playbook-mobile">{Strings.PLAYBOOK_MOBILE_TITLE}</h2>
        <h4 className="display-4 text-muted">{Strings.PLAYBOOK_MOBILE_SUBTITLE}</h4>
        <p className="lead">{Strings.PLAYBOOK_MOBILE_LEAD}</p>
        <Row className="mt-5 mb-5">
            <Col className="justify-content-around">
                <h1>{Strings.PLAYBOOK_MULTIMODULE}</h1>
                <h2 className="text-muted">{Strings.PLAYBOOK_MULTIMODULE_SUBTITLE}</h2>
                <br></br>
                <HeadlineSummaryBulletImgInset
                    summary={Strings.PLAYBOOK_MULTIMODULE_SUMMARY}
                    items={[
                        {
                            label: Strings.PLAYBOOK_MULTIMODULE_SEPARATE_LABEL,
                            text: (
                                <>
                                    {Strings.PLAYBOOK_MULTIMODULE_SEPARATE_1}
                                    <a href={Strings.URL_SOLID} target="_blank" rel="noopener noreferrer">{Strings.PLAYBOOK_MULTIMODULE_SOLID_ANCHOR}</a>
                                    {Strings.PLAYBOOK_MULTIMODULE_SEPARATE_2}
                                </>
                            )
                        },
                        Strings.PLAYBOOK_MULTIMODULE_REUSE,
                        Strings.PLAYBOOK_MULTIMODULE_TEST
                    ]} />
                <LeftAlignedImageContentRow
                    title={Strings.PLAYBOOK_UNIDIRECTIONAL_TITLE}
                    subtitle={Strings.PLAYBOOK_UNIDIRECTIONAL_SUBTITLE}
                    summary={[
                        Strings.PLAYBOOK_UNIDIRECTIONAL_KNOWN_FOR,
                        Strings.PLAYBOOK_UNIDIRECTIONAL_PROS,
                        Strings.PLAYBOOK_UNIDIRECTIONAL_TRADEOFFS
                    ]}
                    img={imgMultiApp} />
                <RightAlignedImageContentRow
                    title={Strings.PLAYBOOK_CLEAN_TITLE}
                    subtitle={Strings.PLAYBOOK_CLEAN_SUBTITLE}
                    summary={[
                        Strings.PLAYBOOK_CLEAN_KNOWN_FOR,
                        Strings.PLAYBOOK_CLEAN_PROS,
                        Strings.PLAYBOOK_CLEAN_TRADEOFFS
                    ]}
                    img={imgCleanArch} />
                <h1>{Strings.PLAYBOOK_CI}</h1>
                <h2 className="text-muted">{Strings.PLAYBOOK_CI_SUBTITLE}</h2>
                <br></br>
                <HeadlineSummaryBulletImgInset
                    headline={Strings.PLAYBOOK_THREE_ENV_TEST}
                    summary={Strings.PLAYBOOK_THREE_ENV_SUMMARY}
                    items={[
                        Strings.PLAYBOOK_THREE_ENV_DEV_INT,
                        Strings.PLAYBOOK_THREE_ENV_PROD,
                        Strings.PLAYBOOK_THREE_ENV_ROLE
                    ]}
                    img={imgThreeEnv} />
                <HeadlineSummaryBulletImgInset
                    headline={Strings.PLAYBOOK_APP_BRANCHING_STRATEGY}
                    summary={Strings.PLAYBOOK_APP_BRANCHING_STRATEGY_SUMMARY}
                    items={[
                        Strings.PLAYBOOK_APP_BRANCHING_STRATEGY_BEFORE,
                        Strings.PLAYBOOK_APP_BRANCHING_STRATEGY_ENSURES,
                        Strings.PLAYBOOK_APP_BRANCHING_STRATEGY_HOTFIX
                    ]}
                    img={imgTrunkScale}
                    source={Strings.PLAYBOOK_APP_TRUNK_SOURCE}
                    sourceLink={Strings.URL_TRUNK} />
                <h1>{Strings.PLAYBOOK_AUTOMATED_TESTING}</h1>
                <h2 className="text-muted">{Strings.PLAYBOOK_AUTOMATED_TESTING_SUBTITLE}</h2>
                <br></br>
                <HeadlineSummaryBulletImgInset
                    headline={Strings.PLAYBOOK_TEST_PYRAMID_5_HEADLINE}
                    summary={Strings.PLAYBOOK_TEST_PYRAMID_5_SUMMARY}
                    items={[
                        Strings.PLAYBOOK_TEST_PYRAMID_5_RELEASE,
                        Strings.PLAYBOOK_TEST_PYRAMID_5_APPLICATION,
                        Strings.PLAYBOOK_TEST_PYRAMID_5_FEATURE,
                        Strings.PLAYBOOK_TEST_PYRAMID_5_COMPONENT,
                        Strings.PLAYBOOK_TEST_PYRAMID_5_UNIT
                    ]}
                    img={imgPyramid5}
                    source={Strings.PLAYBOOK_TEST_PYRAMID_5_SOURCE}
                    sourceLink={Strings.URL_ANDROID_TESTING_STRATEGY} />    
            </Col>
        </Row>
        <h2 className="display-2" id="playbook-ai">{Strings.PLAYBOOK_AI_TITLE}</h2>
        <h4 className="display-4 text-muted">{Strings.PLAYBOOK_AI_SUBTITLE}</h4>
        <p className="lead">{Strings.PLAYBOOK_AI_LEAD}</p>
        <Row className="mt-5 mb-5">
            <Col className="justify-content-around">
                <LeftAlignedImageContentRow
                    title={Strings.PLAYBOOK_AI_HORSEMEN_TITLE}
                    subtitle={Strings.PLAYBOOK_AI_HORSEMEN_SUBTITLE}
                    summary={[
                        Strings.PLAYBOOK_AI_HORSEMEN_DRIFT,
                        Strings.PLAYBOOK_AI_HORSEMEN_SPRAWL,
                        Strings.PLAYBOOK_AI_HORSEMEN_TOKEN,
                        Strings.PLAYBOOK_AI_HORSEMEN_SCALE
                    ]}
                    img={imgThreeHorsemen} />
                <RightAlignedImageContentRow
                    title={Strings.PLAYBOOK_AI_BOBKT_TITLE}
                    subtitle={Strings.PLAYBOOK_AI_BOBKT_SUBTITLE}
                    summary={[
                        <>
                            {Strings.PLAYBOOK_AI_BOBKT_INTRO_1}
                            <a href={Strings.URL_GITHUB_BOBKT_SKILLS} target="_blank" rel="noopener noreferrer">{Strings.BOBKT_SKILLS_TITLE}</a>
                            {Strings.PLAYBOOK_AI_BOBKT_INTRO_2}
                            <a href={Strings.URL_AGENT_SKILLS} target="_blank" rel="noopener noreferrer">{Strings.PLAYBOOK_AI_BOBKT_SPEC_ANCHOR}</a>
                            {Strings.PLAYBOOK_AI_BOBKT_INTRO_3}
                        </>,
                        Strings.PLAYBOOK_AI_BOBKT_GOAL
                    ]}
                    img={imgBobktLogo}>
                    <p className="mb-2">
                        <strong>
                            {Strings.PLAYBOOK_AI_BOBKT_BENCHMARK_TITLE} (
                            <a href={Strings.URL_GITHUB_BOBKT_WEATHER_METRICS} target="_blank" rel="noopener noreferrer">
                                {Strings.PLAYBOOK_AI_BOBKT_BENCHMARK_ANCHOR}
                            </a>
                            ):
                        </strong>
                    </p>
                    <Table striped bordered hover size="sm" responsive>
                        <thead>
                            <tr>
                                {Strings.PLAYBOOK_AI_BOBKT_BENCHMARK_HEADERS.map((header) => (
                                    <th key={header}>{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {Strings.PLAYBOOK_AI_BOBKT_BENCHMARK_ROWS.map((row) => (
                                <tr key={row.metric}>
                                    <td>{row.metric}</td>
                                    <td>{row.measured}</td>
                                    <td>{row.impact}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </RightAlignedImageContentRow>
                <LeftAlignedImageContentRow
                    title={Strings.PLAYBOOK_AI_AGENTIC_TITLE}
                    subtitle={Strings.PLAYBOOK_AI_AGENTIC_SUBTITLE}
                    summary={[
                        Strings.PLAYBOOK_AI_AGENTIC_PARSIMONY,
                        Strings.PLAYBOOK_AI_AGENTIC_ORCHESTRATION,
                        Strings.PLAYBOOK_AI_AGENTIC_PRINCIPLES,
                        Strings.PLAYBOOK_AI_AGENTIC_EVALUATION
                    ]}
                    img={imgAgenticWorkflow}
                    caption={(
                        <a href={Strings.URL_ALGOMONSTER} target="_blank" rel="noopener noreferrer">
                            {Strings.PLAYBOOK_AI_AGENTIC_CAPTION}
                        </a>
                    )} />
                <RightAlignedImageContentRow
                    title={Strings.PLAYBOOK_AI_LIFECYCLE_TITLE}
                    subtitle={Strings.PLAYBOOK_AI_LIFECYCLE_SUBTITLE}
                    summary={Strings.PLAYBOOK_AI_LIFECYCLE_SUMMARY}
                    img={imgFactoryArms} />
            </Col>
        </Row>
        <h2 className="display-2" id="playbook">{Strings.PLAYBOOK_TITLE}</h2>
        <h4 className="display-4 text-muted" >{Strings.PLAYBOOK_SUBTITLE}</h4>
        <p className="lead">{Strings.PLAYBOOK_LEAD}</p>
        <Row className="mt-5 mb-5">
            <Col className="justify-content-around">
                <h1>{Strings.PLAYBOOK_DISCOVERY}</h1>
                <h2 className="text-muted">{Strings.PLAYBOOK_DISCOVERY_SUBTITLE}</h2>
                <br></br>
                <h3>{Strings.PLAYBOOK_DISCOVERY_GOAL}</h3>
                <p>{Strings.PLAYBOOK_DISCOVERY_GOAL_LEAD}</p>
                <ul>
                    <li><strong>{Strings.PLAYBOOK_DISCOVERY_PILLAR_SEQUENCING.label}:</strong> {Strings.PLAYBOOK_DISCOVERY_PILLAR_SEQUENCING.text}</li>
                    <li><strong>{Strings.PLAYBOOK_DISCOVERY_PILLAR_MILESTONES.label}:</strong> {Strings.PLAYBOOK_DISCOVERY_PILLAR_MILESTONES.text}</li>
                    <li><strong>{Strings.PLAYBOOK_DISCOVERY_PILLAR_DECOMPOSITION.label}:</strong> {Strings.PLAYBOOK_DISCOVERY_PILLAR_DECOMPOSITION.text}</li>
                    <li><strong>{Strings.PLAYBOOK_DISCOVERY_PILLAR_READINESS.label}:</strong> {Strings.PLAYBOOK_DISCOVERY_PILLAR_READINESS.text}</li>
                </ul>
                <Image src={imgCollab} fluid className="mb-4" />
                <h3>{Strings.PLAYBOOK_DISCOVERY_OUTCOME}</h3>
                <Row xs={1} md={2} className="g-4 mt-2">
                    <Col>
                        <Card bg="light" className="h-100">
                            <Card.Body>
                                <Card.Title>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_TITLE}</Card.Title>
                                <Card.Text>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_TEXT}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col>
                        <Card bg="light" className="h-100">
                            <Card.Body>
                                <Card.Title>{Strings.PLAYBOOK_DISCOVERY_DESIGN_TITLE}</Card.Title>
                                <Card.Text>{Strings.PLAYBOOK_DISCOVERY_DESIGN_TEXT}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col>
                        <Card bg="light" className="h-100">
                            <Card.Body>
                                <Card.Title>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_TITLE}</Card.Title>
                                <Card.Text>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_TEXT}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col>
                        <Card bg="light" className="h-100">
                            <Card.Body>
                                <Card.Title>{Strings.PLAYBOOK_DISCOVERY_ACCEPTANCE_TITLE}</Card.Title>
                                <Card.Text>{Strings.PLAYBOOK_DISCOVERY_ACCEPTANCE_TEXT}</Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
                <Accordion className="mt-4">
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>{Strings.PLAYBOOK_DISCOVERY_ACCORDION_TITLE}</Accordion.Header>
                        <Accordion.Body>
                            <h4 className="text-muted">{Strings.PLAYBOOK_DISCOVERY_PRODUCT}</h4>
                            <ul>
                                <li>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_GOAL}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_OKRS}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_EXPERIMENT}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_PRODUCT_ANALYTICS}</li>
                            </ul>
                            {renderWhyAlert(Strings.PLAYBOOK_DISCOVERY_PRODUCT_WHY)}
                            <h4 className="text-muted">{Strings.PLAYBOOK_DISCOVERY_DESIGN}</h4>
                            <ul>
                                <li>{Strings.PLAYBOOK_DISCOVERY_DESIGN_UI}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_DESIGN_UX}</li>
                            </ul>
                            {renderWhyAlert(Strings.PLAYBOOK_DISCOVERY_DESIGN_WHY)}
                            <h4 className="text-muted">{Strings.PLAYBOOK_DISCOVERY_ENGINEERING}</h4>
                            <ul>
                                <li>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_API}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_DIAGRAM}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_SUGGESTED}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_ENGINEERING_TWO_PAGER}</li>
                            </ul>
                            {renderWhyAlert(Strings.PLAYBOOK_DISCOVERY_ENGINEERING_WHY)}
                            <h4 className="text-muted">{Strings.PLAYBOOK_DISCOVERY_MANAGER}</h4>
                            <ul>
                                <li>{Strings.PLAYBOOK_DISCOVERY_GANTT}</li>
                                <li>{Strings.PLAYBOOK_DISCOVERY_TICKET}</li>
                            </ul>
                            {renderWhyAlert(Strings.PLAYBOOK_DISCOVERY_MANAGER_WHY)}
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </Col>
        </Row>
        <h2 className="display-2" id="languages">{Strings.LANGUAGES_TITLE}</h2>
        <Row className="mt-4 mb-4 g-4">
          <Col xs={12} md={6}>
            <h2 className="text-muted mb-3">{Strings.LANGUAGES_COMPUTER}</h2>
            <h3>{Strings.LANGUAGES_KOTLIN}</h3>
            <h4>{Strings.LANGUAGES_JAVA}</h4>
            <h5>{Strings.LANGUAGES_DART}</h5>
            <h6>{Strings.LANGUAGES_JAVASCRIPT}</h6>
          </Col>
          <Col xs={12} md={6}>
            <h2 className="text-muted mb-3">{Strings.LANGUAGES_HUMAN}</h2>
            <h3>{Strings.LANGUAGES_ENGLISH}</h3>
            <h4>{Strings.LANGUAGES_FRENCH}</h4>
            <h5>{Strings.LANGUAGES_JAPANESE}</h5>
          </Col>
        </Row>
        <Row className="mb-5">
          <Col>
            <h4 className="text-muted mb-3">{Strings.TOOLS_TITLE}</h4>
            {Strings.TOOLS.map((tool) => (
              <p key={tool.label}><strong>{tool.label}:</strong> {tool.text}</p>
            ))}
          </Col>
        </Row>
        <h2 className="display-2" id="thanks">{Strings.THANKS}</h2>
        <Row>
            <Col className="justify-content-around">
            <LeftAlignedImageContentRow
              title={Strings.SEE_YOU}
              subtitle={Strings.EMOJIS}
              summary={Strings.WHISTLER}
              img={imgMountains} />
            </Col>
        </Row>
      </Container>
      <Footer
        title={Strings.CONTACT}
        gitHubUrl={Strings.URL_GITHUB}
        linkedInUrl={Strings.URL_LINKEDIN} />
    </div>
  );
}

export default App;
