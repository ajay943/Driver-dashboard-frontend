import React, { useState, useRef } from "react";
import { X, Upload, FileText, Loader2, CheckCircle, XCircle } from "lucide-react";

const AddDriverModal = ({ isOpen, onClose, onDriverAdded }) => {
  const [formData, setFormData] = useState({
    name: "",
    driverId: "",
    phone: "",
    licenseNumber: "",
    address: "",
    status: "Active",
  });

  const [files, setFiles] = useState({
    driverLicense: null,
    medicalCertificate: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const driverLicenseInputRef = useRef(null);
  const medicalCertificateInputRef = useRef(null);

  const [dragActive, setDragActive] = useState({
    driverLicense: false,
    medicalCertificate: false,
  });

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleFileChange = (e, key) => {
    const file = e.target.files[0];
    if (!file) return;
    setFiles({ ...files, [key]: file });
  };

  const handleDrag = (e, key) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive({ ...dragActive, [key]: true });
    } else if (e.type === "dragleave") {
      setDragActive({ ...dragActive, [key]: false });
    }
  };

  const handleDrop = (e, key) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (!file) return;
    setFiles({ ...files, [key]: file });
    setDragActive({ ...dragActive, [key]: false });
  };

  const handleFileRemove = (key) => {
    setFiles({ ...files, [key]: null });
    if (key === "driverLicense") driverLicenseInputRef.current.value = "";
    if (key === "medicalCertificate") medicalCertificateInputRef.current.value = "";
  };

  const formatFileSize = (bytes) =>
    bytes < 1024
      ? `${bytes} B`
      : bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const body = new FormData();
      Object.keys(formData).forEach((k) => body.append(k, formData[k]));
      if (files.driverLicense) body.append("driverLicense", files.driverLicense);
      if (files.medicalCertificate) body.append("medicalCertificate", files.medicalCertificate);

      const res = await fetch("http://localhost:5000/adddriver", {
        method: "POST",
        body,
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.message);

      setSuccess(true);
      onDriverAdded && onDriverAdded();

      setFormData({
        name: "",
        driverId: "",
        phone: "",
        licenseNumber: "",
        address: "",
        status: "Active",
      });

      setFiles({ driverLicense: null, medicalCertificate: null });
      driverLicenseInputRef.current.value = "";
      medicalCertificateInputRef.current.value = "";

      setTimeout(() => {
        onClose();
        setSuccess(false);
      }, 1200);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-center items-center p-4">
      <div className="bg-card rounded-xl border border-slate-700 shadow-xl w-full max-w-3xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700">
          <h2 className="text-xl font-semibold text-white">Add Driver</h2>
          <button onClick={onClose} className="text-slate-300 hover:text-white">
            <X size={22} />
          </button>
        </div>

        {/* Form (new design) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-lg text-sm">
              Driver added successfully!
            </div>
          )}

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: "Full Name *", name: "name", placeholder: "e.g. John Doe", required: true },
              { label: "Driver ID *", name: "driverId", placeholder: "e.g. DRV-2024-001", required: true },
              { label: "Phone Number *", name: "phone", placeholder: "e.g. 9999999999", required: true },
            ].map((item) => (
              <div className="space-y-2" key={item.name}>
                <label className="text-sm font-medium text-slate-300">{item.label}</label>
                <input
                  type="text"
                  required={item.required}
                  name={item.name}
                  value={formData[item.name]}
                  onChange={handleInputChange}
                  placeholder={item.placeholder}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:border-primary focus:outline-none transition"
                />
              </div>
            ))}

            {/* Status */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Status *</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:border-primary transition"
              >
                <option>Active</option>
                <option>Inactive</option>
                <option>On Leave</option>
              </select>
            </div>

            {/* License Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">License Number</label>
              <input
                type="text"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleInputChange}
                placeholder="e.g. DL-987654321"
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:border-primary transition"
              />
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Enter full address"
              rows={3}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:border-primary transition resize-none"
            ></textarea>
          </div>

          {/* File Uploads — exact UI from sample */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-slate-300 border-b border-slate-700 pb-2">Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Driver License */}
              <FileUploadBox
                file={files.driverLicense}
                label="Driver License"
                icon={FileText}
                drag={dragActive.driverLicense}
                sizeFormatter={formatFileSize}
                uploadRef={driverLicenseInputRef}
                onRemove={() => handleFileRemove("driverLicense")}
                onChange={(e) => handleFileChange(e, "driverLicense")}
                onDrag={(e) => handleDrag(e, "driverLicense")}
                onDrop={(e) => handleDrop(e, "driverLicense")}
              />

              {/* Medical Certificate */}
              <FileUploadBox
                file={files.medicalCertificate}
                label="Medical Certificate"
                icon={Upload}
                drag={dragActive.medicalCertificate}
                sizeFormatter={formatFileSize}
                uploadRef={medicalCertificateInputRef}
                onRemove={() => handleFileRemove("medicalCertificate")}
                onChange={(e) => handleFileChange(e, "medicalCertificate")}
                onDrag={(e) => handleDrag(e, "medicalCertificate")}
                onDrop={(e) => handleDrop(e, "medicalCertificate")}
              />
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700 flex justify-end gap-3 bg-card rounded-b-xl">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2.5 rounded-lg bg-yellow-400 text-gray-900 hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="add-driver-form"
            disabled={loading}
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? <><Loader2 className="animate-spin" size={18} /> Saving...</> : "Save Driver"}
          </button>
        </div>
      </div>
    </div>
  );
};

// File Upload Component
const FileUploadBox = ({
  file,
  label,
  icon: Icon,
  drag,
  sizeFormatter,
  uploadRef,
  onRemove,
  onChange,
  onDrag,
  onDrop,
}) => (
  <div
    className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group transition
      ${drag ? "border-primary bg-primary/10" : file ? "border-emerald-500 bg-emerald-500/10" : "border-slate-700 hover:border-primary/50"}
    `}
    onDragEnter={onDrag}
    onDragLeave={onDrag}
    onDragOver={onDrag}
    onDrop={onDrop}
    onClick={() => uploadRef.current?.click()}
  >
    <input ref={uploadRef} type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={onChange} className="hidden" />
    {file ? (
      <>
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
          <CheckCircle size={24} className="text-emerald-400" />
        </div>
        <p className="text-sm font-medium text-emerald-400">{label}</p>
        <p className="text-xs text-slate-400 truncate px-2">{file.name}</p>
        <p className="text-xs text-slate-500">{sizeFormatter(file.size)}</p>
        <button type="button" onClick={(e) => { e.stopPropagation(); onRemove(); }} className="mt-2 text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1">
          <XCircle size={14} /> Remove
        </button>
      </>
    ) : (
      <>
        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-2 group-hover:bg-primary/20">
          <Icon size={24} className="text-slate-400 group-hover:text-primary" />
        </div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        <p className="text-xs text-slate-500">Click to upload or drag & drop</p>
      </>
    )}
  </div>
);

export default AddDriverModal;
