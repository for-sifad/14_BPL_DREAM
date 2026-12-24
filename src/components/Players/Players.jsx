import { use } from "react";

const Players = ({ dataPromise }) => {
    const playerRes = use(dataPromise);
    const players = playerRes.data;

    return (
        <div>
            <h2>players: {players.length}</h2>
        </div>
    );
};

export default Players;