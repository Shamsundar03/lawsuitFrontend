import { useEffect, useState } from "react";
import axios from "axios";
interface Contact {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  caseType: string;
  message: string;
  reviewed?: boolean;
}

export default function ContactRequests() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    fetchContacts();
  }, []);


const fetchContacts = async () => {
  try {
    const response = await axios.get(
      "http://localhost:8081/api/contacts"
    );

    console.log("API DATA =", response.data);

    setContacts(response.data);
  } catch (error) {
    console.error(error);
  }
}; 

  const handleView = async (id: number) => {
    try {
      const response = await axios.get(
  `http://localhost:8081/api/contacts/${id}`
);

      const c = response.data;

     alert(
`CASE INFORMATION

Case Type:
${c.caseType}

--------------------------------

Case Details:
${c.message}`
);
    } catch (error) {
      console.error(error);
    }
  };
  const markReviewed = async (id: number) => {
  try {
    await axios.put(
      `http://localhost:8081/api/contacts/${id}/review`
    );

    fetchContacts();
  } catch (error) {
    console.error(error);
  }
};

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(
        `http://localhost:8081/api/contacts/${id}`
      );

      setContacts(
        contacts.filter((c) => c.id !== id)
      );

      alert("Contact Deleted Successfully");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          Contact Requests
        </h1>

        <div className="text-sm text-gray-500">
          Admin Panel
        </div>
      </div>

      <div className="bg-white shadow-md rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Case Type</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {contacts.map((c) => (
              <tr
                key={c.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4 font-medium">
                  {c.firstName} {c.lastName}
                </td>

                <td className="p-4">{c.email}</td>

                <td className="p-4">{c.phone}</td>

                <td className="p-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded">
                    {c.caseType}
                  </span>
                </td>
                <td className="p-4">
  {c.reviewed ? (
    <span className="text-green-600 font-semibold">
      ✅ Reviewed
    </span>
  ) : (
    <span className="text-yellow-600 font-semibold">
      ⏳ Pending
    </span>
  )}
</td>

                <td className="p-4 flex gap-2">
                  <button
                    onClick={() => handleView(c.id)}
                    className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    View
                  </button>
                  <button
  onClick={() => markReviewed(c.id)}
  disabled={c.reviewed}
  className={`px-3 py-1 text-sm text-white rounded ${
    c.reviewed
      ? "bg-green-500 cursor-not-allowed"
      : "bg-yellow-500 hover:bg-yellow-600"
  }`}
>
  {c.reviewed ? "Reviewed" : "Review"}
</button>

                  <button
                    onClick={() => handleDelete(c.id)}
                    className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}