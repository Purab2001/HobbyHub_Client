import React from 'react';
import { HiUserGroup } from 'react-icons/hi';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import GroupForm from '../components/groups/GroupForm';
import { useCreateGroup } from '../hooks/useGroups';

const CreateGroups = () => {
    const navigate = useNavigate();
    const createGroup = useCreateGroup();

    const handleSubmit = async (values) => {
        const group = await createGroup.mutateAsync(values);
        toast.success('Your group is live');
        navigate(`/groups/${group._id}`);
    };

    return (
        <div className="bg-base-100 px-6 md:px-12 lg:px-24 py-16">
            <div className="text-center mb-8">
                <div className="mx-auto bg-base-200 w-14 h-14 flex items-center justify-center rounded-full mb-4">
                    <HiUserGroup className="h-8 w-8" />
                </div>
                <h1 className="text-3xl font-bold mb-2">Create a New Group</h1>
                <p className="opacity-80">Start a community around your favorite hobby</p>
            </div>
            <GroupForm submitLabel="Create Group" onSubmit={handleSubmit} />
        </div>
    );
};

export default CreateGroups;
