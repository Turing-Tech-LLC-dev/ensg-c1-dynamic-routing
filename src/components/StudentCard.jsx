import { Link } from "react-router";

function StudentCard({id, name, course}) {
    return (
        <article className="flex flex-col gap-4 border border-black/30 shadow-2xl rounded-3xl py-10 px-8">
            <h2 className="font-bold text-lg">{name}</h2>
            <p className="text-sm">{course}</p>
            <Link 
                to={`/students/${id}`}
                className="bg-blue-500 text-white py-2 px-8 self-start rounded-3xl text-sm"
            >
                Read More
            </Link>
        </article>
    )
}

export default StudentCard;