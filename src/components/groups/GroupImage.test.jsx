import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { expect, it } from 'vitest';
import GroupImage from './GroupImage';
import fallback from '../../assets/HobbyCard.webp';

const image = (src) => render(<GroupImage src={src} />).container.querySelector('img');

it('uses the default picture when a group has none', () => {
    expect(image('')).toHaveAttribute('src', fallback);
});

it('switches to the default picture when the link is dead', () => {
    const img = image('https://example.com/gone.jpg');
    expect(img).toHaveAttribute('src', 'https://example.com/gone.jpg');
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', fallback);
});
