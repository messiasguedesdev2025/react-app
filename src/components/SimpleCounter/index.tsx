import { useState } from "react";

const SimpleCounter = () => {
    const [count, setCount] = useState(0);

    const handlePlus = () => {
        setCount(count + 1);
    }
    const handleLess = () => {
        setCount(count - 1);
    }
    return (
        <div>
            <h1>{count}</h1>
            <div>
                <button onClick={handleLess}>-</button>
                <button onClick={handlePlus}>+</button>
            </div>
        </div>
    )
}

export default SimpleCounter;