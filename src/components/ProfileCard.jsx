function ProfileCard() {

   return(
    <div className="m-4 flex-1 flex justify-between leading-8 border p-2">
        <div>
            <h2>AVM</h2>
            <p>Email: avm@gmail.com</p>
            <p>Phone: 1234567890</p>
            <p>Department: AIPD</p>
            <p>Year: Final year</p>
        </div>
        <img src="/cat.jpg" alt="Student" className="h-[80px] w-[80px] rounded-full object-cover"></img>
    </div>
   )
}
export default ProfileCard;


 // return (
    //     <div class="ml-135 mt-35 border border-2 border-bold rounded-lg w-[350px] h-[400px] shadow-xl shadow-blue-500/50">
    //         <div class="border rounded-lg w-[346px] h-[200px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 ">

    //         </div>
    //         <div class="text-center p-10">
    //             <h2 class="font-bold text-xl text-purple-500">{props.name}</h2>
    //             <p>{props.text}</p>
    //         </div>
            
    //     </div>
    // )