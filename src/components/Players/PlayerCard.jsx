import { useState } from "react";
import { FaUser, FaFlag, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const PlayerCard = ({ player, coin, setCoin, selectedPlayers, setSelectedPlayers }) => {
    const [isSelected, setIsSelected] = useState(false);

    const {
        playerName,
        playerCountry,
        playerType,
        rating,
        battingStyle,
        bowlingStyle,
        price,
        playerImg
    } = player;

    const handleChoosePlayer = () => {
        const newCoin = coin - player.price;
        if (newCoin >= 0) {
            setCoin(newCoin);
            toast.success('You Player Added Successfully')
        } else {
            toast.warn("You Don't Have Enough Coin!!");
            return;
        }

        setIsSelected(true);
        setSelectedPlayers([...selectedPlayers, player])
    }

    return (
        <div className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition duration-300">

            {/* Player Image */}
            <div className="w-full h-44 bg-gray-200 rounded-lg overflow-hidden mb-3">
                {playerImg ? (
                    <img
                        src={playerImg}
                        alt={playerName}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <FaUser className="text-5xl" />
                    </div>
                )}
            </div>

            {/* Player Name */}
            <div className="flex items-center gap-2 mb-3">
                <FaUser className="text-gray-600 text-sm" />

                <h3 className="font-bold text-sm text-gray-900">
                    {playerName}
                </h3>
            </div>

            {/* Country & Player Type */}
            <div className="flex items-center justify-between gap-2 mb-3">

                <p className="flex items-center gap-2 text-xs text-gray-500">
                    <FaFlag />
                    {playerCountry}
                </p>

                <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-md whitespace-nowrap">
                    {playerType}
                </span>

            </div>

            <hr className="border-gray-100 mb-3" />

            {/* Rating */}
            <div className="mb-3">
                <p className="text-xs font-semibold mb-2">
                    Rating
                </p>

                <div className="flex items-center gap-2 text-xs text-gray-600">
                    <FaStar className="text-yellow-500" />
                    {rating}
                </div>
            </div>

            {/* Batting & Bowling Style */}
            <div className="flex justify-between gap-2 text-xs mb-4">

                <div className="min-w-0">
                    <p className="text-gray-400 mb-1">Batting</p>
                    <p className="font-medium text-gray-700">
                        {battingStyle}
                    </p>
                </div>

                <div className="text-right min-w-0">
                    <p className="text-gray-400 mb-1">Bowling</p>
                    <p className="font-medium text-gray-700">
                        {bowlingStyle}
                    </p>
                </div>

            </div>

            <hr className="border-gray-100 mb-3" />

            {/* Price & Choose Button */}
            <div className="flex items-center justify-between gap-2">

                <p className="text-xs font-semibold whitespace-nowrap">
                    Price: ${price.toLocaleString()}
                </p>

                <button
                    onClick={handleChoosePlayer}
                    className={`border border-gray-300 rounded-lg px-3 py-2 text-xs font-medium ${isSelected ? 'opacity-50' : 'hover:bg-[#DFFF00] hover:border-[#DFFF00]'} transition whitespace-nowrap`} disabled={isSelected}>
                    {isSelected ? 'Selected' : 'Choose Player'}
                </button>

            </div>

        </div>
    );
};

export default PlayerCard;
