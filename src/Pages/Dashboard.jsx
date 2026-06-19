import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./Dashboard.css";
import StudentEve from './StudentEve';


const Dashboard = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        education: '',
        skills: '',
        experiance: '',
        interviewType: '',
    });

    const [question, setQuestion] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [finished, setFinished] = useState(false);


    const changeInput = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const generatePrompt = async (e) => {
        e.preventDefault();
        const { name, education, skills, experiance, interviewType } = formData;
        const generatePrompt = `Generate 10 coding + theory interview question for below candidate
        name: ${name}
        education: ${education}
        skills:${skills}
        experiance:${experiance}
        Target Company Type : ${interviewType}
        only give me numeric list of 10 question and add candidate name in between some questions
        `

        try {
            setLoading(true);
            console.log("Started")
            const response = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: 'system', content: 'You Are an Interview generator' },
                        { role: "user", content: generatePrompt }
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
            const fq = text.split("\n").filter(q => q.trim() !== "");
            const que = fq.map(q => ({
                question: q,
                answer: ""
            }));

            setQuestion(que);
            setAnswers(que);
            setCurrentIndex(0);
            setFinished(false);


        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    }


    const handleAnswerChange = (e) => {
        const updateAnswer = [...answers];
        updateAnswer[currentIndex].answer = e.target.value;
        setAnswers(updateAnswer)
    }

    const handleNext = () => {
        if (currentIndex < question.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            setFinished(true);
        }
    }

    const progress =
    question.length > 0
      ? ((currentIndex + 1) / question.length) * 100
      : 0;


    return (
        <>
            <div className='dashboard-page'>
                <div className="dashboard-navbar">
                    <h2>AI Interview Assistant</h2>
                    <button
                        className="logout-btn"
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>
                </div>
                {/* <h1 className='p-3 bg-success text-white text-center fw-bold '>Welcome Dashboard</h1> */}

                {question.length === 0 && (
                    <div className="form-container">

                        <div className="left-section">
                            <h1>Create Interview</h1>

                            <p>
                                Generate personalized AI interview
                                questions based on your profile.
                            </p>

                            <form onSubmit={generatePrompt}>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    onChange={changeInput}
                                    required
                                />

                                <input
                                    type="text"
                                    name="education"
                                    placeholder="Education"
                                    onChange={changeInput}
                                    required
                                />

                                <input
                                    type="text"
                                    name="skills"
                                    placeholder="Skills (Java, React, SQL)"
                                    onChange={changeInput}
                                    required
                                />

                                <input
                                    type="text"
                                    name="experiance"
                                    placeholder="Experience"
                                    onChange={changeInput}
                                />

                                <input
                                    type="text"
                                    name="interviewType"
                                    placeholder="Company Type"
                                    onChange={changeInput}
                                />

                                <button
                                    type="submit"
                                    className="generate-btn"
                                >
                                    {loading
                                        ? "Generating..."
                                        : "Generate Interview"}
                                </button>
                            </form>
                        </div>

                        <div className="right-section">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                                alt="AI"
                            />

                            <h3>AI Powered Interview</h3>

                            <p>
                                Practice like Google, Amazon,
                                Microsoft and top startups.
                            </p>
                        </div>
                    </div>
                )}

                {/* QUESTIONS */}

                {question.length > 0 && !finished && (
                    <div className="question-card">

                        <h2>
                            Question {currentIndex + 1} / {question.length}
                        </h2>

                        <div className="progress">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${progress}%`,
                                }}
                            ></div>
                        </div>

                        <h3 className="question-text">
                            {question[currentIndex].question}
                        </h3>

                        <textarea
                            rows="8"
                            placeholder="Write your answer here..."
                            value={answers[currentIndex].answer}
                            onChange={handleAnswerChange}
                        />

                        <button
                            className="next-btn"
                            onClick={handleNext}
                        >
                            {currentIndex === question.length - 1
                                ? "Finish Interview"
                                : "Next Question"}
                        </button>
                    </div>
                )}

                {finished === true && <StudentEve answers={answers} />}
            </div >


        </>
    )
};

export default Dashboard
