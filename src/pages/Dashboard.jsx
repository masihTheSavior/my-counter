import {useState} from "react";
function Dashboard() {
    const [count,setCount] = useState(0);
    return (
        <div className="dashboard">
            <h1>hello user </h1>
            <p> your count : {count} </p>
            <div className="counter-buttons">
                <button onClick={() => setCount(prev => prev + 1 )}>increase</button>
                <button onClick={() => setCount(prev => Math.max(0, prev-1))}>decrease</button>
                <button onClick={() => setCount(0)}>reset </button>

            </div>
            
        </div>
    );
}

export default Dashboard;