
import { use, useState } from "react";
import PlayerCard from "./PlayerCard";
import SelectedPlayerCard from "./SelectedPlayerCard";
import { FaUsers } from "react-icons/fa";

const Players = ({ dataPromise, coin, setCoin }) => {
    const [selectedBtn, setSelectedBtn] = useState('available');
    const [selectedPlayers, setSelectedPlayers] = useState([]);

    const playerRes = use(dataPromise);
    const players = playerRes.data;

    return (
        <section className="max-w-6xl mx-auto px-4 py-10">

            {/* Section Header */}
            <div className="flex flex-col items-start justify-between gap-4 mb-8 sm:flex-row sm:items-center sm:gap-0">

                <h2 className="text-xl font-bold text-gray-900">
                    {selectedBtn === 'selected' ? `Selected Player (${selectedPlayers.length}/${players.length})` : 'Available Players'}
                </h2>

                {/* Tabs - Static */}
                <div className="flex w-full flex-col border border-gray-200 rounded-lg overflow-hidden sm:w-auto sm:flex-row">
                    <button
                        onClick={() => setSelectedBtn('available')}
                        className={`${selectedBtn === 'available' ? 'bg-[#DFFF00] text-black' : 'bg-white text-gray-500'} w-full px-5 py-2 text-sm font-semibold sm:w-auto`}>
                        Available
                    </button>

                    <button
                        onClick={() => setSelectedBtn('selected')}
                        className={`${selectedBtn === 'selected' ? 'bg-[#DFFF00] text-black' : 'bg-white text-gray-500'} w-full px-5 py-2 text-sm font-semibold sm:w-auto`}>
                        Selected ({selectedPlayers.length})
                    </button>
                </div>

            </div>


            {
                selectedBtn === 'available' ?
                    < div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                        {players.map((player, index) => (
                            <PlayerCard
                                key={index}
                                coin={coin}
                                setCoin={setCoin}
                                selectedPlayers={selectedPlayers}
                                setSelectedPlayers={setSelectedPlayers}
                                player={player}
                            />
                        ))}

                    </div> :
                    <div>
                        {selectedPlayers.length === 0 ?
                        <div className="flex flex-col items-center justify-center text-center py-10 px-5 border border-dashed border-gray-300 rounded-xl bg-gray-50">

            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-200 mb-4">
                <FaUsers className="text-2xl text-gray-500" />
            </div>

            <h3 className="text-base font-bold text-gray-800 mb-1">
                No Players Added Yet!
            </h3>

            <p className="text-sm text-gray-500 max-w-xs">
                You haven't selected any players for your dream team.
                Start adding players to build your ultimate cricket squad!
            </p>

        </div> : selectedPlayers.map((player, index) => (
                            <SelectedPlayerCard
                                key={index}
                                coin={coin}
                                setCoin={setCoin}
                                selectedPlayers={selectedPlayers}
                                setSelectedPlayers={setSelectedPlayers}
                                player={player}
                            />
                        ))}
                    </div>
            }

        </section >
    );
};

export default Players;
