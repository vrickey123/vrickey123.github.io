import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders portfolio heading and main sections', async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /vince rickey/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^about$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^wsj$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^open source$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^playbook \| traditional$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^playbook \| mobile engineering$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^playbook \| ai$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^languages & tools$/i })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: /^playbooks$/i }));
  expect(screen.getByRole('link', { name: /^traditional$/i })).toHaveAttribute('href', '#playbook');
  expect(screen.getByRole('link', { name: /^mobile engineering$/i })).toHaveAttribute('href', '#playbook-mobile');
  expect(screen.getByRole('link', { name: /^ai$/i })).toHaveAttribute('href', '#playbook-ai');
  expect(screen.getByRole('link', { name: /resume/i })).toBeInTheDocument();
});
