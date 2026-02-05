import React, { useEffect, useState } from 'react';

export default function Account() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const phone = localStorage.getItem('bookstoreuser');
                if (!phone) {
                    setLoading(false);
                    return;
                }

                const response = await fetch('http://localhost:2026/api/users');
                const result = await response.json();

                if (!result.success || !result.data) {
                    setLoading(false);
                    return;
                }

                const usersArray = Object.values(result.data);
                const matchedUser = usersArray.find(u => u.phone === phone);

                if (matchedUser) {
                    setUser(matchedUser);
                    setName(matchedUser.fullName);
                }
            } catch (error) {
                console.error('Error fetching account:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleUpdateName = async () => {
        try {
            const phone = localStorage.getItem('bookstoreuser');

            const response = await fetch(
                `http://localhost:2026/updateuser/${phone}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ fullName: name })
                }
            );

            const result = await response.json();

            if (result.success) {
                setUser(prev => ({ ...prev, fullName: name }));
                setIsEditing(false);
            } else {
                alert(result.message || 'Failed to update name');
            }
        } catch (error) {
            console.error('Error updating name:', error);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!user) return <div>User not found</div>;

    return (
        <div>
            <h2>My Account</h2>

            <p>
                <strong>Name:</strong>{' '}
                {isEditing ? (
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                ) : (
                    user.fullName
                )}
            </p>

            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
            <p><strong>Status:</strong> {user.accountStatus}</p>

            {!isEditing ? (
                <button onClick={() => setIsEditing(true)}>
                    Edit Name
                </button>
            ) : (
                <>
                    <button onClick={handleUpdateName}>
                        Save
                    </button>
                    <button onClick={() => {
                        setIsEditing(false);
                        setName(user.fullName);
                    }}>
                        Cancel
                    </button>
                </>
            )}
        </div>
    );
}