
import { FaTrash } from "react-icons/fa";
import { toast } from "react-toastify";

const SelectedPlayerCard = ({ player, coin, setCoin, selectedPlayers, setSelectedPlayers }) => {
    const deletePlayer = (dltPlayer) => {
        const filteredPlayer = selectedPlayers.filter(selectedPlayer => selectedPlayer.playerName !== dltPlayer.playerName);
        setSelectedPlayers([...filteredPlayer]);
        const newCoin = coin + dltPlayer.price;
        setCoin(newCoin);
        toast('Your Player Successfully Deleted!!')
    }

    return (
        <div className="flex items-center justify-between gap-3 py-3 border-b border-gray-100">

            {/* Player Info */}
            <div className="flex items-center gap-3 min-w-0">

                {/* Player Image */}
                <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                    {player.playerImg && (
                        <img
                            src={player.playerImg}
                            alt={player.playerName}
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>

                {/* Name & Batting Style */}
                <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-gray-900 truncate">
                        {player.playerName}
                    </h3>

                    <p className="text-xs text-gray-400 mt-1">
                        {player.battingStyle}
                    </p>
                </div>

            </div>

            {/* Delete Icon */}
            <button
                onClick={() => deletePlayer(player)}
                className="text-red-400 hover:text-red-600 transition p-2">
                <FaTrash className="text-sm" />
            </button>

        </div>
    );
};

export default SelectedPlayerCard;
