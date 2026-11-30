document.addEventListener("DOMContentLoaded", function () {
    var loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var registration = document.getElementById("registration").value.trim();
            var password = document.getElementById("password").value;
            if (registration === "" || password === "") {
                alert("Please fill in all fields.");
                return;
            }
            if (!/^[A-Za-z]{5}[0-9]{2}$/.test(password)) {
                alert("Enter 5 letters followed by 2 numbers.");
                return;
            }
            sessionStorage.setItem("campusRideReg", registration);
            window.location.assign("./dashboard.html");
        });
    }
});
var routes = [
{id:1,category:"Amritsar",routeName:"Amritsar Corridor",origin:"Amritsar",destination:"LPU Campus",pickupPoints:"Kot Khalsa GNDU, Railway Station, Amritsar Bus Stand, Dental College, Golden Gate, Jandiyala, Tangra, Khalchiyan, Raiya, Beas, Dhilwan, Subanpur, Dayalpur, Kartarpur, Bidhipur Phatak, Toor Enclave, Verka Milk Point, Maqsudan Bypass"},
{id:2,category:"Ludhiana",routeName:"Ludhiana - Agar Nagar",origin:"Agar Nagar, Ludhiana",destination:"LPU Campus",pickupPoints:"Agar Nagar Chowk, Milk Point, University (PAU), Aarti Chowk, Bhai Wala Chowk, Bharat Nagar, Jagraon Pul, Jalandhar Bypass"},
{id:3,category:"Ludhiana",routeName:"Ludhiana - Bus Stand",origin:"Ludhiana Bus Stand",destination:"LPU Campus",pickupPoints:"Ludhiana Bus Stand, Preet Palace, Gill Chowk, Partap Chowk, Samrala Chowk, Basti Chowk, Shiv Puri Chowk, Ladowal, Phillaur Bus Stand, Khaira, Goraya Bus Stand, Chachri Village, Phagwara Bus Stand"},
{id:4,category:"Hoshiarpur",routeName:"Hoshiarpur Corridor",origin:"Hoshiarpur",destination:"LPU Campus",pickupPoints:"Malpur Adda, Session Chowk, Govt College, Hoshiarpur Bus Stand, Prabhat Chowk, I.T.I College, Piplan Walan, Hoshiarpur Bypass, Mundiyalan, Kathar"},
{id:5,category:"Hoshiarpur",routeName:"Adampur Corridor",origin:"Adampur",destination:"LPU Campus",pickupPoints:"Adampur, Madhyana, Chuhar Wali, Jandu Singha, Nagal Shama, Johal Hospital, Singh Sabha Gurdwara (Kaki Pind)"},
{id:6,category:"Mukerian",routeName:"Mukerian Corridor",origin:"Mukerian",destination:"LPU Campus",pickupPoints:"Mukerian Bus Stand, Dasuya, Khuda, Tanda, Raipur, Chalang, Bhogpur, Kala Bakra, Beas Pind, Nurpur"},
{id:7,category:"Kapurthala",routeName:"Kapurthala Corridor",origin:"Kapurthala",destination:"LPU Campus",pickupPoints:"RCF Kapurthala, Kapurthala Bus Stand, Kapurthala By Pass, Urban Estate, Khera Maza, Mand, Sangal Soal, Bawa Khel Jalandhar, 120 Fotti Road"},
{id:8,category:"Jalandhar",routeName:"Jalandhar - Wadala Chowk",origin:"Wadala Chowk, Jalandhar",destination:"LPU Campus",pickupPoints:"Wadala Chowk, Buttamandi Chowk, Ravidas Chowk, Manbro, Model Town Gurdwara, Milkbar Chowk, Guru Nanak Mission Chowk, Apeejay School, B.M.C Chowk, B.S.F Chowk, PAP Chowk"},
{id:9,category:"Jalandhar",routeName:"Jalandhar - Milap Chowk",origin:"Milap Chowk, Jalandhar",destination:"LPU Campus",pickupPoints:"Shashtri Market, Milap Chowk, Bhagat Singh Chowk, Railway Station, Madan Flour Mill Chowk, Alaska Chowk, Ladowali Road, Thimmaiya Park, Dusshera Ground, Deep Nagar, Defence Colony, Ram Bagh"},
{id:10,category:"Jalandhar",routeName:"Jalandhar - Urban Estate",origin:"Urban Estate, Jalandhar",destination:"LPU Campus",pickupPoints:"Jalandhar Heights 2, Jalandhar Heights 1, Curo Mall, Dhulhan Palace, Power Station, Railway Crossing, Cambridge School, PIMS Hospital, Mota Singh Nagar, Jalandhar Bus Stand"},
{id:11,category:"Jalandhar",routeName:"Jalandhar - Maqsudan",origin:"Maqsudan, Jalandhar",destination:"LPU Campus",pickupPoints:"Maqsudan Chowk, Pathankot Bypass, Lamba Pind, Guru Gobind Singh Avenue, Chugiti By Pass, D A V College, Patel Chowk, Workshop Chowk, Kapurthala Chowk, Chik Chik House, Football Chowk, Nakodar Chowk"},
{id:12,category:"Nawanshahr",routeName:"Nawanshahr Corridor",origin:"Nawanshahr",destination:"LPU Campus",pickupPoints:"Nawanshahr, Garhshankar, Banga, Behram, Phagwara By Pass (Mehli Pind)"}
];
var savedRoutes = localStorage.getItem("campusRideRoutes");
if(savedRoutes){try{routes=JSON.parse(savedRoutes)}catch(e){}}
function saveRoutes(){localStorage.setItem("campusRideRoutes",JSON.stringify(routes));}
function displayRoutes(list=routes){
var box=document.getElementById("routeList");
if(!box)return;
box.innerHTML="";
list.forEach(function(r){box.innerHTML+=`<div class="route-card"><h3>${r.routeName}</h3><p><b>Category:</b> ${r.category}</p><p><b>Origin:</b> ${r.origin}</p><p><b>Destination:</b> ${r.destination}</p><p><b>Pickup Points:</b> ${r.pickupPoints}</p></div>`;});
var total=document.getElementById("totalRoutes");
if(total)total.textContent=routes.length;
}
var form=document.getElementById("routeForm");
if(form)form.addEventListener("submit",function(e){
e.preventDefault();
var id=document.getElementById("editRouteId").value;
var data={id:id?Number(id):Date.now(),category:document.getElementById("routeCategoryInput").value.trim(),routeName:document.getElementById("routeName").value.trim(),origin:document.getElementById("routeOrigin").value.trim(),destination:document.getElementById("routeDestination").value.trim(),pickupPoints:document.getElementById("routePickup").value.trim()};
if(id){var index=routes.findIndex(r=>Number(r.id)===Number(id));if(index!==-1)routes[index]=data;}else{routes.push(data);}
saveRoutes();displayRoutes();form.reset();
document.getElementById("editRouteId").value="";
document.getElementById("formHeading").textContent="Add New Route";
document.getElementById("saveRouteBtn").textContent="Add Route";
alert(id?"Route updated successfully!":"Route added successfully!");
});
function updateRoute(id){
var r=routes.find(route=>Number(route.id)===Number(id));
if(!r)return;
document.getElementById("editRouteId").value=r.id;
document.getElementById("routeName").value=r.routeName;
document.getElementById("routeOrigin").value=r.origin;
document.getElementById("routeDestination").value=r.destination;
document.getElementById("routeCategoryInput").value=r.category;
document.getElementById("routePickup").value=r.pickupPoints;
document.getElementById("formHeading").textContent="Update Route";
document.getElementById("saveRouteBtn").textContent="Update Route";
form.scrollIntoView({behavior:"smooth"});
}
var cancel=document.getElementById("cancelEditBtn");
if(cancel)cancel.addEventListener("click",function(){
form.reset();document.getElementById("editRouteId").value="";
document.getElementById("formHeading").textContent="Add New Route";
document.getElementById("saveRouteBtn").textContent="Add Route";
});
var search=document.getElementById("routeSearch");
if(search)search.addEventListener("input",function(){
var value=search.value.toLowerCase();
displayRoutes(routes.filter(r=>(r.routeName+r.category+r.origin+r.pickupPoints).toLowerCase().includes(value)));
});
document.addEventListener("DOMContentLoaded",function(){
var reg=sessionStorage.getItem("campusRideReg");
var top=document.getElementById("topReg");
var profile=document.getElementById("profileReg");
if(top)top.textContent=reg||"";
if(profile)profile.textContent=reg||"";
var logout=document.getElementById("logoutBtn");
if(logout)logout.addEventListener("click",function(){
sessionStorage.removeItem("campusRideReg");
window.location.href="index.html";
});
displayRoutes();
});
var searchButton=document.getElementById("searchButton");
var searchInput=document.getElementById("routeSearch");
var searchResults=document.getElementById("searchResults");
function searchShuttle(){
if(!searchInput||!searchResults)return;
var query=searchInput.value.trim().toLowerCase();
if(query===""){searchResults.innerHTML="<p>Please enter a city, route or pickup point.</p>";return;}
var matches=routes.filter(function(route){
return route.routeName.toLowerCase().includes(query)||route.category.toLowerCase().includes(query)||route.origin.toLowerCase().includes(query)||route.destination.toLowerCase().includes(query)||route.pickupPoints.toLowerCase().includes(query);
});
if(matches.length===0){searchResults.innerHTML="<p>No matching shuttle routes found.</p>";return;}
searchResults.innerHTML=matches.map(function(route){
return `<div class="route-card"><h3>${route.routeName}</h3><p><strong>Category:</strong> ${route.category}</p><p><strong>Origin:</strong> ${route.origin}</p><p><strong>Destination:</strong> ${route.destination}</p><p><strong>Pickup Points:</strong> ${route.pickupPoints}</p></div>`;
}).join("");
}
if(searchButton)searchButton.addEventListener("click",searchShuttle);
if(searchInput)searchInput.addEventListener("keydown",function(event){
if(event.key==="Enter"){event.preventDefault();searchShuttle();}
});
document.addEventListener("DOMContentLoaded",function(){
var mapElement=document.getElementById("map");
if(!mapElement||typeof L==="undefined")return;
var locations=[[31.2520,75.7033],[31.2530,75.7060],[31.2550,75.7090],[31.2570,75.7120],[31.2590,75.7150],[31.2570,75.7120]];
var map=L.map("map").setView(locations[0],14);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",).addTo(map);
var busIcon=L.divIcon({html:"🚌",className:"bus-marker",iconSize:[35,35],iconAnchor:[17,17]});
var marker=L.marker(locations[0],{icon:busIcon}).addTo(map);
marker.bindPopup("<b>CampusRide Shuttle</b><br>Sample bus location");
var status=document.getElementById("busStatus");
var index=0;
if(status)status.textContent="Shuttle location: LPU Campus";
setInterval(function(){
index=(index+1)%locations.length;
marker.setLatLng(locations[index]);map.panTo(locations[index]);
if(status)status.textContent="Shuttle tracking active | Location updated";
},3000);
setTimeout(function(){map.invalidateSize();},300);
});
