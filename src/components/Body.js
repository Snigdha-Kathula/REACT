import RestaurentCard from "./RestaurentCard";
import restList from "../utils/mockData"
import { useState } from "react";
const Body = () => {
    const [restaurantList, setRestaurantList] = useState(restList)

    return (
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filterRestaurants = restaurantList.filter((restaurant)=>restaurant.info.avgRating > 4);
                    setRestaurantList(filterRestaurants)
                }
                   
                }>Top Rated Restaurants</button>
            </div>
            <div className="rest-container">
                {restaurantList.map(restaurant => ( <RestaurentCard key={restaurant.info.id} restData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body