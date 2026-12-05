import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio heading and main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /vince rickey/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^about$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^wsj$/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /^open source$/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /resume/i })).toBeInTheDocument();
});
