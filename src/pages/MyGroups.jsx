import React, { useState } from 'react';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router';
import { toast } from 'react-toastify';
import Button from '../ui/Button';
import ErrorMessage from '../ui/ErrorMessage';
import LoadingSpinner from '../ui/LoadingSpinner';
import showAlert from '../ui/Alert';
import GroupTable from '../components/groups/GroupTable';
import UpdateModal from '../components/UpdateModal';
import VerifyEmailNotice from '../components/VerifyEmailNotice';
import { useDeleteGroup, useMyGroups } from '../hooks/useGroups';

const MyGroups = () => {
    const { data, isPending, error, refetch } = useMyGroups();
    const deleteGroup = useDeleteGroup();
    const [editing, setEditing] = useState(null);

    const handleDelete = (group) => {
        showAlert({
            title: 'Delete Group',
            text: `Are you sure you want to delete "${group.groupName}"? This action cannot be undone.`,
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
        <div className="container mx-auto min-h-[calc(100vh-65px)] px-6 md:px-12 py-16">
            {editing && <UpdateModal group={editing} onClose={() => setEditing(null)} />}
            <VerifyEmailNotice />

            <div className="flex flex-col sm:flex-row sm:justify-between items-center gap-4 mb-6 text-center sm:text-left">
                <div>
                    <h1 className="text-3xl font-bold mb-2">My Groups</h1>
                    <p className="opacity-80">Manage your own groups and see the ones you joined</p>
                </div>
                <Link to="/dashboard/create-groups" className="btn btn-neutral shadow-none">
                    <FaPlus /> Create New Group
                </Link>
            </div>

            <h2 className="text-xl font-semibold mb-3">Groups you own</h2>
            {owned.length === 0 ? (
                <p className="text-center py-10 bg-base-100 rounded-lg shadow-sm">You haven't created any groups yet.</p>
            ) : (
                <GroupTable
                    groups={owned}
                    renderActions={(group) => (
                        <div className="flex gap-2">
                            <Link to={`/groups/${group._id}?tab=members`} className="btn btn-sm btn-outline shadow-none">
                                Members
                            </Link>
                            <Button size="sm" variant="outline" onClick={() => setEditing(group)}>
                                <FaEdit /> Update
                            </Button>
                            <button
                                onClick={() => handleDelete(group)}
                                className="btn btn-sm btn-outline btn-error shadow-none"
                            >
                                <FaTrash /> Delete
                            </button>
                        </div>
                    )}
                />
            )}

            <h2 className="text-xl font-semibold mt-10 mb-3">Groups you joined</h2>
            {joined.length === 0 ? (
                <p className="text-center py-10 bg-base-100 rounded-lg shadow-sm">
                    You haven't joined any groups yet. <Link to="/groups" className="link">Find one</Link>
                </p>
            ) : (
                <GroupTable
                    groups={joined}
                    renderActions={(group) => (
                        <Link to={`/groups/${group._id}`} className="btn btn-sm btn-outline shadow-none">View</Link>
                    )}
                />
            )}
        </div>
    );
};

export default MyGroups;
