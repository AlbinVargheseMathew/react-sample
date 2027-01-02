function Sidebar(){
    return(
        <aside className=" m-4 border-2 border-purple-700 grid w-fit p-2 gap-5 ">
            <a href="#" className="hover:border-b border-indigo-500"> Dashboard </a>
            <a href="#" className="hover:border-b border-indigo-500">My Profile</a>
            <a href="#" className="hover:border-b border-indigo-500">My Courses</a>
            <a href="#" className="hover:border-b border-indigo-500">Assignments</a>
            <a href="#" className="hover:border-b border-indigo-500">Settings</a>
        </aside>
    )
}

export default Sidebar