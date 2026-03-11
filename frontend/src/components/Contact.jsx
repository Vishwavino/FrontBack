import { useState } from "react"

function Contact(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [message,setMessage] = useState("")

const sendMessage = async () => {

await fetch("http://127.0.0.1:5000/contact",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
message
})

})

alert("Message Sent Successfully 💪")

}

return(

<section className="contact">

<h2>Contact Our Gym</h2>

<div className="contact-container">

<div className="contact-info">

<h3>🏋 Our Gym</h3>

<p>Flex Culture Lifestyle Fitness Studio</p>
<p>📍 Coimbature, Tamil Nadu</p>
<p>📞 +91 9342228635</p>
<p>✉ Flexculturegym@gmail.com</p>

<button onClick={()=>window.open("https://maps.app.goo.gl/TrghMnnaDueqz7Ab7?g_st=aw")}>
View Location
</button>

</div>


<div className="contact-form">

<input
type="text"
placeholder="Your Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
type="email"
placeholder="Your Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<textarea
placeholder="Your Message"
onChange={(e)=>setMessage(e.target.value)}
></textarea>

<button onClick={sendMessage}>
Send Message
</button>

</div>

</div>

</section>

)

}

export default Contact