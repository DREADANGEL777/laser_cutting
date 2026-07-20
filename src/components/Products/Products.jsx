import "./Products.css";

import {motion} from "framer-motion";

import {useLang} from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";


const icons=[
"🏠",
"📦",
"🪑",
"🧩",
"🎁",
"⚙️"
];


export default function Products(){


const {t}=useLang();


return(

<section className="products">


<Container>


<Badge>
{t.products.badge}
</Badge>


<h2 className="section-title">
{t.products.title}
</h2>


<p className="section-subtitle">
{t.products.description}
</p>



<div className="products-grid">


{t.products.items.map((item,index)=>(


<motion.article

className="product-card"

key={item.title}

whileHover={{
y:-10
}}

initial={{
opacity:0,
y:40
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.5,
delay:index*0.08
}}

>


<div className="product-icon">

{icons[index]}

</div>


<h3>
{item.title}
</h3>


<p>
{item.text}
</p>


<span>
→
</span>


</motion.article>


))}


</div>


</Container>


</section>


)

}