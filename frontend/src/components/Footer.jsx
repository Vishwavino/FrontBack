function Footer(){

const openMap = () =>{

window.open(
"https://maps.app.goo.gl/TrghMnnaDueqz7Ab7?g_st=aw",
"_blank"
)

}

return(

<footer className="footer">

<h3>🏋 Flex Culture </h3>

<p>Best Fitness Center For Strength & Health</p>

<button onClick={openMap}>
📍 View Our Gym Location
</button>

<p className="copy">
© 2026 Flex Culture | All Rights Reserved
</p>

</footer>

)

}

export default Footer