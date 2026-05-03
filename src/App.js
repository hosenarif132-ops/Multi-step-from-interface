import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const steps = [
  { title: "Personal Info" },
  { title: "Address" },
  { title: "Professional" },
  { title: "Review" },
];

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    country: "",
    qualification: "",
    skills: "",
    experience: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("formData");
    if (saved) setFormData(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const validate = () => {
    let err = {};

    if (step === 0) {
      if (!formData.name) err.name = "Full name is required";
      if (!/\S+@\S+\.\S+/.test(formData.email)) err.email = "Enter a valid email";
      if (!/^\d{10}$/.test(formData.phone)) err.phone = "Enter 10 digit phone";
    }

    if (step === 1) {
      if (!formData.city) err.city = "City is required";
      if (!formData.state) err.state = "State is required";
      if (!formData.country) err.country = "Country is required";
    }

    if (step === 2) {
      if (!formData.qualification) err.qualification = "Required";
      if (!formData.skills) err.skills = "Required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const next = () => validate() && setStep(step + 1);
  const prev = () => setStep(step - 1);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fakeApiCall = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // simulate success 80%
        Math.random() > 0.2 ? resolve("Success") : reject("Error");
      }, 1500);
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await fakeApiCall();
      localStorage.removeItem("formData");
      showToast("Form submitted successfully 🎉");
      setFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        state: "",
        country: "",
        qualification: "",
        skills: "",
        experience: "",
      });
      setStep(0);
    } catch (err) {
      showToast("Something went wrong ❌", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-50 p-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Multi Step Form
        </h1>

        {/* Toast */}
        {toast && (
          <div className={`fixed top-5 right-5 px-4 py-2 rounded shadow text-white ${toast.type === "error" ? "bg-red-500" : "bg-green-500"}`}>
            {toast.message}
          </div>
        )}

        {/* Stepper */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold ${
                  i <= step ? "bg-indigo-600 text-white" : "bg-gray-300"
                }`}
              >
                {i + 1}
              </div>
              <span className="text-xs mt-2">{s.title}</span>
            </div>
          ))}
        </div>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-2xl shadow"
        >
          {step === 0 && (
            <FormFields formData={formData} errors={errors} handleChange={handleChange} fields={["name","email","phone"]} />
          )}

          {step === 1 && (
            <FormFields formData={formData} errors={errors} handleChange={handleChange} fields={["city","state","country"]} />
          )}

          {step === 2 && (
            <FormFields formData={formData} errors={errors} handleChange={handleChange} fields={["qualification","skills","experience"]} />
          )}

          {step === 3 && (
            <div className="space-y-2">
              {Object.entries(formData).map(([k, v]) => (
                <p key={k}><strong>{k}:</strong> {v || "-"}</p>
              ))}
            </div>
          )}

          <div className="flex justify-between mt-6">
            {step > 0 && (
              <button onClick={prev} className="px-4 py-2 bg-gray-300 rounded">
                Previous
              </button>
            )}

            {step < steps.length - 1 ? (
              <button onClick={next} className="ml-auto px-4 py-2 bg-indigo-600 text-white rounded">
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="ml-auto px-4 py-2 bg-green-600 text-white rounded flex items-center gap-2"
              >
                {loading && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                {loading ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FormFields({ formData, errors, handleChange, fields }) {
  return (
    <div className="grid gap-4">
      {fields.map((field) => (
        <div key={field}>
          <label className="block text-sm mb-1 capitalize">{field}</label>
          <input
            name={field}
            value={formData[field]}
            onChange={handleChange}
            className={`w-full border p-2 rounded ${errors[field] ? "border-red-500" : ""}`}
          />
          {errors[field] && <p className="text-red-500 text-xs">{errors[field]}</p>}
        </div>
      ))}
    </div>
  );
}
