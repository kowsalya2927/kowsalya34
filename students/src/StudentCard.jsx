function StudentCard({ student }) {
    const showDetails = () => {
        alert(
            "Name: " + student.name +
            "/nCourse: " + student.course
        );
    };
    return (
        <div className="student-card">
            <h2>{student.name}</h2>
            <p>ID: {student.id}</p>
            <p>Course: {student.course}</p>
            <p>Role: {student.role}</p>
            <p>Collage: {student.collage}</p>
            <button onClick={showDetails}>
                View Details
            </button>
        </div>
    );

}
export default StudentCard;
