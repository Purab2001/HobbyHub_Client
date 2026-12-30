import React from 'react';

const PAGES = {
    help: {
        title: 'Help Center',
        sections: [
            ['How do I find a group?', 'Open All Groups, then search by name or place, or pick a category.'],
            ['How do I create a group?', 'Sign in, open your dashboard and choose Create Groups. Your group is public as soon as you save it.'],
            ['How do I join or leave a group?', 'Open the group and choose Join Group. You can leave from the same page.'],
            ['How do I change or delete my group?', 'Go to My Groups in your dashboard. Only the group owner can change or delete it.'],
            ['How do I RSVP to an event?', 'Join the group, open the event and choose I\u2019m going. When it is full you can join the waiting list and will be told if a place opens.'],
            ['Who can create events?', 'The group owner and moderators, from the Events tab of the group.'],
            ['Who can manage members?', 'The owner can appoint moderators, remove members and transfer ownership. Moderators can remove members. Open the Members tab of your group.'],
            ['Why is a group I created missing?', 'If you made it some time ago, verify your email address from My Groups to get it back.'],
        ],
    },
    guidelines: {
        title: 'Community Guidelines',
        sections: [
            ['Be kind', 'Treat people with respect. Harassment, hate speech and discrimination are not allowed.'],
            ['Be honest', 'Describe your group accurately and keep its details up to date.'],
            ['Stay on topic', 'Do not use groups for spam or unrelated advertising.'],
            ['Meet safely', 'Choose public places for first meetups, and tell someone you trust where you are going.'],
        ],
    },
    privacy: {
        title: 'Privacy Policy',
        sections: [
            ['What we store', 'Your name, email address, profile photo, any bio, city and interests you add, the groups you create or join, your event replies, chat messages and reports.'],
            ['What other people see', 'Anyone can see your name, photo, bio, city, interests and groups on your profile, in member lists and in lists of who is coming to an event. Chat messages are visible to members of that group. We do not show your email address to other users.'],
            ['Your location', 'We ask for it only when you choose Near me. It is rounded to about a kilometre, used for that search and not saved.'],
            ['Maps and addresses', 'Maps come from OpenStreetMap, so your browser contacts their servers when a map is shown. Event venues are sent to OpenStreetMap to find them on the map.'],
            ['Services we use', 'Google Firebase handles sign-in, MongoDB Atlas stores our data, Cloudinary stores uploaded images, and Vercel runs our server.'],
            ['On your device', 'Your browser remembers your theme and keeps you signed in. We do not use advertising trackers.'],
        ],
    },
};

const InfoPage = ({ page }) => {
    const { title, sections } = PAGES[page];
    return (
        <section className="bg-base-100 min-h-[calc(100vh-65px)] px-6 py-16">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-8">{title}</h1>
                {sections.map(([heading, text]) => (
                    <div key={heading} className="mb-6">
                        <h2 className="text-xl font-semibold mb-2">{heading}</h2>
                        <p className="opacity-80">{text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default InfoPage;
