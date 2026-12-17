import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../LandingPage/home/Hero';

describe('Hero Component', () => {
    test('Renders Hero Image', () => {
        render(<Hero />);

        const heroImage = screen.getByAltText('Hero Image');

        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute(
            'src',
            'media/images/homeHero.png'
        );
    });
});
