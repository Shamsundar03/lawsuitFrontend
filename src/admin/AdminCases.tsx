import { useState, useEffect } from "react";
import { Button } from "../app/components/ui/button";

const API = "http://localhost:8081/api/cases";

export default function AdminCases() {
  const [cases, setCases] = useState<any[]>([]);
  const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [caseType, setCaseType] = useState("");
const [status, setStatus] = useState("ACTIVE");
const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadCases();
  }, []);

  const loadCases = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setCases(data);
      })
      .catch((err) => console.error(err));
  };

  const deleteCase = async (id: number) => {
    try {
      await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      loadCases();
    } catch (err) {
      console.error(err);
    }
  };

 const editCase = (item: any) => {
  setEditingId(item.id);
  setTitle(item.title);
  setDescription(item.description || "");
  setCaseType(item.caseType);
  setStatus(item.status);
};
const saveCase = async () => {
  const data = {
    title,
    description,
    caseType,
    status,
  };

  try {
    if (editingId) {
      await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    } else {
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    }

    setTitle("");
    setDescription("");
    setCaseType("");
    setStatus("ACTIVE");
    setEditingId(null);

    loadCases();
  } catch (err) {
    console.error(err);
  }
};

 return (
  <div>

    {/* Add/Edit Form */}
    <div className="border p-4 rounded-lg mb-6">
      <input
        className="border p-2 w-full mb-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-2"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-2"
        placeholder="Case Type"
        value={caseType}
        onChange={(e) => setCaseType(e.target.value)}
      />

      <select
        className="border p-2 w-full mb-2"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="ACTIVE">ACTIVE</option>
        <option value="INACTIVE">INACTIVE</option>
      </select>

      <Button onClick={saveCase}>
        {editingId ? "Update Case" : "Add Case"}
      </Button>
    </div>

    <div className="flex justify-between mb-6">
      <h1 className="text-3xl font-bold">
        Cases Management
      </h1>

      
    </div>

    <div className="border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead className="bg-muted">
          <tr>
            <th className="text-left p-4">Title</th>
            <th className="text-left p-4">Case Type</th>
            <th className="text-left p-4">Status</th>
            <th className="text-left p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {cases.map((item: any) => (
            <tr key={item.id} className="border-t">
              <td className="p-4">{item.title}</td>
              <td className="p-4">{item.caseType}</td>
              <td className="p-4">{item.status}</td>

              <td className="p-4 flex gap-2">
                <Button
                  size="sm"
                  onClick={() => editCase(item)}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  onClick={() => deleteCase(item.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}