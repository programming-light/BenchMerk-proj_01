import React from 'react';
import { useSelector } from 'react-redux';

const Leaderboard = () => {
    const { user } = useSelector((state) => state.authSlice);
    const date = new Date().toISOString()

    return (
        <div>

        </div>
    );
};

export default Leaderboard;