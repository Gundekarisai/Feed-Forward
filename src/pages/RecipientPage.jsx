import MapComponent from "../components/MapComponent"

function RecipientPage(){

const foodImages=[

"https://images.unsplash.com/photo-1504674900247-0877df9cc836",
"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
"https://images.unsplash.com/photo-1512621776951-a57141f2eefd"

]

return(

<div
style={{
background:"#0b0f1f",
minHeight:"100vh",
padding:"20px",
color:"white"
}}
>

<h1
style={{
textAlign:"center",
fontSize:"60px"
}}
>

Save Food

</h1>

<MapComponent/>

<br/><br/>

<h2
style={{
textAlign:"center"
}}
>

Available Food Categories

</h2>

<div
style={{

display:"flex",
justifyContent:"center",
gap:"30px",
flexWrap:"wrap"

}}
>

{

foodImages.map((img,index)=>(

<div

key={index}

style={{

width:"300px",
background:"#111",
padding:"15px",
borderRadius:"20px"

}}

>

<img

src={img}

alt="food"

style={{

width:"100%",
height:"200px",
objectFit:"cover",
borderRadius:"15px"

}}

/>

<h3>

Food Donation

</h3>

<p>

Fresh food shared by donors

</p>

</div>

))

}

</div>

</div>

)

}

export default RecipientPage