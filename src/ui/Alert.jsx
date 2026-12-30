import React from 'react';

// The dialog library is downloaded the first time a dialog is needed.
const showAlert = async ({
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
    const [{ default: Swal }, { default: withReactContent }] = await Promise.all([
        import('sweetalert2'),
        import('sweetalert2-react-content'),
    ]);
    return withReactContent(Swal).fire({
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