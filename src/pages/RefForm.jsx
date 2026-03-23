import { useRef } from "react";

const RefForm = () => {
    const nameRef = useRef();
    const divisionRef = useRef();
    const messageRef = useRef();

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            name: nameRef.current.value,
            division: divisionRef.current.value,
            message: messageRef.current.value
        };

        console.log("Ref Form Data:", data);
        alert("Form Submitted using useRef!");
    };

    return (
        <div style={styles.container}>
            <h2>Form using useRef</h2>

            <form onSubmit={handleSubmit} style={styles.form}>

                {/* Name */}
                <input type="text" ref={nameRef} placeholder="Enter Name" />

                {/* Division */}
                <select ref={divisionRef}>
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                </select>

                {/* Message */}
                <textarea ref={messageRef} placeholder="Enter Message"></textarea>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        textAlign: "center",
        marginTop: "40px"
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "300px",
        margin: "auto"
    }
};

export default RefForm;