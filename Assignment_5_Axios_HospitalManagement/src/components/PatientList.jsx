import React, { useState, useEffect } from "react";

import {
    getPatients,
    addPatient,
    deletePatient
} from "../services/patientService";

function PatientList() {

    const [patients, setPatients] = useState([]);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // GET PATIENTS
    const fetchPatients = async () => {
        try {
            const response = await getPatients();
            setPatients(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    // ADD PATIENT
    const handleAdd = async () => {

        const newPatient = {
            name: name,
            email: email
        };

        try {
            const response = await addPatient(newPatient);

            setPatients([...patients, response.data]);

            setName("");
            setEmail("");

        } catch (error) {
            console.log(error);
        }
    };

    // DELETE PATIENT
    const handleDelete = async (id) => {

        try {
            await deletePatient(id);

            setPatients(
                patients.filter((patient) => patient.id !== id)
            );

        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>

            <h2>Hospital Management System</h2>

            <h3>Add Patient</h3>

            <input
                type="text"
                placeholder="Patient Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                placeholder="Patient Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleAdd}>
                Add Patient
            </button>

            <h3>Patient List</h3>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient Name</th>
                        <th>Email</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {patients.map((patient) => (
                        <tr key={patient.id}>
                            <td>{patient.id}</td>
                            <td>{patient.name}</td>
                            <td>{patient.email}</td>

                            <td>
                                <button
                                    onClick={() => handleDelete(patient.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default PatientList;