import { render, screen } from '@testing-library/react';
import App from './App';
import { UserProvider } from './context/UserContext';

test('renders users title', () => {
  render(
    <UserProvider>
      <App />
    </UserProvider>
  );
  const title = screen.getByText(/users/i);
  expect(title).toBeInTheDocument();
});
