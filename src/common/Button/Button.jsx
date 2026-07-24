import "./Button.css";


export default function Button({
// eslint-disable-next-line react/prop-types
children,
// eslint-disable-next-line react/prop-types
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