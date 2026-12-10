import Header from "../components/Header";
import StudentList from "../components/StudentList";

function StudentsPage() {
    return (
        <div className="">
            <Header />
            <main className="flex flex-col gap-4 px-12">
                <h2 className="font-bold mt-10">All Students</h2>
                <StudentList />
            </main>
        </div>
    )
}

export default StudentsPage;