import React from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import PageHeading from '../ui/PageHeading';
import GroupForm from '../components/groups/GroupForm';
import { useCreateGroup } from '../hooks/useGroups';
import { useTitle } from '../hooks/useTitle';

const CreateGroups = () => {
    useTitle('Start a group');
    const navigate = useNavigate();
    const createGroup = useCreateGroup();

    const handleSubmit = async (values) => {
        const group = await createGroup.mutateAsync(values);
        toast.success('Your group is live');
        navigate(`/groups/${group._id}`);
    };

    return (
        <div className="max-w-3xl">
            <PageHeading title="Start a group" note="Your group is public as soon as you create it." />
            <GroupForm submitLabel="Create group" onSubmit={handleSubmit} />
        </div>
    );
};

export default CreateGroups;
