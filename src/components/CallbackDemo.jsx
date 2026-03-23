import { useState, useCallback } from "react";

const CallbackDemo = () => {
    const [count, setCount] = useState(0);

    const showMessage = useCallback(() => {
        alert("Button clicked!");
    }, []);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>useCallback Demo</h2>

            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={showMessage}>Show Alert</button>
        </div>
    );
};

export default CallbackDemo;