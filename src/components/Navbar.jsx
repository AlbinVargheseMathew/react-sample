function Navbar(){
    return (
        <header className="m-4 p-2 border-2 border-amber-600 flex justify-between bg-gradient-to-r from-amber-50 via-purple-50 to-sky-50">
            
            <h1 className="font-serif text-xl"> StudentHub </h1>

            <div className="flex gap-15">
                <a href="#" className="border rounded-full p-1 px-2 hover:bg-sky-400 hover:text-white">Home</a>
                <a href="#" className="border rounded-full p-1 px-2 hover:bg-sky-400 hover:text-white">Dashboard</a>
                <a href="#" className="border rounded-full p-1 px-2 hover:bg-sky-400 hover:text-white">Profile</a>
            </div>

            <span className="font-mono font-bold text-xl">AVM</span>
            
        </header>
    )
}
export default Navbar;