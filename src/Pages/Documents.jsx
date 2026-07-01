import { useEffect, useState } from "react";
import axios from "axios";

function Documents() {

    const api = "https://localhost:7132/api/Document";

    const [documents, setDocuments] = useState([]);

    const [form, setForm] = useState({
        documentID: 0,
        clientID: "",
        documentType: "",
        description: "",
        status: "",
        dateSubmitted: ""
    });

    const [editing, setEditing] = useState(false);

    useEffect(() => {
        getDocuments();
    }, []);

    const getDocuments = async () => {

        try {

            const res = await axios.get(api);

            setDocuments(res.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const clearForm = () => {

        setForm({
            documentID: 0,
            clientID: "",
            documentType: "",
            description: "",
            status: "",
            dateSubmitted: ""
        });

        setEditing(false);

    };

    const addDocument = async (e) => {

        e.preventDefault();

        try {

            await axios.post(api, {

                DocumentID: form.documentID,
                ClientID: Number(form.clientID),
                DocumentType: form.documentType,
                Description: form.description,
                Status: form.status,
                DateSubmitted: form.dateSubmitted

            });

            getDocuments();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const editDocument = (doc) => {

        setEditing(true);

        setForm({

            documentID: doc.documentID,
            clientID: doc.clientID,
            documentType: doc.documentType,
            description: doc.description,
            status: doc.status,
            dateSubmitted: doc.dateSubmitted.split("T")[0]

        });

    };
    const updateDocument = async (e) => {

        e.preventDefault();

        try {

            await axios.put(api, {

                DocumentID: form.documentID,
                ClientID: Number(form.clientID),
                DocumentType: form.documentType,
                Description: form.description,
                Status: form.status,
                DateSubmitted: form.dateSubmitted

            });

            getDocuments();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const deleteDocument = async (id) => {

        if (!window.confirm("Delete this document?")) return;

        try {

            await axios.delete(`${api}/${id}`);

            getDocuments();

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="max-w-6xl mx-auto">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Document Management
            </h1>

            <form
                onSubmit={editing ? updateDocument : addDocument}
                className="space-y-3 mb-6"
            >

                <input
                    type="number"
                    name="clientID"
                    placeholder="Client ID"
                    value={form.clientID}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="text"
                    name="documentType"
                    placeholder="Document Type"
                    value={form.documentType}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="text"
                    name="status"
                    placeholder="Status"
                    value={form.status}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="date"
                    name="dateSubmitted"
                    value={form.dateSubmitted}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <button className="bg-blue-700 text-white px-5 py-2 rounded">
                    {editing ? "Update Document" : "Add Document"}
                </button>

            </form>
            <table className="w-full border">

                <thead className="bg-blue-700 text-white">

                    <tr>

                        <th className="p-2">ID</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {documents.map((doc) => (

                        <tr
                            key={doc.documentID}
                            className="text-center border-b"
                        >

                            <td>{doc.documentID}</td>

                            <td>{doc.documentType}</td>

                            <td>{doc.status}</td>

                            <td>{doc.dateSubmitted?.split("T")[0]}</td>

                            <td>

                                <button
                                    onClick={() => editDocument(doc)}
                                    className="bg-yellow-500 text-white px-3 py-1 mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteDocument(doc.documentID)}
                                    className="bg-red-600 text-white px-3 py-1"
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

export default Documents;