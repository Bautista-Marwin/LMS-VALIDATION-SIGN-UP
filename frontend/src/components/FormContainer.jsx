
import { useState } from "react";

const FormContainer = ({ onStudentAdded }) => {
    const [name, setName] = useState("");
    const [program, setProgram] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !program) {
            alert("Please fill in all fields.");
            return;
        }

        try {
            setSubmitting(true);

            const response = await fetch("http://127.0.0.1:3000/student", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    program,
                }),
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.message || result.error || "Failed to add student");
            }

            setName("");
            setProgram("");

            alert("Student added successfully!");

            if (onStudentAdded) {
                onStudentAdded();
            }

        } catch (error) {
            console.error("Insert error:", error);
            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <section id="formContainer">
                <form id="studentForm" onSubmit={handleSubmit}>
                    <div className="input-field">
                        <label htmlFor="name">Student Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-field">
                        <label htmlFor="program">Student Program</label>
                        <input
                            type="text"
                            name="program"
                            id="program"
                            value={program}
                            onChange={(e) => setProgram(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <button type="submit" disabled={submitting}>
                            {submitting ? "Adding..." : "Add Student"}
                        </button>
                    </div>
                </form>
            </section>
        </>
    );
};

export default FormContainer;
