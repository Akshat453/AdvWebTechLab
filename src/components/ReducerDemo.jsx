import { useReducer } from "react";

const reducer = (state, action) => {
    switch (action.type) {
        case "inc":
            return { count: state.count + 1 };
        case "dec":
            return { count: state.count - 1 };
        case "reset":
            return { count: 0 };
        default:
            return state;
    }
};

const ReducerDemo = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 });

    return (
        <div style={styles.box}>
            <h2>useReducer Counter</h2>
            <h1>{state.count}</h1>

            <button onClick={() => dispatch({ type: "inc" })}>+</button>
            <button onClick={() => dispatch({ type: "dec" })}>-</button>
            <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
        </div>
    );
};

const styles = { box: { textAlign: "center", margin: "20px" } };

export default ReducerDemo;