import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { ApiError } from '../../lib/api';
import { ThemeProvider } from '../../context/ThemeProvider';
import GroupForm from './GroupForm';

const group = {
    groupName: 'Hikers', category: 'Hiking', description: 'Trails', location: 'Dhaka',
    maxMembers: 10, startDate: '2027-01-15', imageUrl: '',
};
const show = (props) => render(<ThemeProvider><GroupForm submitLabel="Save" {...props} /></ThemeProvider>);

it('fills in the group being edited and submits changes', async () => {
    const onSubmit = vi.fn().mockResolvedValue();
    show({ group, onSubmit });
    const name = screen.getByLabelText('Group name');
    await userEvent.clear(name);
    await userEvent.type(name, 'Climbers');
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onSubmit).toHaveBeenCalledWith({ ...group, groupName: 'Climbers' });
});

it('shows server errors beside the field and keeps what was typed', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new ApiError('Check the form', 400, { location: 'Too long' }));
    show({ group, onSubmit });
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Too long')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Check the form');
    expect(screen.getByLabelText('Location', { exact: false })).toHaveValue('Dhaka');
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
});
