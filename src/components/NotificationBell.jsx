import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router';
import { FaRegBell } from 'react-icons/fa';
import { useMarkNotificationsRead, useNotifications } from '../hooks/useMessages';

// Sits in the top bar, or in the phone dock when `dock` is set.
const NotificationBell = ({ dock = false }) => {
    const { data } = useNotifications();
    const markRead = useMarkNotificationsRead();
    const [open, setOpen] = useState(false);
    const unread = data?.unread || 0;

    const close = () => {
        setOpen(false);
        if (unread) markRead.mutate();
    };

    const badge = unread > 0 && (
        <span className="badge badge-primary badge-xs indicator-item">{unread > 9 ? '9+' : unread}</span>
    );
    const button = {
        'aria-label': unread ? `Notifications, ${unread} unread` : 'Notifications',
        'aria-expanded': open,
        onClick: () => (open ? close() : setOpen(true)),
    };

    const list = open && (
        <>
            <div className="fixed inset-0" aria-hidden="true" onClick={close} />
            <ul
                className={`fixed left-4 right-4 max-h-96 overflow-y-auto bg-base-100 text-base-content rounded-box shadow-lg border border-base-300 z-20 ${
                    dock ? 'bottom-20 z-50' : 'mt-2 sm:absolute sm:left-auto sm:right-0 sm:w-80'
                }`}
            >
                {data?.items.length ? (
                    data.items.map((item) => (
                        <li key={item._id} className={item.read ? '' : 'bg-base-200'}>
                            <Link to={item.link} onClick={close} className="block px-4 py-3 text-sm hover:bg-base-300">
                                {item.text}
                                <span className="block text-xs text-base-content/70">{new Date(item.createdAt).toLocaleDateString()}</span>
                            </Link>
                        </li>
                    ))
                ) : (
                    <li className="px-4 py-6 text-sm text-center text-base-content/70">No notifications yet</li>
                )}
            </ul>
        </>
    );

    if (dock) {
        return (
            <>
                <button type="button" {...button}>
                    <span className="indicator">
                        <FaRegBell className="size-5" aria-hidden="true" />
                        {badge}
                    </span>
                    <span className="dock-label">Alerts</span>
                </button>
                {/* Outside the dock, whose styles would lay the list out as another tab. */}
                {createPortal(list, document.body)}
            </>
        );
    }

    return (
        <div className="relative" onKeyDown={(e) => e.key === 'Escape' && close()}>
            <button type="button" className="btn btn-ghost btn-circle" {...button}>
                <span className="indicator">
                    <FaRegBell className="size-5" aria-hidden="true" />
                    {badge}
                </span>
            </button>
            {list}
        </div>
    );
};

export default NotificationBell;
