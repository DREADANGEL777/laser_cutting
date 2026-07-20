import "./Footer.css";

import {useLang} from "../../i18n/useLang";


export default function Footer(){


const {t}=useLang();


return(

<footer className="footer">


<div className="footer-container">


<div>


<h3 className="footer-logo">

POLYFORGE

</h3>


<p>

{t.footer.description}

</p>


</div>



<div>


<h4>
Навігація
</h4>


<a href="#services">
Послуги
</a>


<a href="#gallery">
Роботи
</a>


<a href="#contact">
Контакти
</a>


</div>



<div>


<h4>
Контакти
</h4>


<p>
📞 +380 XX XXX XX XX
</p>


<p>
✉ email@gmail.com
</p>


</div>


</div>



<div className="copyright">

© 2026 POLYFORGE. {t.footer.rights}

</div>



</footer>

)

}