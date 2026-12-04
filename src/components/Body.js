import RestaurentCard from "./RestaurentCard";
import restList from "../utils/mockData"
import { useState, useEffect } from "react";
import Shimmer from "./Shimmer";
const Body = () => {
    const [restaurantList, setRestaurantList] = useState([])
    const [filteredRestaurants, setFilteredRestaurants] = useState([]); 
    const [searchText, setSearchText] = useState("");
    useEffect(() => {
        fetchData()
        console.log("Restaurant list updated:");
    }, []);

    const fetchData= async() => {
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.5366218&lng=78.4844811&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
        const data = await response.json();
        setRestaurantList(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        
    }
    // Show shimmer while data is loading
    // THIS is conditional rendering
    if (restaurantList.length === 0){
        return <Shimmer />
    }

    return (
        <div className="body">
            <div className="filter">
                <div className="search-container"> 
                    <input type="text" placeholder="Search restaurants..." value = {searchText} onChange={(e)=>{
                        const text = e.target.value;
                        setSearchText(text);
                        console.log("Search input changed")}
                        }/>
                    <button onClick={()=>{
                        const filteredRestaurants = restaurantList.filter((restaurant) =>
                            restaurant.info.name.toLowerCase().includes(searchText.toLowerCase())
                        );
                        setFilteredRestaurants(filteredRestaurants);
                        }}>Search</button>
                </div>
                <button className="filter-btn" onClick={()=>{
                    const filterRestaurants = restaurantList.filter((restaurant)=>restaurant.info.avgRating > 4);
                    setRestaurantList(filterRestaurants)
                }
                   
                }>Top Rated Restaurants</button>
            </div>
            <div className="rest-container">
                {filteredRestaurants.map(restaurant => ( <RestaurentCard key={restaurant.info.id} restData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body