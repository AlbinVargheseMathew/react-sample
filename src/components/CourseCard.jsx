function CourseCard(props){

    return(
        <div className={`m-4 p-2 leading-8 border border-pink-600 rounded-lg shadow-amber-400 hover:shadow-lg ${props.color}`}>
            <h2>Course: {props.coursename}</h2>
            <p>Instructor: {props.instructor}</p>
            <p>Duration: {props.duration}</p>
            <p>{props.description}</p>
        </div>

    )


}

export default CourseCard