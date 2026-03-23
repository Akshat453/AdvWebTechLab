import React, { Component } from "react";

class CounterClass extends Component {
    constructor() {
        super();
        this.state = { count: 0 };
    }

    inc = () => {
        this.setState({ count: this.state.count + 1 });
    };

    dec = () => {
        this.setState({ count: this.state.count - 1 });
    };

    reset = () => {
        this.setState({ count: 0 });
    };

    render() {
        return (
            <div style={styles.box}>
                <h2>Class Counter</h2>
                <h1>{this.state.count}</h1>

                <button onClick={this.inc}>+</button>
                <button onClick={this.dec}>-</button>
                <button onClick={this.reset}>Reset</button>
            </div>
        );
    }
}

const styles = {
    box: {
        textAlign: "center",
        margin: "20px",
    },
};

export default CounterClass;