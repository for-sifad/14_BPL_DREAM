
import { use, useState } from "react";
import PlayerCard from "./PlayerCard";

const Players = ({ dataPromise, coin, setCoin }) => {
    const [selectedBtn, setSelectedBtn] = useState('available')

    const playerRes = use(dataPromise);
    const players = playerRes.data;

    console.log(selectedBtn)

    return (
        <section className="max-w-6xl mx-auto px-4 py-10">

            {/* Section Header */}
            <div className="flex items-center justify-between mb-8">

                <h2 className="text-xl font-bold text-gray-900">
                    Available Players
                </h2>

                {/* Tabs - Static */}
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                    <button
                        onClick={() => setSelectedBtn('available')}
                        className={`${selectedBtn === 'available' ? 'bg-[#DFFF00] text-black' : 'bg-white text-gray-500'} px-5 py-2 text-sm font-semibold`}>
                        Available
                    </button>

                    <button
                        onClick={() => setSelectedBtn('selected')}
                        className={`${selectedBtn === 'selected' ? 'bg-[#DFFF00] text-black' : 'bg-white text-gray-500'} px-5 py-2 text-sm font-semibold`}>
                        Selected (0)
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
                                player={player}
                            />
                        ))}

                    </div> :
                    <></>
            }

        </section >
    );
};

export default Players;
