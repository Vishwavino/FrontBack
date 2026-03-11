import React from "react"

function Membership(){

const joinMembership = async (plan) => {

await fetch("http://127.0.0.1:5000/membership",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
plan:plan
})

})

alert(plan + " Membership Activated 💪")

}

return(

<section className="membership">

<h2>Gym Membership Plans</h2>

<div className="plans">

<div className="plan">

<h3>Basic</h3>
<p>₹999 / month</p>

<button onClick={()=>joinMembership("Basic")}>
Join Now
</button>

</div>

<div className="plan">

<h3>Standard</h3>
<p>₹1499 / month</p>

<button onClick={()=>joinMembership("Standard")}>
Join Now
</button>

</div>

<div className="plan">

<h3>Premium</h3>
<p>₹1999 / month</p>

<button onClick={()=>joinMembership("Premium")}>
Join Now
</button>

</div>

</div>

</section>

)

}

export default Membership