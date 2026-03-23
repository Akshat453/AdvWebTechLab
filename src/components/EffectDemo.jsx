import { useState, useEffect } from "react";

const EffectDemo = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>useEffect Demo</h2>

            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    );
};

export default EffectDemo;