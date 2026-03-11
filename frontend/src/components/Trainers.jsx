import trainer1 from "../assets/trainer1.jpg"
import trainer2 from "../assets/trainer2.jpg"
import trainer3 from "../assets/trainer3.jpg"

function Trainers(){

return(

<section className="trainers">

<h2>Our Trainers</h2>

<div className="trainer-grid">

<div className="card">

<img src={trainer1}/>
<h3>Arun</h3>
<p>Strength Coach</p>

</div>

<div className="card">

<img src={trainer2}/>
<h3>Rahul</h3>
<p>Cardio Trainer</p>

</div>

<div className="card">

<img src={trainer3}/>
<h3>Vikram</h3>
<p>Crossfit Coach</p>

</div>

</div>

</section>

)

}

export default Trainers