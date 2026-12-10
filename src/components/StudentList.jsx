import { students } from "../data/student";
import StudentCard from "./StudentCard";

function StudentList() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {
                students.map(student => (
                    <StudentCard 
                        key={student.id}
                        id={student.id}
                        name={student.name}
                        course={student.course}
                    />
                ))
            }
        </div>
    )
}

export default StudentList;