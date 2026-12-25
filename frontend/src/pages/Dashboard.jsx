
import { useEffect, useMemo, useState } from "react";
import {useNavigate} from "react-router-dom";
import { Boxes, CircleCheckBig, Cog, MoveUpRight, Plus,X, Pencil, Trash2, CircleUser, LogOut} from "lucide-react"
import useSocket from "../hooks/useSocket";
import api from "../api/axios";

const statusStyles = {
  Available: "bg-green-100 text-green-700",
  "In Use": "bg-blue-100 text-blue-700",
  Maintenance: "bg-orange-100 text-orange-700",
};

export default function Dashboard() {
  const navigate = useNavigate()  
  const [equipment, setEquipment] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isConnected = useSocket(setEquipment)

  const [showAddModal, setShowAddModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    status: "Available",
  })

  const [editingEquipment, setEditingEquipment] = useState(null)

  const [deletingEquipment, setDeletingEquipment] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState("")
  

  const fetchEquipment = async () => {
    try {
      setError("");
      const response = await api.get("/equipment")

      const data =
        response.data.equipment ??
        response.data.data ??
        response.data;

      setEquipment(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to fetch equipment."
      );
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchEquipment()
  }, []);

  const stats = [
    {
      title: "Total Equipment",
      value: equipment.length,
      color: "bg-indigo-100 text-indigo-700",
      icon: Boxes
    },
    {
      title: "Available",
      value: equipment.filter((e) => e.status === "Available").length,
      color: "bg-green-100 text-green-700",
      icon: CircleCheckBig,
    },
    {
      title: "In Use",
      value: equipment.filter((e) => e.status === "In Use").length,
      color: "bg-blue-100 text-blue-700",
      icon: MoveUpRight,
    },
    {
      title: "Maintenance",
      value: equipment.filter((e) => e.status === "Maintenance").length,
      color: "bg-orange-100 text-orange-700",
      icon: Cog,
    },
  ];

  const filteredEquipment = useMemo(() => {
    return equipment.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.type.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter

      return matchesSearch && matchesStatus;
    });
  }, [equipment, search, statusFilter])

    const handleSaveEquipment = async (e) => {
      e.preventDefault();
    
      if (!formData.name.trim() || !formData.type.trim()) {
        setFormError("Please fill in all fields.");
        return;
      }
    
      try {
        setSaving(true)
        setFormError("")
    
        if (editingEquipment) {
         
          const response = await api.put(
            `/equipment/${editingEquipment._id}`,
            formData
          )
    
          const updatedEquipment =
            response.data.equipment ?? response.data.data ?? response.data;
    
          setEquipment((prev) =>
            prev.map((item) =>
              item._id === editingEquipment._id
                ? updatedEquipment
                : item
            )
          )
        } else {
    
          const response = await api.post("/equipment", formData)
    
          const newEquipment =
            response.data.equipment ?? response.data.data ?? response.data;
    
          setEquipment((prev) => {
            const exists = prev.some(
                (item) => item._id === newEquipment._id
            );
        
            if (exists) {
              return prev;
            }
          
            return [newEquipment, ...prev];
          });
        }
    
        closeModal()
      } catch (err) {
        setFormError(
          err.response?.data?.message || "Something went wrong."
        );
      } finally {
        setSaving(false)
      }
    }

    const openAddModal = () => {
      setEditingEquipment(null)
      setFormData({
        name: "",
        type: "",
        status: "Available",
      });
      setFormError("")
      setShowAddModal(true)
    }
    
    const openEditModal = (item) => {
      setEditingEquipment(item)
      setFormData({
        name: item.name,
        type: item.type,
        status: item.status,
      });
      setFormError("")
      setShowAddModal(true)
    }

    const closeModal = () => {
      setShowAddModal(false)
      setEditingEquipment(null)
      setFormError("");
      setFormData({
        name: "",
        type: "",
        status: "Available",
      })
    }

    const handleDeleteEquipment = async () => {
      if (!deletingEquipment) return
    
      try {
        setDeleting(true)
        setDeleteError("")
    
        await api.delete(`/equipment/${deletingEquipment._id}`)
    
        setEquipment((prev) =>
          prev.filter((item) => item._id !== deletingEquipment._id)
        )
    
        setDeletingEquipment(null)
      } catch (err) {
        setDeleteError(
          err.response?.data?.message || "Failed to delete equipment."
        )
      } finally {
        setDeleting(false)
      }
    }

    const handleLogout = async () => {
        try {
            await api.post("/user/logout")
            navigate("/login")
        } catch (error) {
            console.error("Logout failed:", error)
        }
    }
    
  return (
    <div className="min-h-screen bg-slate-50">

      <header className="flex items-center justify-between border-b bg-white px-8 py-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Equipment Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and monitor your equipment
          </p>
        </div>

        <div className="flex items-center gap-2">
  
</div>

        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full ${isConnected ? "bg-green-500" : "bg-red-500"}`} />

          <span className="text-sm font-medium text-slate-600">
            {isConnected ? "Live Updates" : "Disconnected"}
          </span>

          <div className="ml-4 flex items-center gap-3">
           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
            <CircleUser />
           </div>
        
           <button
             onClick={handleLogout}
             className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
           >
             <LogOut size={18} />
             Logout
          </button>
         </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 p-8">
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
           const Icon = stat.icon;
           return(
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>
                <span className={`rounded-lg px-3 py-2 ${stat.color}`}>
                  <Icon />
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-slate-800">
                {stat.value}
              </h2>
            </div>
          )})}
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b p-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">
                Equipment List
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage all equipment
              </p>
            </div>

            <button
              className="rounded-lg flex cursor-pointer bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              onClick={openAddModal}
            >
              <Plus /> Add Equipment
            </button>
          </div>


          <div className="flex flex-col gap-3 p-5 sm:flex-row">
            <input
              type="text"
              placeholder="Search by name or type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500 sm:max-w-sm"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg cursor-pointer border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-indigo-500"
            >
              <option value="All">All Status</option>
              <option value="Available">Available</option>
              <option value="In Use">In Use</option>
              <option value="Maintenance">Maintenance</option>
            </select>
          </div>

          {error && (
            <p className="px-5 pb-4 text-sm text-red-600">{error}</p>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-medium">Equipment Name</th>
                  <th className="px-6 py-4 font-medium">Type</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
                      Loading equipment...
                    </td>
                  </tr>
                ) : filteredEquipment.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
                      No equipment found.
                    </td>
                  </tr>
                ) : (
                  filteredEquipment.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-800">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {item.type}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            statusStyles[item.status] ||
                            "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(item)}
                            className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                            title="Edit equipment"
                          >
                            <Pencil size={17} />
                          </button>
                      
                          <button
                            onClick={() => {
                              setDeletingEquipment(item);
                              setDeleteError("");
                            }}
                            className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                            title="Delete equipment"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t px-6 py-4 text-sm text-slate-500">
            Showing {filteredEquipment.length} of {equipment.length} equipment
          </div>
        </section>
      </main>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
      
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  {editingEquipment ? "Edit Equipment" : "Add Equipment"}
                </h2>
                <p className="text-sm text-slate-500">
                  Enter the equipment details below.
                </p>
              </div>
      
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveEquipment} className="space-y-5 p-5">
      
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Equipment Name
                </label>
      
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="e.g. ROV Alpha"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500"
                />
              </div>
      
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Equipment Type
                </label>
      
                <input
                  type="text"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  placeholder="e.g. Underwater Camera"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500"
                />
              </div>
      
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Status
                </label>
      
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500"
                >
                  <option value="Available">Available</option>
                  <option value="In Use">In Use</option>
                  <option value="Maintenance">Maintenance</option>
                </select>
              </div>
      
              {formError && (
                <p className="text-sm text-red-600">{formError}</p>
              )}
     
              <div className="flex justify-end gap-3 border-t pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
      
                <button
                  type="submit"
                  disabled={saving}
                  className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  {saving? "Saving..." : editingEquipment ? "Save Changes": "Add Equipment"}
                </button>
              </div>
            </form>
          </div>
        </div>
     )}

     {deletingEquipment && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
        <Trash2 size={22} />
      </div>

      <h2 className="text-lg font-semibold text-slate-800">
        Delete Equipment?
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Are you sure you want to delete{" "}
        <span className="font-semibold text-slate-700">
          {deletingEquipment.name}
        </span>
        ? This action cannot be undone.
      </p>

      {deleteError && (
        <p className="mt-3 text-sm text-red-600">
          {deleteError}
        </p>
      )}

      <div className="mt-6 flex justify-end gap-3">
        <button
          disabled={deleting}
          onClick={() => setDeletingEquipment(null)}
          className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>

        <button
          disabled={deleting}
          onClick={handleDeleteEquipment}
          className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
        >
            
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  )
}
