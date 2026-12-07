
import { useState, useEffect } from "react";
import FormContainer from "../components/FormContainer";
import HeaderContainer from "../components/HeaderContainer";
import ListContainer from "../components/ListContainer";

const StudentPage = () => {
    const [students, setStudents] = useState([]);
    const [error, setError] = useState("");

    const getData = async () => {
        const response = await fetch("http://127.0.0.1:3000/student");

        if (!response.ok) {
            let message = "Unable to fetch data";
            try {
                const result = await response.json();
                message = result.error || result.message || message;
            } catch {
                // Keep the default message when the server returns no JSON.
            }
            throw new Error(message);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
            throw new Error(data.error || "Database returned an invalid response");
        }
        return data;
    };

    const refreshStudents = () => {
        setError("");
        getData()
            .then((result) => {
                setStudents(result);
            })
            .catch((e) => {
                console.log(e.message);
                setError(e.message);
                setStudents([]);
            });
    };

    const deleteStudent = async (id) => {
        if (!window.confirm("Delete this student?")) {
            return;
        }

        try {
            const response = await fetch(`http://127.0.0.1:3000/student/${id}`, {
                method: "DELETE"
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || result.message || "Unable to delete student");
            }

            refreshStudents();
        } catch (e) {
            setError(e.message);
        }
    };

    useEffect(() => {
        refreshStudents();
    }, []);

    return (
        <>
            <HeaderContainer />
            <FormContainer onStudentAdded={refreshStudents} />
            {error && <p style={{ margin: "0 30px", color: "#b91c1c" }}>{error}</p>}
            <ListContainer data={students} onDelete={deleteStudent} />
        </>
    );
};

export default StudentPage;
