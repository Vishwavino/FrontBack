function Location(){

const openMap = () => {

window.open(
"https://maps.app.goo.gl/TrghMnnaDueqz7Ab7?g_st=aw",
"_blank"
)

}

return(

<section id="location" className="location">

<h2>📍 Our Gym Location</h2>

<p>Visit our gym and start your fitness journey today.</p>

<div className="map-container">

<iframe
src="https://maps.google.com/maps?q=gym&t=&z=13&ie=UTF8&iwloc=&output=embed"
width="100%"
height="400"
style={{border:0}}
loading="lazy"
></iframe>

</div>

<button onClick={openMap}>
Open in Google Maps
</button>

</section>

)

}

export default Location