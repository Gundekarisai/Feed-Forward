import {useState} from "react"
import axios from "axios"

import {
MapContainer,
TileLayer,
Marker,
useMapEvents
}
from "react-leaflet"

import "leaflet/dist/leaflet.css"

function DonateFood(){

const [foodName,setFoodName]=useState("")
const [quantity,setQuantity]=useState("")
const [description,setDescription]=useState("")
const [expiryDate,setExpiryDate]=useState("")
const [phone,setPhone]=useState("")
const [image,setImage]=useState(null)

const [latitude,setLatitude]=useState("")
const [longitude,setLongitude]=useState("")



function MapEvents(){

useMapEvents({

click(e){

setLatitude(e.latlng.lat)
setLongitude(e.latlng.lng)

alert(

"Location Selected\n"+
"Latitude:"+e.latlng.lat+
"\nLongitude:"+e.latlng.lng

)

}

})

return null

}



const handleDonate=async()=>{

if(!latitude){

alert("Please select location on map")
return

}

try{

const formData=new FormData()

formData.append("user_id",1)

formData.append("food_name",foodName)
formData.append("quantity",quantity)
formData.append("description",description)
formData.append("expiry_date",expiryDate)
formData.append("phone",phone)

formData.append("latitude",latitude)
formData.append("longitude",longitude)

if(image){

formData.append("image",image)

}

await axios.post(

"http://localhost:5000/donation/add",

formData,

{
headers:{

"Content-Type":"multipart/form-data"

}
}

)

alert("Donation Added Successfully")

}
catch(error){

console.log(error)

alert("Error adding donation")

}

}



return(

<div

style={{

display:"flex",
justifyContent:"center",
alignItems:"center",
minHeight:"100vh",

backgroundImage:
"url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c')",

backgroundSize:"cover",
backgroundPosition:"center"

}}

>

<div

style={{

width:"700px",
padding:"30px",

borderRadius:"30px",

background:"rgba(0,0,0,0.55)",

backdropFilter:"blur(20px)"

}}

>

<h1

style={{

color:"white",
fontSize:"55px"

}}

>

Donate Food

</h1>



<input

placeholder="Food Name"

value={foodName}

onChange={(e)=>setFoodName(e.target.value)}

style={{

width:"90%",
padding:"12px",
margin:"10px"

}}
/>


<input

placeholder="Quantity"

value={quantity}

onChange={(e)=>setQuantity(e.target.value)}

style={{

width:"90%",
padding:"12px",
margin:"10px"

}}
/>


<textarea

placeholder="Description"

value={description}

onChange={(e)=>setDescription(e.target.value)}

style={{

width:"90%",
padding:"12px",
margin:"10px"

}}
/>


<input

type="datetime-local"

value={expiryDate}

onChange={(e)=>setExpiryDate(e.target.value)}

style={{

width:"90%",
padding:"12px",
margin:"10px"

}}
/>



<input

placeholder="Phone Number"

value={phone}

onChange={(e)=>setPhone(e.target.value)}

style={{

width:"90%",
padding:"12px",
margin:"10px"

}}
/>



<input

type="file"

onChange={(e)=>setImage(e.target.files[0])}

style={{

margin:"20px",
color:"white"

}}
/>


<h3 style={{color:"white"}}>

Select Donation Location

</h3>


<MapContainer

center={[17.9689,79.5941]}
zoom={10}

style={{

height:"300px",
width:"100%",
marginTop:"20px"

}}

>

<TileLayer

url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

/>

<MapEvents/>

{latitude && (

<Marker

position={[latitude,longitude]}

/>

)}

</MapContainer>


<br/>

<button

onClick={handleDonate}

style={{

padding:"15px",
width:"180px",

fontSize:"22px",
borderRadius:"15px",

cursor:"pointer"

}}

>

Donate

</button>

</div>

</div>

)

}

export default DonateFood