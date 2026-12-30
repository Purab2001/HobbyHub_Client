import React from 'react';
import { Link } from 'react-router';
import SectionHeading from '../ui/SectionHeading';
import { useAuth } from '../hooks/useAuth';
import image from '../assets/slider3.webp';
import { useTitle } from '../hooks/useTitle';

const VALUES = [
    ['Community', 'We foster genuine connections and support among hobbyists.'],
    ['Passion', 'We celebrate the joy and creativity hobbies bring to life.'],
    ['Inclusion', 'Everyone is welcome, regardless of background or experience.'],
    ['Growth', 'We encourage learning, sharing and personal development.'],
];

const FEATURES = [
    ['Find events', 'See what is on by day, hobby or distance, in a list or on a map.', '/events', 'Browse events'],
    ['Join groups', 'Meet people who share your hobby and talk to them in the group chat.', '/groups', 'Explore groups'],
    ['Run your own', 'Start a group, plan events and choose moderators to help you.', '/dashboard/create-groups', 'Start a group'],
];

const AboutUs = () => {
    useTitle('About');
    const { user } = useAuth();

    return (
        <>
            <section className="grid md:grid-cols-2 border-b border-base-300">
                <div className="flex flex-col justify-center items-start gap-5 px-4 lg:px-12 py-10 md:py-14">
                    <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight">Connecting communities through shared passions</h1>
                    <p className="text-lg text-base-content/80 max-w-xl">
                        HobbyHub brings people together to discover, share and grow through their favourite hobbies.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {!user && <Link to="/register" className="btn btn-primary btn-lg">Join free</Link>}
                        <Link to="/groups" className={`btn btn-lg ${user ? 'btn-primary' : 'btn-outline'}`}>Explore groups</Link>
                    </div>
                </div>
                <img src={image} alt="" className="w-full h-64 md:h-full md:max-h-[28rem] object-cover" />
            </section>

            <div className="max-w-6xl mx-auto px-4 lg:px-12 py-14 space-y-16">
                <div className="grid md:grid-cols-2 gap-10">
                    <section>
                        <SectionHeading title="Our mission" />
                        <p className="text-lg text-base-content/80">
                            To bring people together through their hobbies and interests, building friendships and personal growth.
                        </p>
                    </section>
                    <section>
                        <SectionHeading title="Our vision" />
                        <p className="text-lg text-base-content/80">
                            A place where anyone can find people nearby who love the same things they do.
                        </p>
                    </section>
                </div>

                <section>
                    <SectionHeading title="What you can do here" />
                    <div className="grid md:grid-cols-3 gap-5">
                        {FEATURES.map(([title, text, to, label]) => (
                            <article key={title} className="card card-border">
                                <div className="card-body">
                                    <h3 className="card-title">{title}</h3>
                                    <p className="text-base-content/80">{text}</p>
                                    <Link to={to} className="link link-primary font-semibold mt-2">{label}</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section>
                    <SectionHeading title="Our values" />
                    <dl className="grid sm:grid-cols-2 gap-x-12">
                        {VALUES.map(([title, text]) => (
                            <div key={title} className="border-b border-base-300 py-4">
                                <dt className="text-lg font-bold">{title}</dt>
                                <dd className="text-base-content/80">{text}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>
        </>
    );
};

export default AboutUs;
