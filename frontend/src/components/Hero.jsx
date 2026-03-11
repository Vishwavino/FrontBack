import video from "../assets/gymvideo.mp4"

function Hero(){

return(

<section className="hero">

<video autoPlay loop muted className="video-bg">
<source src={video} type="video/mp4"/>
</video>

<div className="hero-content">

<h1 data-aos="fade-up">Transform Your Body</h1>
<p data-aos="fade-up">Join the best gym in the city</p>

<button data-aos="zoom-in">Join Now</button>

</div>

</section>

)

}

export default Hero