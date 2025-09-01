import { useState } from "react";
import FeedbackList from "./components/FeedbackList";
import "./index.css";

function App() {
  const [feedback, setFeedback] = useState({
    name: "",
    email: "",
    course: "",
    semester: "",
    department: "",
    instructor: "",
    rating: "",
    feedbackText: "",
  });

  const [allFeedback, setAllFeedback] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [filter, setFilter] = useState("all"); // ⭐ Filter by rating

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFeedback((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingIndex !== null) {
      // Update existing feedback
      const updatedFeedbacks = [...allFeedback];
      updatedFeedbacks[editingIndex] = feedback;
      setAllFeedback(updatedFeedbacks);
      setEditingIndex(null);
    } else {
      // Add new feedback
      setAllFeedback((prev) => [...prev, feedback]);
    }

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);

    // Clear form
    setFeedback({
      name: "",
      email: "",
      course: "",
      semester: "",
      department: "",
      instructor: "",
      rating: "",
      feedbackText: "",
    });
  };

  const handleEdit = (index) => {
    setFeedback(allFeedback[index]);
    setEditingIndex(index);
  };

  const handleDelete = (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      setAllFeedback(allFeedback.filter((_, i) => i !== index));
    }
  };

  // ⭐ Filter Logic
  const filteredFeedbacks = allFeedback.filter((fb) => {
    if (filter === "all") return true;
    if (filter === "4plus") return fb.rating >= 4;
    if (filter === "5") return fb.rating === "5";
    return true;
  });

  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center py-8 px-4">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">
        🧑‍🎓 Student Feedback Portal
      </h1>

      {submitted && (
        <p className="text-green-600 font-semibold mb-4 animate-bounce">
          ✅ Feedback submitted successfully!
        </p>
      )}

      {/* 📝 Feedback Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-xl mb-6"
      >
        <label className="block font-medium mb-1">Name:</label>
        <input
          type="text"
          name="name"
          placeholder="John"
          required
          value={feedback.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        />

        <label className="block font-medium mb-1">Email:</label>
        <input
          type="email"
          name="email"
          placeholder="john@example.com"
          required
          value={feedback.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        />

        <label className="block font-medium mb-1">Course:</label>
        <input
          type="text"
          name="course"
          placeholder="Course Name"
          required
          value={feedback.course}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        />

        <label className="block font-medium mb-1">Semester:</label>
        <select
          name="semester"
          value={feedback.semester}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>

        <label className="block font-medium mb-1">Department:</label>
        <select
          name="department"
          value={feedback.department}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Department</option>
          <option value="CS">Computer Science</option>
          <option value="SE">Software Engineering</option>
          <option value="AI">Artificial Intelligence</option>
        </select>

        <label className="block font-medium mb-1">Instructor:</label>
        <input
          type="text"
          name="instructor"
          placeholder="Instructor Name"
          required
          value={feedback.instructor}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
        />

        {/* ⭐ Emoji Rating */}
        <p className="font-medium mb-2">Give Rating:</p>
        <div className="flex gap-3 mb-4">
          {[
            { val: 1, emoji: "😡" },
            { val: 2, emoji: "😐" },
            { val: 3, emoji: "🙂" },
            { val: 4, emoji: "😃" },
            { val: 5, emoji: "🤩" },
          ].map((item) => (
            <label
              key={item.val}
              className={`cursor-pointer text-2xl ${
                feedback.rating === String(item.val)
                  ? "scale-125"
                  : "opacity-60"
              }`}
            >
              <input
                type="radio"
                name="rating"
                value={item.val}
                checked={feedback.rating === String(item.val)}
                onChange={handleChange}
                className="hidden"
              />
              {item.emoji}
            </label>
          ))}
        </div>

        <label className="block font-medium mb-1">Feedback:</label>
        <textarea
          name="feedbackText"
          placeholder="Your feedback here..."
          required
          value={feedback.feedbackText}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 mb-4 focus:ring-2 focus:ring-blue-500"
          rows={4}
        ></textarea>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700 transition cursor-pointer"
        >
          {editingIndex !== null ? "Update Feedback" : "Submit Feedback"}
        </button>
      </form>

      {/* ⭐ Feedback Controls */}
      <div className="flex justify-between items-center w-full max-w-xl mb-4">
        <p className="text-blue-800 font-semibold">
          Total Feedbacks: {allFeedback.length}
        </p>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="all">Show All</option>
          <option value="4plus">4★ & above</option>
          <option value="5">Only 5★</option>
        </select>
      </div>

      {/* Feedback List */}
      <FeedbackList
        feedbacks={filteredFeedbacks}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;





















































// function Controlledform() {
//   const [name, setName] = useState("");

//   const handleChange = (e) => {
//     setName(e.target.value);
//     console.log(name);
//   };

//   return (
//     <div>
//       <form>
//         <input type="text" value={name} onChange={handleChange} />
//       </form>
//     </div>
//   );
// }
// export default Controlledform;

// export default function MyForm() {
//   const [email, setEmail] = useState("");
//   const handleSubmit=(e) =>{
//     e.preventDefault();
//     console.log("Form Submitted With Email:", email);
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//          type="email"
//          value={email}
//          onChange={(e) => setEmail(e.target.value)}
//          />
//          <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default function MyForm() {
//   const [email, setEmail] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if(!email.includes("@")) {
//       setError("Please Enter a Valid Email.");
//       return;
//     }
//     setError("");
//     alert("Submitted Succesfully");
//     setEmail("");
//     console.log(email);
//   }
//   return(
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Enter Email"
//         />
//         {error && <p style={{ color: "red" }}>{error}</p>}
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default function ValidatedForm() {
//   const [values, setValues] = useState({
//     userName: "",
//     fatherName: "",
//     email: ""
//   });
//   // console.log("values", values);
//   function handleValues(e) {
//     // setValues({...values, [e.target.name]: e.target.value});
//     setValues((pre) => ({
//       ...pre, [e.target.name]: e.target.value,
//     }))
//   }
//   const handleSubmit = (e) =>{
//     e.preventDefault();
//     setValues({userName: "", fatherName: "", email: ""});
//     console.log("Form Submitted:", values);
//     alert("Form Submitted Succesfully!");
//     setValues({userName: "", fatherName: "", email: ""})
//   }
//   return (
//     <div>
//       <form onSubmit={handleSubmit}>
//         <input type="text" name="userName" value={values.userName} onChange={handleValues} /> {" "}
//         <br />
//         <input type="text" name="fatherName" value={values.fatherName} onChange={handleValues} /> {" "}
//         <br />
//         <input type="email" name="email" value={values.email}  onChange={handleValues} /> {" "}
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }
