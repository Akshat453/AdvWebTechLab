import { useState } from "react";

const CounterFunc = () => {
    const [value, setValue] = useState(0);

    const increase = () => setValue(value + 1);
    const decrease = () => setValue(value - 1);
    const reset = () => setValue(0);

    return (
        <div style={styles.box}>
            <h2>Functional Counter</h2>
            <h1>{value}</h1>

            <button onClick={increase}>+</button>
            <button onClick={decrease}>-</button>
            <button onClick={reset}>Reset</button>
        </div>
    );
};

const styles = {
    box: {
        textAlign: "center",
        margin: "20px",
    },
};

export default CounterFunc;