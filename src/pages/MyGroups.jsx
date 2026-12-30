import React, { useState } from 'react';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../ui/Button';
import EmptyState from '../ui/EmptyState';
import ErrorMessage from '../ui/ErrorMessage';
import LoadingSpinner from '../ui/LoadingSpinner';
import PageHeading from '../ui/PageHeading';
import SectionHeading from '../ui/SectionHeading';
import showAlert from '../ui/Alert';
import GroupList from '../components/groups/GroupList';
import UpdateModal from '../components/UpdateModal';
import VerifyEmailNotice from '../components/VerifyEmailNotice';
import { useDeleteGroup, useMyGroups } from '../hooks/useGroups';
import { useTitle } from '../hooks/useTitle';

const MyGroups = () => {
    useTitle('My groups');
    const { data, isPending, error, refetch } = useMyGroups();
    const deleteGroup = useDeleteGroup();
    const [editing, setEditing] = useState(null);

    const handleDelete = (group) => {
        showAlert({
            title: 'Delete group',
            text: `Delete "${group.groupName}"? This cannot be undone.`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Delete',
            onConfirm: () =>
                deleteGroup.mutate(group._id, {
                    onSuccess: () => toast.success('Group deleted'),
                    onError: (err) => toast.error(err.message),
                }),
        });
    };

    if (isPending) return <LoadingSpinner />;
    if (error) return <ErrorMessage error={error} onRetry={refetch} />;

    const owned = data.items.filter((group) => group.role === 'owner');
    const joined = data.items.filter((group) => group.role !== 'owner');

    return (
        <>
            {editing && <UpdateModal group={editing} onClose={() => setEditing(null)} />}
            <PageHeading title="My groups" note="Manage your own groups and see the ones you joined.">
                <Link to="/dashboard/create-groups" className="btn btn-primary">Start a group</Link>
            </PageHeading>
            <VerifyEmailNotice />

            <section className="mb-12">
                <SectionHeading title="Groups you own" />
                {owned.length === 0 ? (
                    <EmptyState text="You haven't created any groups yet." />
                ) : (
                    <GroupList
                        groups={owned}
                        renderActions={(group) => (
                            <>
                                <Link
                                    to={`/groups/${group._id}?tab=members`}
                                    className="btn btn-sm btn-outline"
                                    aria-label={`Members of ${group.groupName}`}
                                >
                                    Members
                                </Link>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    aria-label={`Edit ${group.groupName}`}
                                    onClick={() => setEditing(group)}
                                >
                                    Edit
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(group)}
                                    className="btn btn-sm btn-outline btn-error"
                                    aria-label={`Delete ${group.groupName}`}
                                >
                                    Delete
                                </button>
                            </>
                        )}
                    />
                )}
            </section>

            <section>
                <SectionHeading title="Groups you joined" />
                {joined.length === 0 ? (
                    <EmptyState text="You haven't joined any groups yet.">
                        <Link to="/groups" className="btn btn-outline">Find a group</Link>
                    </EmptyState>
                ) : (
                    <GroupList
                        groups={joined}
                        renderActions={(group) => (
                            <Link to={`/groups/${group._id}`} className="btn btn-sm btn-outline" aria-label={`View ${group.groupName}`}>
                                View
                            </Link>
                        )}
                    />
                )}
            </section>
        </>
    );
};

export default MyGroups;
