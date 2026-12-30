import React from 'react';
import { Link } from 'react-router';
import { FaEye } from 'react-icons/fa';
import LoadingSpinner from '../../ui/LoadingSpinner';
import ErrorMessage from '../../ui/ErrorMessage';
import GroupFilters from '../../components/groups/GroupFilters';
import GroupTable from '../../components/groups/GroupTable';
import Pagination from '../../components/groups/Pagination';
import { useGroups } from '../../hooks/useGroups';
import { useGroupFilters } from '../../hooks/useGroupFilters';

const PAGE_SIZE = 15;

const BrowseGroups = () => {
    const filters = useGroupFilters();
    const { search, category, page } = filters;
    const { data, isPending, error, refetch } = useGroups({ search, category, page, limit: PAGE_SIZE });

    return (
        <div className="container mx-auto min-h-[calc(100vh-65px)] px-6 md:px-12 py-16">
            <div className="flex flex-col xl:flex-row justify-between items-center mb-6 gap-4 text-center xl:text-left">
                <div>
                    <h1 className="text-3xl font-bold mb-2">All Groups{data && ` (${data.total})`}</h1>
                    <p className="opacity-80">Browse and explore all available groups</p>
                </div>
                <GroupFilters filters={filters} />
            </div>

            {isPending ? (
                <LoadingSpinner />
            ) : error ? (
                <ErrorMessage error={error} onRetry={refetch} />
            ) : data.items.length === 0 ? (
                <p className="text-center py-10 bg-base-100 rounded-lg shadow-sm">No groups found.</p>
            ) : (
                <>
                    <GroupTable
                        groups={data.items}
                        renderActions={(group) => (
                            <Link
                                to={`/groups/${group._id}`}
                                aria-label={`View ${group.groupName}`}
                                className="btn btn-sm btn-outline shadow-none"
                            >
                                <FaEye />
                            </Link>
                        )}
                    />
                    <Pagination page={page} totalPages={data.totalPages} onChange={filters.setPage} />
                </>
            )}
        </div>
    );
};

export default BrowseGroups;
