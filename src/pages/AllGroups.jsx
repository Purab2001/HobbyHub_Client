import React from 'react';
import { Link } from 'react-router';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import ErrorMessage from '../ui/ErrorMessage';
import LoadingSpinner from '../ui/LoadingSpinner';
import PageHeading from '../ui/PageHeading';
import GroupCard from '../components/groups/GroupCard';
import GroupFilters from '../components/groups/GroupFilters';
import Pagination from '../components/groups/Pagination';
import { useGroups } from '../hooks/useGroups';
import { useGroupFilters } from '../hooks/useGroupFilters';
import { useTitle } from '../hooks/useTitle';

const PAGE_SIZE = 8;

const AllGroups = () => {
    useTitle('Groups');
    const filters = useGroupFilters();
    const { search, category, page } = filters;
    const { data, isPending, isPlaceholderData, error, refetch } = useGroups({ search, category, page, limit: PAGE_SIZE });

    return (
        <section className="min-h-[calc(100vh-65px)] max-w-7xl mx-auto px-4 lg:px-12 py-10">
            <PageHeading title="Groups" note="Find people nearby who share your hobby.">
                <Link to="/dashboard/create-groups" className="btn btn-primary">Start a group</Link>
            </PageHeading>
            <GroupFilters filters={filters} />

            {isPending ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage error={error} onRetry={refetch} />
            ) : data.items.length === 0 ? (
                search || category || page > 1 ? (
                    <EmptyState text="No groups match your search.">
                        <Button variant="outline" onClick={filters.clear}>Clear filters</Button>
                    </EmptyState>
                ) : (
                    <EmptyState text="There are no groups yet. Start the first one." />
                )
            ) : (
                <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                    <p className="text-sm text-base-content/70 mb-4">{data.total} {data.total === 1 ? 'group' : 'groups'}</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {data.items.map((group) => <GroupCard key={group._id} group={group} />)}
                    </div>
                    <Pagination page={page} totalPages={data.totalPages} onChange={filters.setPage} />
                </div>
            )}
        </section>
    );
};

export default AllGroups;
