function Whatsapp(){

const openWhatsapp = () => {

window.open(
"https://wa.me/919342228635",
"_blank"
)

}

return(

<div className="whatsapp-btn" onClick={openWhatsapp}>

💬

</div>

)

}

export default Whatsapp