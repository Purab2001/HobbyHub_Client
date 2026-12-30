import React from 'react';
import { Link } from 'react-router';
import EmptyState from '../../ui/EmptyState';
import ErrorMessage from '../../ui/ErrorMessage';
import LoadingSpinner from '../../ui/LoadingSpinner';
import PageHeading from '../../ui/PageHeading';
import GroupFilters from '../../components/groups/GroupFilters';
import GroupList from '../../components/groups/GroupList';
import Pagination from '../../components/groups/Pagination';
import { useGroups } from '../../hooks/useGroups';
import { useGroupFilters } from '../../hooks/useGroupFilters';
import { useTitle } from '../../hooks/useTitle';

const PAGE_SIZE = 15;

const BrowseGroups = () => {
    useTitle('Browse groups');
    const filters = useGroupFilters();
    const { search, category, page } = filters;
    const { data, isPending, error, refetch } = useGroups({ search, category, page, limit: PAGE_SIZE });

    return (
        <>
            <PageHeading title="Browse groups" note={data && `${data.total} ${data.total === 1 ? 'group' : 'groups'}`} />
            <GroupFilters filters={filters} />

            {isPending ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage error={error} onRetry={refetch} />
            ) : data.items.length === 0 ? (
                <EmptyState text="No groups found." />
            ) : (
                <>
                    <GroupList
                        groups={data.items}
                        renderActions={(group) => (
                            <Link to={`/groups/${group._id}`} aria-label={`View ${group.groupName}`} className="btn btn-sm btn-outline">
                                View
                            </Link>
                        )}
                    />
                    <Pagination page={page} totalPages={data.totalPages} onChange={filters.setPage} />
                </>
            )}
        </>
    );
};

export default BrowseGroups;
