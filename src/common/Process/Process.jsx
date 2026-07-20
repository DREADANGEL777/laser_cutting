import "./Process.css";

import {motion} from "framer-motion";

import {useLang} from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";


export default function Process(){


const {t}=useLang();



return(

<section className="process">


<Container>


<Badge>
{t.process.badge}
</Badge>


<h2 className="section-title">
{t.process.title}
</h2>


<p className="section-subtitle">
{t.process.description}
</p>



<div className="process-line">



{t.process.steps.map((step,index)=>(


<motion.div

className="process-step"

key={step.number}

initial={{
opacity:0,
x:index%2===0?-50:50
}}

whileInView={{
opacity:1,
x:0
}}

viewport={{
once:true
}}

transition={{
duration:.6
}}

>



<div className="process-number">

{step.number}

</div>



<div className="process-content">


<h3>
{step.title}
</h3>


<p>
{step.text}
</p>


</div>



</motion.div>


))}


</div>


</Container>


</section>

)

}