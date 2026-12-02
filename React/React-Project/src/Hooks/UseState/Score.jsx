import { useState } from 'react';
function Score() {
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);

    const isAllOut = wickets >= 10;
    const state = isAllOut ? "All Out" : "Running";

    function addRuns(num){
        if (!isAllOut) setRuns(runs + num);
    };

    function addWicket(){
        if (!isAllOut) setWickets(wickets + 1);
    };

    function reset(){
        setRuns(0);
        setWickets(0);
    }

  return (
    <div className = "max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-black font-bold text-xl">Display Score</h2>
        <h2 className="text-lg font-semibold text-black">Runs : {runs}</h2>
        <h2 className="text-lg font-semibold text-black">Wickets : {wickets}</h2>
        <h2 className={`font-bold ${isAllOut ? "text-red-600" : "text-green-600"}`}>
        State : {state}
        </h2>
        <div className = "flex gap-2 my-4">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={addWicket} disabled={isAllOut}>Wicket</button>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded" onClick={reset}>Reset</button>
        </div>
        <div className = "grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((num) => (
                <button className = "text-3xl font-bold text-gray-900" key={num} onClick={() => addRuns(num)} disabled={isAllOut}>{num}</button>
            ))}
        </div>
    </div>
  );
}

export default Score;
