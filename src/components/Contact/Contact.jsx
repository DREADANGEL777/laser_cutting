import "./Contact.css";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";


export default function Contact(){


return(

<section className="contact" id="contact">


<Container>


<Badge>
Замовлення
</Badge>


<h2 className="section-title">

Обговоримо ваш проєкт

</h2>


<div className="contact-grid">



<form className="contact-form">


<input 
placeholder="Ваше ім'я"
/>


<input 
placeholder="Телефон або Email"
/>


<textarea

placeholder="Опишіть ваше замовлення"

rows="5"

/>


<div className="upload-box">

📎

Перетягніть файл сюди
або натисніть для вибору


</div>



<button>

Надіслати заявку

</button>


</form>




<div className="contact-info">


<h3>
Контакти
</h3>


<p>
📞 +380 XX XXX XX XX
</p>


<p>
✉ example@gmail.com
</p>


<p>
Telegram / Viber
</p>


</div>



</div>



</Container>


</section>

)

}