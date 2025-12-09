// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Eye, Trash2, PlusCircle } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../Pages/Navbar";

axios.defaults.withCredentials = true;

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [previewHtml, setPreviewHtml] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDesigns = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await axios.get(
          "http://localhost:3000/prompt/getAllDesigns"
        );

        let payload = res.data;
        let normalized = [];

        if (Array.isArray(payload)) normalized = payload;
        else if (payload?.designs) normalized = payload.designs;
        else if (payload?.data) normalized = payload.data;
        else if (payload?.results) normalized = payload.results;
        else normalized = [payload];

        setData(normalized);
      } catch (err) {
        setError(" Failed to load designs. Check console. " + err);
      } finally {
        setLoading(false);
      }
    };

    fetchDesigns();
  }, []);

  const extractHtmlFromDesign = (design) => {
    if (!design) return "";
    let p = design.prompt ?? design.designCode ?? design.html ?? "";
    if (Array.isArray(p)) p = p.join("\n");
    if (typeof p !== "string") return "";
    return p.replace(/^```(?:html|jsx|js)?\n?|```$/g, "").trim();
  };

  // delete the design
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Delete
  const handleDelete = async (id) => {
    setLoading(true);
    if (!confirm("Delete this design?")) return;
    await delay(4000);

    try {
      await axios.delete(`http://localhost:3000/prompt/deletePrompt/${id}`);

      const Newdata = data.filter((design) => design._id !== id);
      setData(Newdata);
    } catch (err) {
      alert("Delete failed — check console." + err);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* NAVBAR */}
      <Navbar className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/10 shadow-lg border-b border-white/10" />

      <div className="pt-24 px-6 pb-20">
        {/* HEADER */}
        <motion.header
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
            Your Saved Designs
          </h1>
          <p className="mt-3 text-gray-300 text-lg">
            View, preview, manage and create new designs easily.
          </p>
        </motion.header>

        {/* LOADING */}
        {loading && (
          <motion.div
            className="text-center text-gray-400 py-16 text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Loading your designs...
          </motion.div>
        )}

        {/* ERROR */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-400 rounded-xl text-red-200 text-center">
            {error}
          </div>
        )}

        {/* EMPTY */}
        {!loading && data.length === 0 && (
          <div className="p-10 bg-white/10 rounded-2xl text-center backdrop-blur-md border border-white/10 shadow-xl">
            <h2 className="text-2xl font-semibold text-gray-200">
              No designs saved yet.
            </h2>
            <p className="mt-1 text-gray-400">
              Create your first beautiful design!
            </p>
          </div>
        )}

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
          {data.map((design, index) => (
            <motion.div
              key={design._id ?? index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/10 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
                {/* TITLE */}
                <h2 className="text-xl font-bold text-white mb-3">
                  {design?.title || `Design ${index + 1}`}
                </h2>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() =>
                      setPreviewHtml(extractHtmlFromDesign(design))
                    }
                    className="flex-1 bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <Eye size={18} /> Preview
                  </button>

                  <button
                    onClick={() => handleDelete(design._id)}
                    className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CREATE NEW */}
        <motion.div
          className="mt-20 mx-auto w-fit p-10 bg-white/10 rounded-2xl backdrop-blur-lg shadow-xl border border-white/10 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-3xl font-bold mb-5">Create New Design</h1>

          <button
            onClick={() => navigate("/CodeVisualizer")}
            className="flex items-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r 
            from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 
            text-white font-semibold shadow-lg hover:shadow-2xl active:scale-95 transition "
          >
            <PlusCircle size={20} />
            New
          </button>
        </motion.div>

        {/* MODAL */}
        {previewHtml && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setPreviewHtml(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-xl w-full max-w-5xl h-[80vh] rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 140 }}
            >
              {/* HEADER */}
              <div className="flex justify-between items-center p-4 bg-white/10 border-b border-white/20">
                <h3 className="text-lg font-semibold text-white">Preview</h3>

                <button
                  onClick={() => setPreviewHtml(null)}
                  className="px-4 py-1 rounded-md bg-red-500 hover:bg-red-600 transition"
                >
                  Close
                </button>
              </div>

              {/* CONTENT */}
              <iframe
                title="Preview"
                className="w-full h-full bg-white"
                srcDoc={previewHtml}
              />
            </motion.div>
          </motion.div>
        )}
      </div>


      
    </div>
  );
}
