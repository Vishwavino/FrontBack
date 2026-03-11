import {useState} from "react"

function BMI(){

const [weight,setWeight]=useState("")
const [height,setHeight]=useState("")
const [result,setResult]=useState("")

const calculate=()=>{

const bmi=weight/(height*height)

setResult(bmi.toFixed(2))

}

return(

<div className="bmi">

<h2>BMI Calculator</h2>

<input placeholder="Weight" onChange={(e)=>setWeight(e.target.value)}/>
<input placeholder="Height" onChange={(e)=>setHeight(e.target.value)}/>

<button onClick={calculate}>Calculate</button>

<h3>{result}</h3>

</div>

)

}

export default BMI