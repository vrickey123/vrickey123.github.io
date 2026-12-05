import { Navbar, Nav, NavLink, NavDropdown, Container } from 'react-bootstrap';
import Strings from '../res/strings';

const TopNavBar = (props) => (
  <Navbar expand="lg" bg="dark" variant="dark">
    <Container>
      <Navbar.Brand href="#vincerickey">{Strings.NAME}</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="me-auto">
          <NavLink href="#about">{Strings.ABOUT_TITLE}</NavLink>
          <NavLink href="#wsj">{Strings.WSJ}</NavLink>
          <NavLink href="#opensource">{Strings.OPEN_SOURCE}</NavLink>
          <NavDropdown title={Strings.PLAYBOOKS_TITLE} id="playbooks-nav-dropdown">
            <NavDropdown.Item href="#playbook-mobile">{Strings.PLAYBOOK_MOBILE_NAV}</NavDropdown.Item>
            <NavDropdown.Item href="#playbook-ai">{Strings.PLAYBOOK_AI_NAV}</NavDropdown.Item>
            <NavDropdown.Item href="#playbook">{Strings.PLAYBOOK_TRADITIONAL_NAV}</NavDropdown.Item>
          </NavDropdown>
          <NavLink href="#languages">{Strings.LANGUAGES_TITLE}</NavLink>
          <NavLink href={props.resumeUrl} target="_blank" rel="noopener noreferrer">{Strings.RESUME}</NavLink>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default TopNavBar;