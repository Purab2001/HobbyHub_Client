import React from 'react';
import Header from '../components/Header';
import HomeEvents from '../components/HomeEvents';
import HowItWorks from '../components/HowItWorks';
import PopularHobbies from '../components/PopularHobbies';
import JoinNow from '../components/JoinNow';
import FeaturedGroups from '../components/FeaturedGroups';

// The member quotes section (components/Comments.jsx) stays hidden until there are real quotes.
const Home = () => {
    return (
        <div>
            <Header />
            <HomeEvents />
            <FeaturedGroups />
            <HowItWorks />
            <PopularHobbies />
            <JoinNow />
        </div>
    );
};

export default Home;
