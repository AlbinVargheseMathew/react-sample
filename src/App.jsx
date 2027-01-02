import CourseCard from "./components/CourseCard"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import ProfileCard from "./components/ProfileCard"
import Sidebar from "./components/Sidebar"

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>

            <h2 className="m-4 text-2xl font-bold">Welcome back, AVM!</h2>

            <div className="flex">
                <Sidebar/>
                <ProfileCard/>
            </div>

            <div className="grid grid-cols-5">
                <CourseCard coursename="Python Full Stack Development" instructor="Aleena Miss" duration="2 hrs" description="Welcome to PY" color="bg-yellow-100"/>
                <CourseCard coursename="React Development" instructor="Aleena Miss" duration="2 hrs" description="Welcome to React" color="bg-sky-100"/>
                <CourseCard coursename="Database Management" instructor="Aleena Miss" duration="2 hrs" description="Welcome to DBMS" color="bg-green-100"/>
                <CourseCard coursename="AIPD" instructor="Aleena Miss" duration="2 hrs" description="Welcome to AIPD" color="bg-pink-100"/>
                <CourseCard coursename="AIFD" instructor="Aleena Miss" duration="2 hrs" description="Welcome to AIFD" color="bg-purple-100"/>
            </div>

            <Footer/>
        </div>
    )
}

export default App