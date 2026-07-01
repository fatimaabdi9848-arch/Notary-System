import { useEffect, useState } from "react";
import axios from "axios";

function Clients() {

    const api = "https://localhost:7132/api/Client";

    const [clients, setClients] = useState([]);

    const [search, setSearch] = useState("");

    const [form, setForm] = useState({
        clientID: 0,
        fullName: "",
        phone: "",
        address: ""
    });

    const [editing, setEditing] = useState(false);

    useEffect(() => {
        getClients();
    }, []);

    const getClients = async () => {

        try {

            const res = await axios.get(api);

            setClients(res.data);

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
            clientID: 0,
            fullName: "",
            phone: "",
            address: ""
        });

        setEditing(false);

    };

    const addClient = async (e) => {

        e.preventDefault();

        try {

            await axios.post(api, {
                ClientID: form.clientID,
                FullName: form.fullName,
                Phone: form.phone,
                Address: form.address
            });

            getClients();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const editClient = (client) => {

        setEditing(true);

        setForm({

            clientID: client.clientID,
            fullName: client.fullName,
            phone: client.phone,
            address: client.address

        });

    };
    const updateClient = async (e) => {

        e.preventDefault();

        try {

            await axios.put(api, {

                ClientID: form.clientID,
                FullName: form.fullName,
                Phone: form.phone,
                Address: form.address

            });

            getClients();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const deleteClient = async (id) => {

        if (!window.confirm("Delete this client?")) return;

        try {

            await axios.delete(`${api}/${id}`);

            getClients();

        }
        catch (error) {

            console.log(error);

        }

    };

    const searchClient = async () => {

        if (search.trim() === "") {

            getClients();

            return;

        }

        try {

            const res = await axios.get(`${api}/search/${search}`);

            setClients(res.data);

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="max-w-6xl mx-auto">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Client Management
            </h1>

            <div className="flex gap-2 mb-5">

                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border p-3 w-full"
                />

                <button
                    onClick={searchClient}
                    className="bg-green-600 text-white px-5"
                >
                    Search
                </button>

                <button
                    onClick={getClients}
                    className="bg-gray-600 text-white px-5"
                >
                    Refresh
                </button>

            </div>

            <form onSubmit={editing ? updateClient : addClient}>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    className="border p-3 w-full mb-3"
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="border p-3 w-full mb-3"
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={form.address}
                    onChange={handleChange}
                    className="border p-3 w-full mb-3"
                />

                <button className="bg-blue-700 text-white px-5 py-2 rounded">
                    {editing ? "Update Client" : "Add Client"}
                </button>

            </form>
            <table className="w-full border mt-6">

                <thead className="bg-blue-700 text-white">

                    <tr>

                        <th className="p-2">ID</th>
                        <th>Full Name</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {clients.map((client) => (

                        <tr
                            key={client.clientID}
                            className="text-center border-b"
                        >

                            <td>{client.clientID}</td>
                            <td>{client.fullName}</td>
                            <td>{client.phone}</td>
                            <td>{client.address}</td>

                            <td>

                                <button
                                    onClick={() => editClient(client)}
                                    className="bg-yellow-500 text-white px-3 py-1 mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteClient(client.clientID)}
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

export default Clients;