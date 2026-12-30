import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import GroupCard from './groups/GroupCard';
import { useGroups } from '../hooks/useGroups';

const FeaturedGroups = () => {
    const { data, isPending, error, refetch } = useGroups({ limit: 6 });

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const featuredGroups = data.items;

    return (
        <motion.section
            className="py-16 bg-base-200"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
        >
            <div className="px-6 md:px-12 lg:px-24 container mx-auto">
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-2">Featured Hobby Groups</h2>
                    <p className="text-lg opacity-70">
                        The newest groups on HobbyHub. Find people who share your passion.
                    </p>
                </div>

                {featuredGroups.length === 0 ? (
                    <div className="text-center py-10">
                        <p>No featured groups available at the moment.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredGroups.map(group => (
                            <motion.div
                                key={group._id}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <GroupCard group={group} />
                            </motion.div>
                        ))}
                    </div>
                )}

                <div className="flex justify-center mt-12">
                    <Link to="/groups">
                        <Button variant="primary" size='lg'>View All Groups</Button>
                    </Link>
                </div>
            </div>
        </motion.section>
    );
};

export default FeaturedGroups;