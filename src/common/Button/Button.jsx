import "./Button.css";


export default function Button({
children,
outline=false
}) {

return (

<a
className={
outline 
? "button button-outline"
: "button"
}
>

{children}

</a>

);

}