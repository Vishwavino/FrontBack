import { useState } from "react"

function Booking(){

const [name,setName] = useState("")
const [trainer,setTrainer] = useState("")
const [date,setDate] = useState("")
const [time,setTime] = useState("")

const submitBooking = async () => {

const data = {
name,
trainer,
date,
time
}

await fetch("http://127.0.0.1:5000/booking",{

method:"POST",

headers:{
"Content-Type":"application/json"

},

body:JSON.stringify(data)

})

alert("Booking Confirmed 💪")

}

return(

<div className="booking">

<h2>Book Trainer Session</h2>

<input
type="text"
placeholder="Your Name"
onChange={(e)=>setName(e.target.value)}
/>

<select onChange={(e)=>setTrainer(e.target.value)}>

<option>Select Trainer</option>
<option>Arun</option>
<option>Rahul</option>
<option>Vikram</option>

</select>

<input
type="date"
onChange={(e)=>setDate(e.target.value)}
/>

<input
type="time"
onChange={(e)=>setTime(e.target.value)}
/>

<button onClick={submitBooking}>
Book Session
</button>

</div>

)

}

export default Booking