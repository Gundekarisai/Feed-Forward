import {Routes,Route} from "react-router-dom"

import Home from "./pages/Home"
import DonorPage from "./pages/DonorPage"
import RecipientPage from "./pages/RecipientPage"

function App(){

return(

<Routes>

<Route
path="/"
element={<Home/>}
/>

<Route
path="/donor"
element={<DonorPage/>}
/>

<Route
path="/recipient"
element={<RecipientPage/>}
/>

</Routes>

)

}

export default App