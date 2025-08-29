import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Localbox Miner title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Localbox Miner/i);
  expect(titleElement).toBeInTheDocument();
});