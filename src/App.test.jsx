import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import Strings from './res/strings';

test('renders hero, navbar links, and all H2 sections', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByRole('heading', { level: 1, name: Strings.NAME })).toBeInTheDocument();

  const expectedH2Sections = [
    Strings.ABOUT_TITLE,
    Strings.WSJ,
    Strings.OPEN_SOURCE,
    Strings.PLAYBOOK_MOBILE_TITLE,
    Strings.PLAYBOOK_AI_TITLE,
    Strings.PLAYBOOK_TITLE,
    Strings.LANGUAGES_TITLE,
    Strings.THANKS,
  ];
  for (const title of expectedH2Sections) {
    expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
  }

  await user.click(screen.getByRole('button', { name: Strings.PLAYBOOKS_TITLE }));
  expect(screen.getByRole('link', { name: Strings.PLAYBOOK_MOBILE_NAV })).toHaveAttribute('href', '#playbook-mobile');
  expect(screen.getByRole('link', { name: Strings.PLAYBOOK_AI_NAV })).toHaveAttribute('href', '#playbook-ai');
  expect(screen.getByRole('link', { name: Strings.PLAYBOOK_TRADITIONAL_NAV })).toHaveAttribute('href', '#playbook');
  expect(screen.getByRole('link', { name: Strings.RESUME })).toHaveAttribute('href', Strings.URL_RESUME);
});

test('renders all ContentRow titles including accordion case studies', async () => {
  const user = userEvent.setup();
  render(<App />);

  const expectedContentRowTitles = [
    Strings.KEY_RESULTS_TITLE,
    Strings.PLATFORM_TITLE,
    Strings.WEBSHOP_TITLE,
    Strings.REDESIGN_TITLE,
    Strings.PLAYBOOK_UNIDIRECTIONAL_TITLE,
    Strings.PLAYBOOK_CLEAN_TITLE,
    Strings.PLAYBOOK_AI_HORSEMEN_TITLE,
    Strings.PLAYBOOK_AI_BOBKT_TITLE,
    Strings.PLAYBOOK_AI_AGENTIC_TITLE,
    Strings.PLAYBOOK_AI_LIFECYCLE_TITLE,
    Strings.SEE_YOU,
  ];
  for (const title of expectedContentRowTitles) {
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  }

  const expectedInsetHeadlines = [
    Strings.PLAYBOOK_THREE_ENV_TEST,
    Strings.PLAYBOOK_APP_BRANCHING_STRATEGY,
    Strings.PLAYBOOK_TEST_PYRAMID_5_HEADLINE,
  ];
  for (const headline of expectedInsetHeadlines) {
    expect(screen.getByRole('heading', { level: 3, name: headline })).toBeInTheDocument();
  }

  await user.click(screen.getByRole('button', { name: Strings.PROJECT_SNAPSHOTS_ACCORDION_TITLE }));
  for (const title of [Strings.ARCH_TITLE, Strings.UI_TITLE, Strings.GRAPH_TITLE]) {
    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument();
  }
});

test('renders all Open Source and Discovery card titles', () => {
  const { container } = render(<App />);

  const cardTitles = Array.from(container.querySelectorAll('.card-title')).map((el) => el.textContent);
  const expectedCardTitles = [
    Strings.BOBKT_SKILLS_TITLE,
    Strings.MET_TITLE,
    Strings.COMPOSE_TITLE,
    Strings.PLAYBOOK_DISCOVERY_PRODUCT_TITLE,
    Strings.PLAYBOOK_DISCOVERY_DESIGN_TITLE,
    Strings.PLAYBOOK_DISCOVERY_ENGINEERING_TITLE,
    Strings.PLAYBOOK_DISCOVERY_ACCEPTANCE_TITLE,
  ];

  expect(cardTitles).toEqual(expectedCardTitles);
});

test('renders About section with lead first paragraph and body paragraphs', () => {
  render(<App />);

  const leadParagraph = screen.getByText(Strings.ABOUT_DESCRIPTION);
  expect(leadParagraph).toBeInTheDocument();
  expect(leadParagraph).toHaveClass('lead');

  for (const text of [
    Strings.ABOUT_DESCRIPTION_P1,
    Strings.ABOUT_DESCRIPTION_P2,
    Strings.ABOUT_DESCRIPTION_P3,
  ]) {
    const paragraph = screen.getByText(text);
    expect(paragraph).toBeInTheDocument();
    expect(paragraph).not.toHaveClass('lead');
  }
});
