import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Loader2 } from "lucide-react";
import { fetchKnowledgeBase } from "../api/knowledgeBaseApi";

export default function KnowledgeBaseCategory() {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDocs();
  }, [categoryId]);

  const fetchDocs = async () => {
    try {
      const token = localStorage.getItem("token");

      // Pass the frontend category string directly
      const res = await fetchKnowledgeBase(token, categoryId);
      setDocs(res.data || []);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };

  const categoryTitle = categoryId
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-4 text-gray-700 hover:text-green-700"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <h1 className="text-3xl font-bold mb-6">{categoryTitle}</h1>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-500">
          <Loader2 className="animate-spin" size={20} /> Loading documents...
        </div>
      ) : docs.length === 0 ? (
        <p className="text-gray-500">No documents found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {docs.map((doc) => (
            <div
              key={doc._id}
              className="bg-white shadow-md rounded-xl p-4 border border-gray-200 hover:shadow-lg transition cursor-pointer"
              onClick={() => window.open(doc.fileUrl, "_blank")}
            >
              <FileText className="text-green-600 mb-2" size={26} />
              <h3 className="font-semibold text-lg mb-1">{doc.title}</h3>
              <p className="text-xs text-gray-500">{doc.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
