import React, { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import GroupForm from './groups/GroupForm';
import { useUpdateGroup } from '../hooks/useGroups';

const UpdateModal = ({ group, onClose }) => {
    const dialogRef = useRef(null);
    const updateGroup = useUpdateGroup();

    // A native dialog handles focus and the Escape key for us.
    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();
        return () => dialog.close();
    }, []);

    const handleSubmit = async (values) => {
        await updateGroup.mutateAsync({ id: group._id, ...values });
        toast.success('Group updated');
        onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby="update-group-title"
            onCancel={(e) => {
                e.preventDefault();
                onClose();
            }}
        >
            <div className="modal-box max-w-2xl">
                <h2 id="update-group-title" className="text-2xl font-bold tracking-tight mb-6">Edit group</h2>
                <GroupForm group={group} submitLabel="Save changes" onSubmit={handleSubmit} onCancel={onClose} />
            </div>
        </dialog>
    );
};

export default UpdateModal;
