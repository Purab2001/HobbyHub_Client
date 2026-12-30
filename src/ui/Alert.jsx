import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import React from 'react';

const MySwal = withReactContent(Swal);

const showAlert = ({
    title,
    text = '',
    icon = 'success',
    confirmButtonText = 'OK',
    showCancelButton = false,
    cancelButtonText = 'Cancel',
    customClass = {},
    onConfirm,
    onCancel,
}) => {
    return MySwal.fire({
        title: <span className="text-xl font-semibold">{title}</span>,
        html: <div className="mb-6">{text}</div>,
        icon,
        showConfirmButton: true,
        showCancelButton: showCancelButton,
        confirmButtonText: confirmButtonText,
        cancelButtonText: cancelButtonText,
        background: 'var(--color-base-100)',
        color: 'var(--color-base-content)',
        customClass: {
            popup: 'rounded-box shadow-xl',
            confirmButton: 'btn btn-primary min-w-24',
            cancelButton: 'btn btn-outline min-w-24',
            actions: 'gap-3',
            ...customClass,
        },
        buttonsStyling: false
    }).then((result) => {
        if (result.isConfirmed && onConfirm) {
            onConfirm(result);
        } else if (
            result.isDismissed &&
            onCancel &&
            (result.dismiss === Swal.DismissReason.cancel ||
                result.dismiss === Swal.DismissReason.backdrop ||
                result.dismiss === Swal.DismissReason.esc)
        ) {
            onCancel(result);
        }
        return result;
    });
};

export default showAlert;