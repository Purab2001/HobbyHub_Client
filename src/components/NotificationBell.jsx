import React, { useState } from 'react';
import { Link } from 'react-router';
import { FaBell } from 'react-icons/fa';
import { useMarkNotificationsRead, useNotifications } from '../hooks/useMessages';

const NotificationBell = () => {
    const { data } = useNotifications();
    const markRead = useMarkNotificationsRead();
    const [open, setOpen] = useState(false);
    const unread = data?.unread || 0;

    const close = () => {
        setOpen(false);
        if (unread) markRead.mutate();
    };

    return (
        <div className="relative mr-2" onKeyDown={(e) => e.key === 'Escape' && close()}>
            <button
                className="btn btn-ghost btn-circle"
                aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
                aria-expanded={open}
                onClick={() => (open ? close() : setOpen(true))}
            >
                <FaBell />
                {unread > 0 && (
                    <span className="badge badge-error badge-xs absolute top-0 right-0">{unread > 9 ? '9+' : unread}</span>
                )}
            </button>
            {open && (
                <>
                    <div className="fixed inset-0" aria-hidden="true" onClick={close} />
                    <ul className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 mt-2 sm:w-80 max-h-96 overflow-y-auto bg-base-100 rounded-md shadow-lg border border-base-300 z-20">
                        {data?.items.length ? (
                            data.items.map((item) => (
                                <li key={item._id} className={item.read ? '' : 'bg-base-200'}>
                                    <Link to={item.link} onClick={close} className="block px-4 py-3 text-sm hover:bg-base-300">
                                        {item.text}
                                        <span className="block text-xs opacity-60">{new Date(item.createdAt).toLocaleDateString()}</span>
                                    </Link>
                                </li>
                            ))
                        ) : (
                            <li className="px-4 py-6 text-sm text-center opacity-70">No notifications yet</li>
                        )}
                    </ul>
                </>
            )}
        </div>
    );
};

export default NotificationBell;
