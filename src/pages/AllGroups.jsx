import React from 'react';
import Button from '../ui/Button';
import LoadingSpinner from '../ui/LoadingSpinner';
import ErrorMessage from '../ui/ErrorMessage';
import GroupCard from '../components/groups/GroupCard';
import GroupFilters from '../components/groups/GroupFilters';
import Pagination from '../components/groups/Pagination';
import { useGroups } from '../hooks/useGroups';
import { useGroupFilters } from '../hooks/useGroupFilters';

const PAGE_SIZE = 8;

const AllGroups = () => {
    const filters = useGroupFilters();
    const { search, category, page } = filters;
    const { data, isPending, isPlaceholderData, error, refetch } = useGroups({ search, category, page, limit: PAGE_SIZE });

    return (
        <section className="bg-base-200 min-h-[calc(100vh-65px)]">
            <div className="px-6 md:px-12 lg:px-24 py-16 container mx-auto">
                <div className="flex flex-col xl:flex-row md:items-center xl:justify-between gap-6 mb-8">
                    <div className="text-center xl:text-left">
                        <h1 className="text-3xl font-bold mb-1">All Hobby Groups</h1>
                        <p className="opacity-80">Browse and explore all available groups. Find your next hobby community!</p>
                    </div>
                    <GroupFilters filters={filters} />
                </div>

                {isPending ? (
                    <LoadingSpinner />
                ) : error ? (
                    <ErrorMessage error={error} onRetry={refetch} />
                ) : data.items.length === 0 ? (
                    <div className="text-center py-10">
                        {search || category || page > 1 ? (
                            <>
                                <p className="text-lg mb-4">No groups match your search.</p>
                                <Button variant="outline" onClick={filters.clear}>Clear Filters</Button>
                            </>
                        ) : (
                            <p className="text-lg">No groups available at the moment.</p>
                        )}
                    </div>
                ) : (
                    <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {data.items.map((group) => <GroupCard key={group._id} group={group} />)}
                        </div>
                        <Pagination page={page} totalPages={data.totalPages} onChange={filters.setPage} />
                    </div>
                )}
            </div>
        </section>
    );
};

export default AllGroups;
