import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi } from 'vitest';
import LoginPage from './LoginPage';
import AdminDashboardPage from './AdminDashboardPage';

// Mock the fetch function
global.fetch = vi.fn();

describe('LoginPage', () => {
  it('should log in an admin with the correct password and redirect to the dashboard', async () => {
    // @ts-ignore
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, token: 'dummy-admin-token' }),
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        </Routes>
      </MemoryRouter>
    );

    const passwordInput = screen.getByLabelText('Password');
    const loginButton = screen.getByRole('button', { name: 'Login' });

    await userEvent.type(passwordInput, '23902390');
    await userEvent.click(loginButton);

    // Check if we are on the dashboard page
    expect(screen.getByText('Admin Dashboard')).toBeInTheDocument();
  });

  it('should show an error message with an incorrect password', async () => {
    // @ts-ignore
    fetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ success: false, message: 'Invalid password.' }),
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>
    );

    const passwordInput = screen.getByLabelText('Password');
    const loginButton = screen.getByRole('button', { name: 'Login' });

    await userEvent.type(passwordInput, 'wrongpassword');
    await userEvent.click(loginButton);

    expect(screen.getByText('Invalid password.')).toBeInTheDocument();
  });
});
