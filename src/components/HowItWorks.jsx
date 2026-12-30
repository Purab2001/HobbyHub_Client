import React from 'react';
import { Link } from 'react-router';
import SectionHeading from '../ui/SectionHeading';

const STEPS = [
    ['Discover', 'Browse hobby groups meeting in your area.'],
    ['Join', 'Sign up and join the groups that fit your interests and schedule.'],
    ['Connect', 'Meet people and grow your hobby together.'],
];

const HowItWorks = () => (
    <section className="px-4 lg:px-12 py-14">
        <SectionHeading title="How it works" note="Three steps" />
        <ol className="steps steps-vertical md:steps-horizontal w-full">
            {STEPS.map(([title, text]) => (
                <li key={title} className="step step-primary">
                    <span className="text-left md:text-center">
                        <b className="block text-lg">{title}</b>
                        <span className="block text-base-content/70 max-w-xs">{text}</span>
                    </span>
                </li>
            ))}
        </ol>
        <div className="text-center mt-8">
            <Link to="/dashboard/create-groups" className="btn btn-primary">Create your own group</Link>
        </div>
    </section>
);

export default HowItWorks;
