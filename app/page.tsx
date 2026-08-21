"use client"

import { useState } from "react"
import { CoverLetterInput, CoverLetterResult } from "../types/cover-letter"

export default function Home() {
  const [form, setForm] = useState<CoverLetterInput>({
    name: "",
    skills: "",
    jobTitle: "",
    company: "",
    jobDescription: "",
  })
  const [result, setResult] = useState<CoverLetterResult | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState<boolean>(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleGenerate() {
    if (!form.name || !form.skills || !form.jobTitle || !form.company) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error("Failed to generate cover letter")

      const data: CoverLetterResult = await res.json()
      setResult(data)
    } catch (err) {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleCopy() {
    if (!result) return
    navigator.clipboard.writeText(result.coverLetter)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main>
      <div className="hero">
        <h1>AI Cover Letter <span>Generator</span></h1>
        <p className="subtitle">
          Generate a professional cover letter in seconds
        </p>
      </div>

      <div className="content">
        <div className="form-section">
          <h2>Your Details</h2>

          <div className="form-grid">
            <div className="field">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Muhammad Waleed"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Job Title *</label>
              <input
                type="text"
                name="jobTitle"
                placeholder="Full Stack Developer"
                value={form.jobTitle}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Company Name *</label>
              <input
                type="text"
                name="company"
                placeholder="Google"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="field">
            <label>Your Skills *</label>
            <input
              type="text"
              name="skills"
              placeholder="Next.js, React, TypeScript, PostgreSQL, OpenAI API"
              value={form.skills}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label>Job Description (Optional)</label>
            <textarea
              name="jobDescription"
              placeholder="Paste the job description here for a more tailored letter..."
              value={form.jobDescription}
              onChange={handleChange}
              rows={5}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={
              loading ||
              !form.name ||
              !form.skills ||
              !form.jobTitle ||
              !form.company
            }
            className="generate-btn"
          >
            {loading ? "Generating..." : "Generate Cover Letter ✨"}
          </button>

          {error && <p className="error">{error}</p>}
        </div>

        {result && (
          <div className="result-section">
            <div className="subject-card">
              <p className="subject-label">Email Subject</p>
              <p className="subject-text">{result.subject}</p>
            </div>

            <div className="letter-card">
              <div className="letter-header">
                <h2>Your Cover Letter</h2>
                <button
                  onClick={handleCopy}
                  className="copy-btn"
                >
                  {copied ? "Copied! ✅" : "Copy 📋"}
                </button>
              </div>
              <div className="letter-body">
                {result.coverLetter.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </div>

            <div className="tips-card">
              <h3>💡 Pro Tips</h3>
              <ul>
                {result.tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}