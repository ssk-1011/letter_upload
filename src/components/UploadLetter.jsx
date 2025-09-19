import { useState, useRef, useEffect } from "react";
import {
  DocumentTextIcon,
  XMarkIcon,
  TrashIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { CalendarIcon, EyeIcon, UserIcon } from "lucide-react";
import LetterRequestsTable from "./LetterRequestsTable";
import CreateFile from "./CreateFile";

// ✅ Declare BASE_URL here
const BASE_URL = "https://api.aknu.pinkmoontech.com/api";

const UploadLetter = () => {
  const [formData, setFormData] = useState({
    title: "",
    uploadedBy: "",
    file: null,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const [uploadedLetters, setUploadedLetters] = useState([]);
  const [letterRequests, setLetterRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("uploaded");

  const API_URL = `${BASE_URL}/letters`;
  const REQUESTS_API_URL = `${BASE_URL}/letters/get-requests`;

  const fetchLetters = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUploadedLetters(data);
      console.log(data)
    } catch (err) {
      console.error("Error fetching letters:", err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await fetch(REQUESTS_API_URL);
      const data = await res.json();
      setLetterRequests(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error("Error fetching requests:", err);
      setLetterRequests([]);
    }
  };

  useEffect(() => {
    fetchLetters();
    fetchRequests();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setFormData({ ...formData, file });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Letter Title is required";
    if (!formData.uploadedBy.trim())
      newErrors.uploadedBy = "Uploader name is required";
    if (!formData.file) newErrors.file = "File is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("title", formData.title);
      fd.append("uploadedBy", formData.uploadedBy);
      fd.append("dateFiled", new Date().toISOString());
      fd.append("file", formData.file);

      const res = await fetch(API_URL, {
        method: "POST",
        body: fd,
      });

      if (!res.ok) throw new Error("Upload failed");
      const newLetter = await res.json();
      fetchLetters();
      fetchRequests();
      setUploadedLetters([...uploadedLetters, newLetter]);
      setFormData({ title: "", uploadedBy: "", file: null });
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setUploadedLetters(uploadedLetters.filter((l) => l._id !== id));
    } catch (err) {
      console.error("Error deleting letter:", err);
    }
  };

  const handleDownload = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/file`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "letter";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Error downloading file:", err);
    }
  };

  return (
    <div className="space-y-6 px-8">
      <div className="flex items-center justify-between mt-8">
        <h2 className="text-xl font-semibold text-gray-800">📄 Upload Letters</h2>
        <span className="text-sm text-gray-500">
          {new Date().toLocaleDateString()}
        </span>
      </div>
      

      <div className="flex space-x-6 border-b border-gray-200 mb-4">
        <button
          onClick={() => setActiveTab("uploaded")}
          className={`pb-2 text-sm font-medium ${
            activeTab === "uploaded"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Uploaded Letters
        </button>
<button
  onClick={() => setActiveTab("create")}
  className={`pb-2 text-sm font-medium ${
    activeTab === "create"
      ? "border-b-2 border-blue-600 text-blue-600"
      : "text-gray-500 hover:text-gray-700"
  }`}
>
  Create Letter
</button>
   
        <button
          onClick={() => setActiveTab("requests")}
          className={`pb-2 text-sm font-medium ${
            activeTab === "requests"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Letter Requests
        </button>
      </div>
      

      {activeTab === "uploaded" && (
        <>
          <form onSubmit={handleSubmit} className="bg-white rounded-lg p-4 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.title
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:ring-blue-200"
                  }`}
                  placeholder="Letter Title"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                )}
              </div>

              <div>
                <input
                  type="text"
                  id="uploadedBy"
                  name="uploadedBy"
                  value={formData.uploadedBy}
                  onChange={handleChange}
                  className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
                    errors.uploadedBy
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-300 focus:ring-blue-200"
                  }`}
                  placeholder="Uploaded By"
                />
                {errors.uploadedBy && (
                  <p className="mt-1 text-sm text-red-500">{errors.uploadedBy}</p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-1.5 text-sm">
                Letter File
              </label>
              <div className="flex items-center">
                <label className="flex flex-col items-center px-3 py-3 bg-white rounded-lg border border-dashed border-gray-300 cursor-pointer hover:bg-gray-50">
                  <DocumentTextIcon className="h-5 w-5 text-[#525B88] mb-1" />
                  <span className="text-xs text-gray-600">
                    {formData.file ? formData.file.name : "Choose a file"}
                  </span>
                  <input
                    type="file"
                    id="file"
                    name="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,application/pdf"
                    ref={fileInputRef}
                  />
                </label>
                {formData.file && (
                  <button
                    type="button"
                    onClick={() => {
                      setFormData({ ...formData, file: null });
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="ml-3 p-1.5 text-red-500 hover:text-red-700"
                    title="Remove file"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
              {errors.file && (
                <p className="mt-1 text-sm text-red-500">{errors.file}</p>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-1.5 bg-[#525B88] text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
                disabled={loading}
              >
                {loading ? "Uploading..." : "Upload Letter"}
              </button>
            </div>
          </form>

          {uploadedLetters.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-semibold text-gray-800">
                    Uploaded Letters
                  </h3>
                  <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                    {uploadedLetters.length}{" "}
                    {uploadedLetters.length === 1 ? "item" : "items"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {uploadedLetters.map((letter) => (
                    <div
                      key={letter._id}
                      className="border border-gray-200 rounded-lg p-4 flex flex-col transition-all duration-300 hover:shadow-lg hover:border-blue-100 hover:translate-y-[-2px]"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-medium text-gray-900 line-clamp-2">
                          {letter.title}
                        </h4>
                        <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                          {new Date(letter.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="space-y-1.5 mb-4">
                        <p className="text-sm text-gray-600 flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1.5 text-gray-400" />
                          <span className="font-medium">Filed On:</span>&nbsp;
                          <span>
                            {letter.dateFiled
                              ? new Date(letter.dateFiled).toLocaleDateString("en-US", {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                })
                              : "—"}
                          </span>
                        </p>
                        <p className="text-sm text-gray-600 flex items-center">
                          <UserIcon className="h-4 w-4 mr-1.5 text-gray-400" />
                          <span>Uploaded by:&nbsp;</span>
                          <span className="font-medium">{letter.uploadedBy}</span>
                        </p>
                      </div>

                      <div className=" p-2 rounded-lg mb-4 flex-1 border border-gray-100 overflow-hidden">
                        {letter.file?.contentType?.includes("image") ? (
                          <div className="relative h-40 rounded-md overflow-hidden">
                            <img
                              src={`${API_URL}/${letter._id}/file`}
                              alt={letter.title}
                              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 hover:opacity-90"
                              loading="lazy"
                            />
                          </div>
                        ) : letter.file?.contentType?.includes("pdf") ? (
                          <div className="relative h-40 rounded-md overflow-hidden bg-white">
                            <iframe
                              src={`${API_URL}/${letter._id}/file`}
                              title={letter.title}
                              className="w-full h-full border-0"
                              loading="lazy"
                            />
                          </div>
                        ) : (
                          <div className="flex flex-col justify-center items-center h-40 bg-white rounded-md">
                            <DocumentTextIcon className="h-12 w-12 text-gray-400 mb-2" />
                            <span className="text-xs text-gray-500">
                              Document Preview
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <a
                          href={`${API_URL}/${letter._id}/file`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center transition-colors duration-200"
                        >
                          <EyeIcon className="h-4 w-4 mr-1.5" />
                          View Full
                        </a>
                        <div className="flex space-x-3">
                          <button
                            onClick={() => handleDownload(letter._id)}
                            className="text-gray-500 hover:text-blue-600 transition-colors duration-200"
                            title="Download"
                          >
                            <ArrowDownTrayIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (
                                window.confirm(
                                  "Are you sure you want to delete this letter?"
                                )
                              ) {
                                handleDelete(letter._id);
                              }
                            }}
                            className="text-gray-500 hover:text-red-600 transition-colors duration-200"
                            title="Delete"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      )}
      {activeTab === "create" && <CreateFile />}

      {activeTab === "requests" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-semibold text-gray-800">Letter Requests</h3>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              {letterRequests.length} {letterRequests.length === 1 ? "request" : "requests"}
            </span>
          </div>
          <LetterRequestsTable requests={letterRequests} />
        </div>
      )}
    </div>
  );
};

export default UploadLetter;
