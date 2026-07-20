import "./Gallery.css";

import {useState} from "react";

import {motion} from "framer-motion";

import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";


import {useLang} from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";



const images=[

"/gallery/work1.jpg",
"/gallery/work2.jpg",
"/gallery/work3.jpg",
"/gallery/work4.jpg",
"/gallery/work5.jpg",
"/gallery/work6.jpg"

];



export default function Gallery(){


const {t}=useLang();


const [open,setOpen]=useState(false);

const [index,setIndex]=useState(0);



return(

<section className="gallery" id="gallery">


<Container>


<Badge>
{t.gallery.badge}
</Badge>


<h2 className="section-title">
{t.gallery.title}
</h2>


<p className="section-subtitle">
{t.gallery.description}
</p>



<div className="gallery-grid">


{t.gallery.items.map((item,i)=>(


<motion.article

className={`gallery-item item-${i}`}

key={item.title}

initial={{
opacity:0,
scale:.9
}}

whileInView={{
opacity:1,
scale:1
}}

viewport={{
once:true
}}

transition={{
delay:i*.08
}}

onClick={()=>{

setIndex(i);

setOpen(true);

}}

>


<img

src={images[i]}

alt={item.title}

/>



<div className="gallery-overlay">


<h3>
{item.title}
</h3>


<span>
{item.category}
</span>


</div>



</motion.article>


))}


</div>



</Container>



<Lightbox

open={open}

close={()=>setOpen(false)}

index={index}

slides={
images.map(src=>({
src
}))
}

/>


</section>

)

}