function FeedbackList({ feedbacks, onEdit, onDelete }) {
  if (!feedbacks || feedbacks.length === 0) {
    return <p className="text-gray-600">No feedback available.</p>;
  }

  return (
    <div className="w-full max-w-xl">
      {feedbacks.map((fb, index) => (
        <div
          key={index}
          className="bg-white shadow-md rounded-xl p-4 mb-4 border-l-4 border-blue-500"
        >
          <p><strong>Name:</strong> {fb.name}</p>
          <p><strong>Email:</strong> {fb.email}</p>
          <p><strong>Course:</strong> {fb.course}</p>
          <p><strong>Semester:</strong> {fb.semester}</p>
          <p><strong>Department:</strong> {fb.department}</p>
          <p><strong>Instructor:</strong> {fb.instructor}</p>
          <p><strong>Rating:</strong> {fb.rating}⭐</p>
          <p><strong>Feedback:</strong> {fb.feedbackText}</p>

          <div className="flex gap-3 mt-3">
            <button
              onClick={() => onEdit(index)}
              className="bg-yellow-400 px-3 py-1 rounded-lg hover:bg-yellow-500 cursor-pointer"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => onDelete(index)}
              className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 cursor-pointer"
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
