import Swal from 'sweetalert2';

// Horizon UI themed SweetAlert2 config
const swalTheme = {
    customClass: {
        popup: 'rounded-2xl shadow-xl',
        title: 'text-xl font-bold text-gray-800',
        htmlContainer: 'text-gray-600',
        confirmButton: 'px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-400 to-brand-500 shadow-lg shadow-brand-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all',
        cancelButton: 'px-6 py-3 rounded-xl font-semibold text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all',
        actions: 'gap-3',
    },
    buttonsStyling: false,
    showClass: {
        popup: 'animate__animated animate__fadeIn animate__faster',
    },
    hideClass: {
        popup: 'animate__animated animate__fadeOut animate__faster',
    },
};

/**
 * Show a confirm dialog for delete actions
 */
export async function confirmDelete(itemName = 'this item') {
    const result = await Swal.fire({
        ...swalTheme,
        title: 'Are you sure?',
        html: `You are about to delete <strong>${itemName}</strong>. This action cannot be undone.`,
        icon: 'warning',
        iconColor: '#EF4444',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it',
        cancelButtonText: 'Cancel',
        reverseButtons: true,
    });

    return result.isConfirmed;
}

/**
 * Show a generic confirm dialog
 */
export async function confirmAction(options = {}) {
    const {
        title = 'Are you sure?',
        text = '',
        icon = 'question',
        confirmText = 'Yes, proceed',
        cancelText = 'Cancel',
    } = options;

    const result = await Swal.fire({
        ...swalTheme,
        title,
        text,
        icon,
        iconColor: icon === 'warning' ? '#F59E0B' : '#7551FF',
        showCancelButton: true,
        confirmButtonText: confirmText,
        cancelButtonText: cancelText,
        reverseButtons: true,
    });

    return result.isConfirmed;
}

/**
 * Show a success alert
 */
export function showSuccess(title, text = '') {
    return Swal.fire({
        ...swalTheme,
        title,
        text,
        icon: 'success',
        iconColor: '#10B981',
        timer: 2000,
        showConfirmButton: false,
    });
}

/**
 * Show an error alert
 */
export function showError(title, text = '') {
    return Swal.fire({
        ...swalTheme,
        title,
        text,
        icon: 'error',
        iconColor: '#EF4444',
    });
}

export default Swal;
