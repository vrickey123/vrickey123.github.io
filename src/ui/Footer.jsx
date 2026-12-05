import { Row, Col } from 'react-bootstrap'

const Footer = (props) => (
    <Row className="p-5 bg-dark text-white">
        <Col>
            <h1>{props.title}</h1>
            <h3><a href={props.gitHubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></h3>
            <h3><a href={props.linkedInUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></h3>
        </Col>
    </Row>
);

export default Footer;