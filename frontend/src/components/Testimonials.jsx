import { useState, useEffect } from "react"

function Testimonials(){

const [reviews,setReviews] = useState([])

useEffect(()=>{

fetch("http://127.0.0.1:5000/reviews")
.then(res=>res.json())
.then(data=>setReviews(data))

},[])

return(

<section className="testimonials">

<h2>Customer Reviews</h2>

{reviews.map((r,index)=>(

<div key={index} className="testimonial-card">

<h3>{r.name}</h3>
<p>{r.text}</p>

</div>

))}

</section>

)

}

export default Testimonials