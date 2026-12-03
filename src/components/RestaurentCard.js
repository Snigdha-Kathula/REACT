// Restaurant Card component
//   - name of the restaurant
//   - image of the restaurant
//   - rating of the restaurant
//   - cuisine type of the restaurant
//   - location of the restaurant
//   - price range of the restaurant
//   - description of the restaurant
import { RESTAURANT_IMG_PREFIX } from "../utils/constants";

const restaurentCardStyle = { backgroundColor: "#f0f0f0" }

const RestaurentCard = (props) => {
    const {restData} = props;


    return (
        <div className="rest-card" style={restaurentCardStyle}>
            <h3 className="rest-name">{restData.info.name}</h3>
            <img className="rest-image" src={RESTAURANT_IMG_PREFIX + restData.info.cloudinaryImageId} alt={restData.info.name} />
            <p className="rest-rating">Rating: {restData.info.avgRating}</p>
            <p className="rest-cuisine">Cuisine: {restData.info.cuisines.join(", ")}</p>
            <p className="rest-price">Price: {restData.info.costForTwo}</p>
        </div>
    )
}

export default RestaurentCard