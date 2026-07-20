import "./Header.css";

import {useState} from "react";

import {useLang} from "../../i18n/useLang";

import Button from "../../common/Button/Button";


export default function Header(){


const {t,lang,setLang}=useLang();

const [open,setOpen]=useState(false);



return(

<header className="header">


<div className="header-container">


<a className="logo">
POLY<span>FORGE</span>
</a>



<nav className={open?"active":""}>


{t.header.menu.map(item=>(

<a

href={item.link}

key={item.link}

onClick={()=>setOpen(false)}

>

{item.title}

</a>

))}


</nav>



<div className="header-actions">


<div className="lang-switch">


<button
className={lang==="ua"?"active":""}
onClick={()=>setLang("ua")}
>
UA
</button>


<button
className={lang==="en"?"active":""}
onClick={()=>setLang("en")}
>
EN
</button>


</div>



<Button>

{t.header.button}

</Button>



<div

className="burger"

onClick={()=>setOpen(!open)}

>

☰

</div>


</div>



</div>


</header>

)

}