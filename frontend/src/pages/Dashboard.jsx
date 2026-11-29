import { useEffect, useState } from "react";

function Dashboard({ user, onLogout }) {
  const [courses, setCourses] = useState([]);
  const [enrolledIds, setEnrolledIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrollingId, setEnrollingId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const coursesResponse = await fetch(
          "http://localhost:5000/api/courses",
        );

        const coursesData = await coursesResponse.json();

        if (!coursesResponse.ok || !coursesData.success) {
          throw new Error("Failed to load courses");
        }

        setCourses(coursesData.courses);

        if (user?._id) {
          const enrollmentResponse = await fetch(
            `http://localhost:5000/api/enrollments/${user._id}`,
          );

          const enrollmentData = await enrollmentResponse.json();

          if (!enrollmentResponse.ok || !enrollmentData.success) {
            throw new Error("Failed to load enrollments");
          }

          setEnrolledIds(enrollmentData.courses.map((course) => course._id));
        }
      } catch (err) {
        setError("Unable to load courses. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const handleEnroll = async (courseId) => {
    if (!user?._id) {
      setMessage("Please login again to enroll.");
      return;
    }

    setEnrollingId(courseId);
    setMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/enrollments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user._id,
          courseId: courseId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Enrollment failed");
      }

      setEnrolledIds((previous) => [...previous, courseId]);
      setMessage("Successfully enrolled in the course!");
    } catch (err) {
      setMessage(err.message);
    } finally {
      setEnrollingId("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <header className="flex justify-between items-center bg-white p-5 rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold text-blue-600">AI Learning Portal</h1>

        <button
          onClick={onLogout}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </header>

      <main className="mt-8">
        <h2 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.name || "Student"}!
        </h2>

        <p className="text-gray-500 mt-2">
          Continue your personalized learning journey.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold">Available Courses</h3>
            <p className="text-gray-500 mt-2">Explore your courses.</p>
            <p className="text-blue-600 font-bold mt-3">
              {courses.length} Courses Available
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold">Learning Progress</h3>
            <p className="text-gray-500 mt-2">Track your progress.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold">AI Tutor</h3>
            <p className="text-gray-500 mt-2">Get help with learning.</p>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-5">
            Available Courses
          </h2>

          {loading && <p className="text-gray-500">Loading courses...</p>}

          {error && <p className="text-red-500">{error}</p>}

          {message && (
            <p className="text-blue-600 font-semibold mb-4">{message}</p>
          )}

          {!loading && !error && courses.length === 0 && (
            <p className="text-gray-500">No courses available.</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const isEnrolled = enrolledIds.includes(course._id);

              return (
                <div
                  key={course._id}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <span className="text-sm text-blue-600 font-semibold">
                    {course.category}
                  </span>

                  <h3 className="text-xl font-bold mt-3">{course.title}</h3>

                  <p className="text-gray-500 mt-2">{course.description}</p>

                  <div className="flex justify-between items-center mt-5">
                    <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                      {course.level}
                    </span>

                    <span className="text-sm text-gray-500">
                      {course.duration}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      alert("Enroll button clicked!");
                      handleEnroll(course._id);
                    }}
                    disabled={isEnrolled || enrollingId === course._id}
                    className={`w-full mt-5 px-4 py-2 rounded-lg text-white ${
                      isEnrolled
                        ? "bg-green-600 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {isEnrolled
                      ? "Enrolled"
                      : enrollingId === course._id
                        ? "Enrolling..."
                        : "Enroll Now"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
