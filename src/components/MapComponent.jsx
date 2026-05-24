import { useEffect, useState } from "react";
import axios from "axios";

import {
MapContainer,
TileLayer,
Marker,
Popup
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
iconRetinaUrl:
"https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",

iconUrl:
"https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",

shadowUrl:
"https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png"
});

function MapComponent(){

const [foods,setFoods]=useState([]);
const [selectedFood,setSelectedFood]=useState(null);

const [name,setName]=useState("");
const [phone,setPhone]=useState("");
const [members,setMembers]=useState("");
const [message,setMessage]=useState("");

useEffect(()=>{

fetchFoods();

},[]);


const fetchFoods=async()=>{

try{

const response=await axios.get(
"http://localhost:5000/donation/all"
);

setFoods(response.data);

}
catch(error){

console.log(error);

}

};


const handleBook=(food)=>{

setSelectedFood(food);

};


const submitBooking=async()=>{

try{

await axios.post(
"http://localhost:5000/booking/book",
{
receiver_id:1,
donation_id:selectedFood.id,
name,
phone,
members,
message
}
);

alert("Booked Successfully");

setSelectedFood(null);

setName("");
setPhone("");
setMembers("");
setMessage("");

await fetchFoods();

}
catch(error){

console.log(error);

alert("Booking failed");

}

};


return(

<div
style={{
display:"flex",
gap:"20px"
}}
>

<div
style={{
width:"70%"
}}
>

<MapContainer
center={[17.3850,78.4867]}
zoom={7}
style={{
height:"600px"
}}
>

<TileLayer
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

{
foods.map((food)=>(

<Marker
key={food.id}
position={[
food.latitude,
food.longitude
]}
>

<Popup>

<div
style={{
width:"250px",
textAlign:"center"
}}
>

{
food.image_url && (

<img
src={`http://localhost:5000${food.image_url}`}
alt="food"
style={{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"10px"
}}
/>

)
}

<h2>{food.food_name}</h2>

<p>{food.description}</p>

<p>
<b>Quantity:</b>
{food.quantity}
</p>

<p>
<b>Phone:</b>
{food.phone}
</p>

<button
onClick={()=>handleBook(food)}
>
Book Food
</button>

</div>

</Popup>

</Marker>

))
}

</MapContainer>

</div>

{
selectedFood && (

<div
style={{
width:"30%",
padding:"20px",
background:"#111",
borderRadius:"10px"
}}
>

<h2>Booking Form</h2>

<input
placeholder="Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
placeholder="Phone"
value={phone}
onChange={(e)=>setPhone(e.target.value)}
/>

<br/><br/>

<input
placeholder="Members count"
value={members}
onChange={(e)=>setMembers(e.target.value)}
/>

<br/><br/>

<textarea
placeholder="Message"
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<br/><br/>

<button onClick={submitBooking}>
Submit Booking
</button>

</div>

)
}

</div>

);

}

export default MapComponent;