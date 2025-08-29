import React, { useState, useEffect } from 'react';
import './App.css';

function Miner() {
    const [isMining, setIsMining] = useState(false);
    const [coins, setCoins] = useState(0);
    const [hashRate, setHashRate] = useState(0);
    const [miningInterval, setMiningInterval] = useState(null);

    const startMining = () => {
        if (!isMining) {
            setIsMining(true);
            const interval = setInterval(() => {
                setCoins(prev => prev + 0.001);
                setHashRate(Math.random() * (10 - 5) + 5);
            }, 1000);
            setMiningInterval(interval);
        }
    };

    const stopMining = () => {
        if (isMining) {
            setIsMining(false);
            clearInterval(miningInterval);
            setHashRate(0);
        }
    };

    useEffect(() => {
        return () => clearInterval(miningInterval);
    }, [miningInterval]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold mb-6 text-center">Localbox Miner</h1>
                <div className="mb-4">
                    <p className="text-lg">Mined Coins: {coins.toFixed(4)} LBC</p>
                    <p className="text-lg">Hash Rate: {hashRate.toFixed(2)} MH/s</p>
                </div>
                <div className="flex justify-center space-x-4">
                    <button
                        onClick={startMining}
                        disabled={isMining}
                        className={`px-4 py-2 rounded-lg ${isMining ? 'bg-gray-600 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`}
                    >
                        Start Mining
                    </button>
                    <button
                        onClick={stopMining}
                        disabled={!isMining}
                        className={`px-4 py-2 rounded-lg ${!isMining ? 'bg-gray-600 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
                    >
                        Stop Mining
                    </button>
                </div>
                <p className="mt-6 text-sm text-gray-400 text-center">
                    Simulate mining Localbox Coins in your browser!
                </p>
            </div>
        </div>
    );
}

export default Miner;