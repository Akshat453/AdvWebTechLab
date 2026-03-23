import { useState, useMemo } from "react";

const MemoDemo = () => {
    const [num, setNum] = useState(0);
    const [dark, setDark] = useState(false);

    const expensiveCalculation = (n) => {
        console.log("Calculating...");
        return n * 2;
    };

    const result = useMemo(() => expensiveCalculation(num), [num]);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>useMemo Demo</h2>

            <h1>Result: {result}</h1>

            <button onClick={() => setNum(num + 1)}>Increase</button>
            <button onClick={() => setDark(!dark)}>Toggle Theme</button>
        </div>
    );
};

export default MemoDemo;