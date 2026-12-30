import React from 'react';
import { Link, NavLink } from 'react-router';
import { useTitle } from '../hooks/useTitle';

const PAGES = {
    help: {
        title: 'Help center',
        sections: [
            ['How do I find a group?', 'Open Groups, then search by name or place, or pick a category.'],
            ['How do I create a group?', 'Choose Start a group and sign in. Your group is public as soon as you save it.'],
            ['How do I join or leave a group?', 'Open the group and choose Join group. You can leave from the same page.'],
            ['I forgot my password', 'Choose Forgot password? on the log in page and we will email you a reset link.'],
            ['How do I change or delete my group?', 'Go to My groups in your dashboard. Only the group owner can change or delete it.'],
            ['How do I RSVP to an event?', 'Open the event and choose I\u2019m going. If you are not in the group yet, the same button also joins it. When it is full you can join the waiting list and will be told if a place opens.'],
            ['Who can create events?', 'The group owner and moderators, from the Events tab of the group.'],
            ['Who can manage members?', 'The owner can appoint moderators, remove members and transfer ownership. Moderators can remove members. Open the Members tab of your group.'],
            ['Why is a group I created missing?', 'If you made it some time ago, verify your email address from My groups to get it back.'],
        ],
    },
    guidelines: {
        title: 'Community guidelines',
        sections: [
            ['Be kind', 'Treat people with respect. Harassment, hate speech and discrimination are not allowed.'],
            ['Be honest', 'Describe your group accurately and keep its details up to date.'],
            ['Stay on topic', 'Do not use groups for spam or unrelated advertising.'],
            ['Meet safely', 'Choose public places for first meetups, and tell someone you trust where you are going.'],
        ],
    },
    privacy: {
        title: 'Privacy policy',
        sections: [
            ['What we store', 'Your name, email address, profile photo, any bio, city and interests you add, the groups you create or join, your event replies, chat messages and reports.'],
            ['What other people see', 'Anyone can see your name, photo, bio, city, interests and groups on your profile, in member lists and in lists of who is coming to an event. Chat messages are visible to members of that group. We do not show your email address to other users.'],
            ['Your location', 'We ask for it only when you choose Near me. It is rounded to about a kilometre, used for that search and not saved.'],
            ['Maps and addresses', 'Maps come from OpenStreetMap, so your browser contacts their servers when a map is shown. Event venues are sent to OpenStreetMap to find them on the map.'],
            ['Services we use', 'Google Firebase handles sign-in, MongoDB Atlas stores our data, Cloudinary stores uploaded images, and Vercel runs our server.'],
            ['On your device', 'Your browser remembers your theme and keeps you signed in. We do not use advertising trackers.'],
        ],
    },
    terms: {
        title: 'Terms of service',
        note: 'Last updated: June 26, 2025',
        intro: 'By using HobbyHub, you agree to these terms. They keep our groups safe, inclusive and enjoyable for everyone.',
        sections: [
            ['Community guidelines', [
                'Be respectful and courteous to all members.',
                'Embrace diversity and foster an inclusive environment.',
                'Help create a safe space for sharing hobbies and interests.',
            ]],
            ['Group management', [
                'Group creators and leaders are responsible for maintaining a positive group culture.',
                'Events and activities must comply with local laws and platform policies.',
                'Promote collaboration and constructive feedback within your group.',
            ]],
            ['User conduct', [
                'No harassment, hate speech, or discrimination of any kind.',
                'Do not spam, advertise, or solicit in groups or messages.',
                "Report inappropriate behavior using the platform's reporting tools.",
            ]],
            ['Content and privacy', [
                'Share only content you have the rights to post.',
                'Respect the privacy of other members. Do not share personal information without consent.',
                'All user data is handled according to our privacy policy.',
            ]],
            ['Account and security', [
                'Keep your account information secure and do not share your password.',
                'Notify us immediately of any unauthorized account activity.',
                'Accounts may be suspended or terminated for violations of these terms.',
            ]],
            ['Platform usage', [
                'Use HobbyHub for its intended purpose: connecting through hobbies and interests.',
                'Do not attempt to disrupt or misuse the platform or its services.',
                'We reserve the right to update these terms as needed. Continued use constitutes acceptance of any changes.',
            ]],
        ],
    },
};

const InfoPage = ({ page }) => {
    const { title, note, intro, sections } = PAGES[page];
    useTitle(title);
    return (
        <div className="min-h-[calc(100vh-65px)] max-w-6xl mx-auto px-4 lg:px-12 py-10 grid lg:grid-cols-[14rem_minmax(0,1fr)] gap-x-12 gap-y-8 content-start">
            <nav aria-label="Help and policies">
                <ul className="menu menu-horizontal lg:menu-vertical gap-1 p-0 w-full lg:sticky lg:top-24">
                    {Object.entries(PAGES).map(([key, item]) => (
                        <li key={key}>
                            <NavLink to={`/${key}`} className={({ isActive }) => (isActive ? 'menu-active' : '')}>{item.title}</NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <article className="max-w-3xl">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{title}</h1>
                {note && <p className="text-sm text-base-content/70 mt-2">{note}</p>}
                {intro && <p className="text-lg text-base-content/80 mt-4">{intro}</p>}
                <div className="border-t-2 border-base-content mt-6">
                    {sections.map(([heading, body]) => (
                        <section key={heading} className="border-b border-base-300 py-5">
                            <h2 className="text-lg font-bold mb-1">{heading}</h2>
                            {Array.isArray(body) ? (
                                <ul className="list-disc pl-5 space-y-1 text-base-content/80">
                                    {body.map((item) => <li key={item}>{item}</li>)}
                                </ul>
                            ) : (
                                <p className="text-base-content/80">{body}</p>
                            )}
                        </section>
                    ))}
                </div>
                {page !== 'help' && (
                    <p className="text-base-content/70 mt-6">
                        Have a question? See the <Link to="/help" className="link link-primary">help center</Link>.
                    </p>
                )}
            </article>
        </div>
    );
};

export default InfoPage;
