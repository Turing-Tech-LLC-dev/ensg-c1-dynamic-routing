import { useParams, useNavigate } from "react-router";
import { students } from "../data/student";

function ViewStudentDetails() {
    const {id} = useParams();
    const navigate = useNavigate();
    const studentInfo = students.find(student => student.id === Number(id));

    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div className="w-9/10 max-w-80 mx-auto flex flex-col gap-2 bg-white border border-black/15 shadow-2xl">
                <figure className="w-full h-40">
                    <img 
                        src={studentInfo.image} 
                        alt={studentInfo.course} 
                        className="w-full h-full object-cover"
                    />
                </figure>

                <article className="flex flex-col gap-3.5 px-4 pb-8">
                    <h2 className="font-bold text-sm">{studentInfo.course}</h2>

                    <div className="flex justify-between">
                        <span className="bg-yellow-200 py-0.5 px-2 rounded-3xl text-xs">
                            {studentInfo.level}
                        </span>

                        <span className="bg-blue-200 py-0.5 px-2 rounded-3xl text-xs">
                            {studentInfo.email}
                        </span>
                    </div>

                    <p className="italics text-xs">
                        {studentInfo.bio}
                    </p>

                    <button 
                        onClick={() => navigate(-1)}
                        className="bg-blue-600 text-white py-2 px-8 cursor-pointer"
                    >
                        Go back
                    </button>
                </article>
            </div>
        </div>
    )
}

export default ViewStudentDetails;

/* 
    id: 1,
    name: "David Johnson",
    age: 22,
    course: "Frontend Development",
    level: "Beginner",
    email: "david@example.com",
    image: "https://placehold.co/400x300?text=David+Johnson",
    bio: "David is passionate about web development and enjoys building interactive websites."
*/