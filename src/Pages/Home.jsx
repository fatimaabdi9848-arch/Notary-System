function Home() {
  return (
    <div className="text-center mt-12">

      <h1 className="text-5xl font-bold text-blue-700 mb-6">
        Welcome to Notary System
      </h1>

      <p className="text-gray-600 text-xl mb-10">
        Manage Clients, Documents and Notary Services easily using our
        React.js + ASP.NET Core Web API application.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Clients
          </h2>

          <p className="text-gray-600">
            Register new clients, update client information,
            search clients and delete records.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Documents
          </h2>

          <p className="text-gray-600">
            Manage submitted documents, monitor their status
            and update document details.
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-3">
            Notary Services
          </h2>

          <p className="text-gray-600">
            Record completed services, service dates
            and service fees.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Home;