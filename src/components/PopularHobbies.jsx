import React from 'react';
import { Link } from 'react-router';
import SectionHeading from '../ui/SectionHeading';

const HOBBIES = ['Photography', 'Reading', 'Hiking', 'Cooking', 'Board Games', 'Drawing & Painting'];

const PopularHobbies = () => (
    <section className="bg-base-200 px-4 lg:px-12 py-14">
        <SectionHeading title="Popular hobbies" note="Pick one to see its groups" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {HOBBIES.map((hobby) => (
                <Link key={hobby} to={`/groups?category=${encodeURIComponent(hobby)}`} className="btn btn-lg h-20 bg-base-100">
                    {hobby}
                </Link>
            ))}
        </div>
    </section>
);

export default PopularHobbies;
