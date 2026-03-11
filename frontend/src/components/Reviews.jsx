function Reviews(){

const reviews = [

{
name:"Arun",
text:"Best gym in the city. Trainers are very supportive and professional."
},

{
name:"Rahul",
text:"Excellent equipment and clean environment. Highly recommended!"
},

{
name:"Vishwa",
text:"Great place to transform your body. Friendly trainers and good vibe."
}

]

return(

<section id="reviews" className="reviews">

<h2>⭐ Customer Reviews</h2>

<div className="review-grid">

{reviews.map((r,index)=>(

<div className="review-card" key={index}>

<h3>{r.name}</h3>

<p>{r.text}</p>

<div className="stars">⭐⭐⭐⭐⭐</div>

</div>

))}

</div>

</section>

)

}

export default Reviews