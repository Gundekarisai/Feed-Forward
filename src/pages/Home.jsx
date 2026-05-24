import {Link} from "react-router-dom"

function Home(){

return(

<div
style={{
height:"100vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",

backgroundImage:
"url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c')",

backgroundSize:"cover"
}}
>

<h1
style={{
fontSize:"80px",
color:"white"
}}
>

FeedForward

</h1>

<h2
style={{
color:"white"
}}
>

Share food, reduce waste

</h2>

<div
style={{
display:"flex",
gap:"30px"
}}
>

<Link to="/donor">

<button
style={{
padding:"18px 40px",
fontSize:"20px",
borderRadius:"50px",
cursor:"pointer"
}}
>

Share Food

</button>

</Link>

<Link to="/recipient">

<button
style={{
padding:"18px 40px",
fontSize:"20px",
borderRadius:"50px",
cursor:"pointer"
}}
>

Save Food

</button>

</Link>

</div>

</div>

)

}

export default Home