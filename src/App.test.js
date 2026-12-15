import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows login form by default', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /welcome back/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  expect(screen.queryByLabelText(/full name/i)).not.toBeInTheDocument();
});

test('switches to signup and validates required name', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /sign up/i }));
  expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'user@example.com' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } });
  fireEvent.click(screen.getByRole('button', { name: /create account/i }));
  expect(screen.getByRole('status')).toHaveTextContent(/enter your name/i);
});

test('validates email and password before showing demo message', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'bad-email' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'short' } });
  fireEvent.click(screen.getByRole('button', { name: /sign in/i }));
  expect(screen.getByRole('status')).toHaveTextContent(/valid email/i);
});
