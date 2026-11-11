"use client";

import { useState, type FormEvent } from "react";

export default function SurveyPage() {
  // Every control on this form writes a string: radio groups pass their label,
  // the textarea passes `e.target.value`.
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (name: string, value: string) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/survey", {
      method: "POST",
      body: JSON.stringify(form),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      setSuccess(true);
    }

    setLoading(false);
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <h1 className="text-2xl font-semibold text-amber-800">
          Thank you for your feedback 🙏
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow">
        <h1 className="text-3xl font-bold text-amber-800 mb-6">
          Series Discussion Survey
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Example Question */}
          <div>
            <p className="font-medium">How long have you been part of our church?</p>
            { ["Brand new","1-5 Years","5-10 Years","10+ Years"].map(v => (
              <label key={v} className="block">
                <input type="radio" name="duration" onChange={()=>handleChange("duration", v)} /> {v}
              </label>
            )) }
          </div>

          <div>
            <p className="font-medium">Did you attend in March?</p>
            { ["Yes","No"].map(v => (
              <label key={v} className="block">
                <input type="radio" name="attended" onChange={()=>handleChange("attended", v)} /> {v}
              </label>
            )) }
          </div>

          <div>
            <p className="font-medium">What did you enjoy most?</p>
            <textarea
              className="w-full border rounded p-2"
              onChange={(e)=>handleChange("enjoyed", e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="bg-amber-600 text-white px-6 py-2 rounded-xl"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>

        </form>
      </div>
    </div>
  );
}
