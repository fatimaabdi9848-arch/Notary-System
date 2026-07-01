import { useEffect, useState } from "react";
import axios from "axios";

function Services() {

    const api = "https://localhost:7132/api/NotaryService";

    const [services, setServices] = useState([]);

    const [form, setForm] = useState({
        serviceID: 0,
        documentID: "",
        serviceDate: "",
        fee: ""
    });

    const [editing, setEditing] = useState(false);

    useEffect(() => {
        getServices();
    }, []);

    const getServices = async () => {
        try {
            const res = await axios.get(api);
            setServices(res.data);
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
            serviceID: 0,
            documentID: "",
            serviceDate: "",
            fee: ""
        });

        setEditing(false);
    };

    const addService = async (e) => {

        e.preventDefault();

        try {

            await axios.post(api, {
                ServiceID: form.serviceID,
                DocumentID: Number(form.documentID),
                ServiceDate: form.serviceDate,
                Fee: Number(form.fee)
            });

            getServices();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const editService = (service) => {

        setEditing(true);

        setForm({
            serviceID: service.serviceID,
            documentID: service.documentID,
            serviceDate: service.serviceDate.split("T")[0],
            fee: service.fee
        });

    };
    const updateService = async (e) => {

        e.preventDefault();

        try {

            await axios.put(api, {
                ServiceID: form.serviceID,
                DocumentID: Number(form.documentID),
                ServiceDate: form.serviceDate,
                Fee: Number(form.fee)
            });

            getServices();

            clearForm();

        }
        catch (error) {

            console.log(error);

        }

    };

    const deleteService = async (id) => {

        if (!window.confirm("Delete this service?")) return;

        try {

            await axios.delete(`${api}/${id}`);

            getServices();

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="max-w-6xl mx-auto">

            <h1 className="text-3xl font-bold text-blue-700 mb-6">
                Service Management
            </h1>

            <form
                onSubmit={editing ? updateService : addService}
                className="space-y-3 mb-6"
            >

                <input
                    type="number"
                    name="documentID"
                    placeholder="Document ID"
                    value={form.documentID}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="date"
                    name="serviceDate"
                    value={form.serviceDate}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <input
                    type="number"
                    name="fee"
                    placeholder="Fee"
                    value={form.fee}
                    onChange={handleChange}
                    className="border p-3 w-full"
                />

                <button
                    className="bg-blue-700 text-white px-5 py-2 rounded"
                >
                    {editing ? "Update Service" : "Add Service"}
                </button>

            </form>
            <table className="w-full border">

                <thead className="bg-blue-700 text-white">

                    <tr>

                        <th className="p-2">ID</th>
                        <th>Document ID</th>
                        <th>Service Date</th>
                        <th>Fee</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {services.map((service) => (

                        <tr
                            key={service.serviceID}
                            className="text-center border-b"
                        >

                            <td>{service.serviceID}</td>

                            <td>{service.documentID}</td>

                            <td>{service.serviceDate?.split("T")[0]}</td>

                            <td>{service.fee}</td>

                            <td>

                                <button
                                    onClick={() => editService(service)}
                                    className="bg-yellow-500 text-white px-3 py-1 mr-2"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteService(service.serviceID)}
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

export default Services;