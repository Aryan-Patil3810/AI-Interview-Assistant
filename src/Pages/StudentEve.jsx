import axios from 'axios';
import React, { useState } from 'react'
import './Evaluation.css';

const StudentEve = ({ answers }) => {
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleEvaluate = async () => {
    try {
      const prompt = `
Evaluate the candidate interview.

Return ONLY valid JSON.

{
  "technicalSkills": 0,
  "communication": 0,
  "problemSolving": 0,
  "confidence": 0,
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "improvements": [],
  "recommendation": ""
}

Rules:
- Scores must be between 1 and 5.
- recommendation must be Hire, Consider, or Reject.
- Return JSON only.

Interview Data:

${answers.map((item, i) => `
Q${i + 1}: ${item.question}
A${i + 1}: ${item.answer}
`).join("\n")}
`;
      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: 'system', content: 'You Are an Interview generator' },
            { role: "user", content: prompt }
          ],

          temperature: 0.7,
          max_tokens: 800
        },

        {
          headers: {
            "Content-Type": "application/json",
            'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
          }
        }


      );

      const text = response.data.choices[0].message.content;
      const cleanJson =
        text.replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      const parsed = JSON.parse(cleanJson);

      setEvaluation(parsed);
    } catch (error) {
      console.log(error);

    }
  }

  const badgeClass =
    evaluation?.recommendation === "Hire"
      ? "hire"

      : evaluation?.recommendation === "Consider"
        ? "consider"

        : "reject";

  const overallRating = evaluation
    ? (
      (
        evaluation.technicalSkills +
        evaluation.communication +
        evaluation.problemSolving +
        evaluation.confidence
      ) / 4
    ).toFixed(1)
    : 0;

  return (
    <>
      <div className="evaluation-page">

        {!evaluation && (
          <div className="start-evaluation-card">

            <h1>Interview Completed 🎉</h1>

            <p>
              Generate an AI-powered report and
              receive professional feedback.
            </p>

            <button
              className="evaluate-btn"
              onClick={handleEvaluate}
            >
              {loading
                ? "Generating Report..."
                : "Generate AI Report"}
            </button>

          </div>
        )}

        {evaluation && (

          <div className="report-container">

            {/* OVERALL SCORE */}

            <div className="overall-card">

              <h2>Overall Rating</h2>

              <div className="overall-score">
                {overallRating}/5
              </div>

            </div>

            {/* SCORE CARDS */}

            <div className="score-grid">

              <div className="score-card">
                <h3>Technical Skills</h3>
                <h1>{evaluation.technicalSkills}/5</h1>
              </div>

              <div className="score-card">
                <h3>Communication</h3>
                <h1>{evaluation.communication}/5</h1>
              </div>

              <div className="score-card">
                <h3>Problem Solving</h3>
                <h1>{evaluation.problemSolving}/5</h1>
              </div>

              <div className="score-card">
                <h3>Confidence</h3>
                <h1>{evaluation.confidence}/5</h1>
              </div>

            </div>

            {/* RECOMMENDATION */}

            <div className="result-section">

              <span className={`badge-result ${badgeClass}`}>
                {evaluation.recommendation}
              </span>

            </div>

            {/* SUMMARY */}

            <div className="summary-card">
              <h2>Summary</h2>
              <p>{evaluation.summary}</p>
            </div>

            {/* STRENGTHS */}

            <div className="strength-card">

              <h2>Strengths</h2>

              <ul>
                {evaluation.strengths.map(
                  (item, index) => (
                    <li key={index}>
                      ✅ {item}
                    </li>
                  )
                )}
              </ul>

            </div>

            {/* WEAKNESSES */}

            <div className="weakness-card">

              <h2>Weaknesses</h2>

              <ul>
                {evaluation.weaknesses.map(
                  (item, index) => (
                    <li key={index}>
                      ⚠️ {item}
                    </li>
                  )
                )}
              </ul>

            </div>

            {/* IMPROVEMENTS */}

            <div className="improvement-card">

              <h2>Things To Improve</h2>

              <ul>
                {evaluation.improvements.map(
                  (item, index) => (
                    <li key={index}>
                      🚀 {item}
                    </li>
                  )
                )}
              </ul>

            </div>
            {/* ACTION BUTTONS */}

        <div className="action-buttons">

          <button
            className="download-btn"
            onClick={() => window.print()}
          >
            Download Report
          </button>

          <button
            className="retry-btn"
            onClick={() =>
              window.location.reload()
            }
          >
            New Interview
          </button>

        </div>

          </div>

        )}
    </div >
    </>
  )
}

export default StudentEve
