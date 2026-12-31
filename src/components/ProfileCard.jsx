function ProfileCard(props) {

    return (
        <div class="ml-135 mt-35 border border-2 border-bold rounded-lg w-[350px] h-[400px] shadow-xl shadow-blue-500/50">
            <div class="border rounded-lg w-[346px] h-[200px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 ">

            </div>
            <div class="text-center p-10">
                <h2 class="font-bold text-xl text-purple-500">{props.name}</h2>
                <p>{props.text}</p>
            </div>
            
        </div>
    )
  
}
export default ProfileCard;