function About() {
    return (
        <div className="max-w-5xl mx-auto">

            <h1 className="text-4xl font-bold text-blue-700 mb-6">
                About Notary System
            </h1>

            <div className="bg-white shadow-lg rounded-lg p-8">

                <p className="text-lg mb-4">
                    The Notary System is a web-based application designed to
                    digitize and simplify notary services management. It helps
                    in handling client registrations, document processing, and
                    notary service tracking in a secure and efficient way.
                </p>

                <p className="mb-3">
                    The system allows administrators and staff to manage clients,
                    issue and verify documents, and keep accurate records of all
                    notary activities. It reduces manual paperwork and improves
                    service speed and accuracy.
                </p>

                <h2 className="text-2xl font-bold mt-6 mb-3">
                    Core Functions
                </h2>

                <ul className="list-disc ml-8 space-y-2">
                    <li>Client Registration and Management</li>
                    <li>Document Creation and Verification</li>
                    <li>Notary Service Processing</li>
                    <li>Secure Data Storage</li>
                    <li>Search and Tracking of Records</li>
                    <li>CRUD Operations for all modules</li>
                </ul>

                <h2 className="text-2xl font-bold mt-8 mb-3">
                    System Purpose
                </h2>

                <p>
                    This system is built to replace traditional paper-based notary
                    processes with a modern digital solution, improving efficiency,
                    transparency, and reliability in document handling and service delivery.
                </p>

            </div>

        </div>
    );
}

export default About;