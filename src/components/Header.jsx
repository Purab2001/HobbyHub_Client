import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import slider1 from '../assets/slider1.webp';
import slider2 from '../assets/slider2.webp';
import slider3 from '../assets/slider3.webp';

const SLIDES = [
    {
        title: 'Discover local hobbies',
        text: 'Find groups of people who share your interests and passions in your local area.',
        label: 'Explore groups',
        to: '/groups',
        image: slider1,
    },
    {
        title: 'Connect with enthusiasts',
        text: 'Join communities of like-minded people who share your passion.',
        label: 'Browse events',
        to: '/events',
        image: slider2,
    },
    {
        title: 'Share your passions',
        text: 'Create your own group and invite others to your favourite activities.',
        label: 'Create a group',
        to: '/dashboard/create-groups',
        image: slider3,
    },
];

const Header = () => {
    const [active, setActive] = useState(0);
    // Stops for good once someone picks a slide, and never starts with reduced motion.
    const [auto, setAuto] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    const slide = SLIDES[active];

    useEffect(() => {
        if (!auto) return undefined;
        const timer = setInterval(() => setActive((index) => (index + 1) % SLIDES.length), 7000);
        return () => clearInterval(timer);
    }, [auto]);

    return (
        <section className="grid md:grid-cols-2 border-b border-base-300" aria-roledescription="carousel">
            <div className="flex flex-col justify-center items-start gap-5 px-4 lg:px-12 py-10 md:py-14">
                <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-none md:min-h-[2em]">{slide.title}</h1>
                <p className="text-lg text-base-content/80 max-w-md md:min-h-[3.5rem]">{slide.text}</p>
                <Link to={slide.to} className="btn btn-primary btn-lg">{slide.label}</Link>
                <div className="join">
                    {SLIDES.map((item, index) => (
                        <button
                            key={item.title}
                            type="button"
                            className={`join-item btn btn-sm ${index === active ? 'btn-primary' : ''}`}
                            aria-label={`Show slide ${index + 1}`}
                            aria-current={index === active}
                            onClick={() => {
                                setActive(index);
                                setAuto(false);
                            }}
                        >
                            {index + 1}
                        </button>
                    ))}
                </div>
            </div>
            <div className="relative min-h-64 md:min-h-[26rem]">
                <img src={slide.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </div>
        </section>
    );
};

export default Header;
