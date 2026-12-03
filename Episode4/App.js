import ReactDOM from "react-dom/client";

const AppComponent = () => {
    return <div className="App"> <Header/> <Body/> </div>
}

const Header = () => {
    return (
    <div className="header">
        <div className="logo-container">
            <img className="logo" src="https://png.pngtree.com/png-vector/20200417/ourmid/pngtree-order-food-online-via-the-mobile-application-png-image_2180626.jpg"></img>
        </div>
        <div className="nav-items">
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Contact Us</li>
                <li>Cart</li>
            </ul>
        </div>
    </div>
    )
}

const restaurentCardStyle = { backgroundColor: "#f0f0f0" }

// Restaurant Card component
//   - name of the restaurant
//   - image of the restaurant
//   - rating of the restaurant
//   - cuisine type of the restaurant
//   - location of the restaurant
//   - price range of the restaurant
//   - description of the restaurant
const RestaurentCard = (props) => {
    const {restData} = props;


    return (
        <div className="rest-card" style={restaurentCardStyle}>
            <h3 className="rest-name">{restData.info.name}</h3>
            <img className="rest-image" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + restData.info.cloudinaryImageId} alt={restData.info.name} />
            <p className="rest-rating">Rating: {restData.info.avgRating}</p>
            <p className="rest-cuisine">Cuisine: {restData.info.cuisines.join(", ")}</p>
            <p className="rest-price">Price: {restData.info.costForTwo}</p>
        </div>
    )
}

// body component
//   - search
//   - restaurant container with restaurant cards
const restList = [
    {
        "info": {
            "id": "322270",
            "name": "Andhra Gunpowder",
            "cloudinaryImageId": "oj8lzml52o2zjfa8jptp",
            "locality": "Byrappa Layout",
            "areaName": "Whitefield",
            "costForTwo": "₹350 for two",
            "cuisines": [
                "Andhra",
                "Biryani",
                "South Indian"
            ],
            "avgRating": 4.2,
            "parentId": "10496",
            "avgRatingString": "4.2",
            "totalRatingsString": "12K+",
            "sla": {
                "deliveryTime": 31,
                "lastMileTravel": 1.3,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "1.3 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "brand_cards/Badges%202026/35_Best%20in%20Andhra%20Food2026.png",
                        "description": "Top-rated for Andhra Food, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Top-rated for Andhra Food, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/35_Best%20in%20Andhra%20Food2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/andhra-gunpowder-byrappa-layout-whitefield-rest322270",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "550793",
            "name": "Bakingo",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/12/2/5df4c4eb-67bd-4aee-bbe2-575ce574a286_550793.JPG",
            "locality": "Hagdur Road",
            "areaName": "Whitefield",
            "costForTwo": "₹299 for two",
            "cuisines": [
                "Bakery",
                "Desserts",
                "Beverages",
                "Snacks"
            ],
            "avgRating": 4.4,
            "parentId": "3818",
            "avgRatingString": "4.4",
            "totalRatingsString": "7.8K+",
            "sla": {
                "deliveryTime": 29,
                "lastMileTravel": 2,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "2.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/bakingo-hagdur-road-whitefield-rest550793",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "600204",
            "name": "KFC",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/17/fda9b39f-ba4d-4338-b8fa-aaae5a39bcb8_600204.JPG",
            "locality": "Ambedkar Nagar",
            "areaName": "Kadugodi",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Burgers",
                "Fast Food",
                "Rolls & Wraps"
            ],
            "avgRating": 4.1,
            "parentId": "547",
            "avgRatingString": "4.1",
            "totalRatingsString": "7.7K+",
            "sla": {
                "deliveryTime": 25,
                "lastMileTravel": 2.8,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "2.8 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-03 23:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "android/static-assets/icons/big_rx.png",
                        "description": "bolt!"
                    },
                    {
                        "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                        "description": "Top-rated for Bolt, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "bolt!",
                                    "imageId": "android/static-assets/icons/big_rx.png"
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Top-rated for Bolt, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/kfc-ambedkar-nagar-kadugodi-rest600204",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "813369",
            "name": "La Pino'z Pizza",
            "cloudinaryImageId": "e5f54df4ed8bac458b801ede76ee37d0",
            "locality": "Whitefield",
            "areaName": "Upkar Layout",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Pizzas",
                "Pastas",
                "Italian",
                "Desserts",
                "Beverages"
            ],
            "avgRating": 4.1,
            "parentId": "4961",
            "avgRatingString": "4.1",
            "totalRatingsString": "3.7K+",
            "sla": {
                "deliveryTime": 32,
                "lastMileTravel": 1.9,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "1.9 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 05:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/la-pinoz-pizza-whitefield-upkar-layout-rest813369",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "23686",
            "name": "McDonald's",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/18/d1006d2b-f103-45c9-8a67-a7c19cf1bb22_23686.JPG",
            "locality": "Forum Neighbourhood Mall",
            "areaName": "Whitefield",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Burgers",
                "Beverages",
                "Cafe",
                "Desserts"
            ],
            "avgRating": 4.3,
            "parentId": "630",
            "avgRatingString": "4.3",
            "totalRatingsString": "36K+",
            "sla": {
                "deliveryTime": 45,
                "lastMileTravel": 3,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "3.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:45:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/mcdonalds-forum-neighbourhood-mall-whitefield-rest23686",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "10826",
            "name": "California Burrito",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/9/3/9da306ad-e8ac-4ccf-b80e-efcd5aa8fa61_10826.jpg",
            "locality": "Ascendas Park Square",
            "areaName": "Whitefield",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Mexican",
                "American",
                "Salads",
                "Continental",
                "Keto",
                "Healthy Food",
                "Beverages",
                "Snacks",
                "Desserts",
                "Fast Food"
            ],
            "avgRating": 4.6,
            "parentId": "1252",
            "avgRatingString": "4.6",
            "totalRatingsString": "26K+",
            "sla": {
                "deliveryTime": 44,
                "lastMileTravel": 4,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "4.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-03 22:45:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                        "description": "Meals with high protein, low calorie and no added sugar"
                    },
                    {
                        "imageId": "brand_cards/Badges%202026/55_Best%20in%20EatRight2026.png",
                        "description": "Top-rated for EatRight, based on user votes."
                    },
                    {
                        "imageId": "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
                        "description": "Top-rated for Corporate, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Meals with high protein, low calorie and no added sugar",
                                    "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Top-rated for EatRight, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/55_Best%20in%20EatRight2026.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Top-rated for Corporate, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/85_Best%20in%20Corporate2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/california-burrito-ascendas-park-square-whitefield-rest10826",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "1327",
            "name": "Baskin Robbins - Ice Cream Desserts",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/4/24/5583e6c3-d193-4972-921d-b45d0f21c3c6_1327.JPG",
            "locality": "Varthur Main Road",
            "areaName": "Hope Farm, Varthur Main Road",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Desserts",
                "Ice Cream"
            ],
            "avgRating": 4.3,
            "veg": true,
            "parentId": "5588",
            "avgRatingString": "4.3",
            "totalRatingsString": "9.1K+",
            "sla": {
                "deliveryTime": 27,
                "lastMileTravel": 1.2,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "1.2 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                        "description": "Meals with high protein, low calorie and no added sugar"
                    },
                    {
                        "imageId": "v1695133679/badges/Pure_Veg111.png",
                        "description": "Serves only 100% vegetarian food, with no non-veg items."
                    }
                ],
                "textExtendedBadges": [
                    {
                        "iconId": "Ratnesh_Badges/test2.png",
                        "shortDescription": "Perfect ice cream delivery",
                        "fontColor": "#7E808C"
                    }
                ]
            },
            "isOpen": true,
            "type": "D",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Meals with high protein, low calorie and no added sugar",
                                    "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/baskin-robbins-ice-cream-desserts-varthur-main-road-hope-farm-varthur-main-road-rest1327",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "211189",
            "name": "Frozen Bottle - Milkshakes, Desserts And Ice Cream",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/13/c080d06e-fc4f-4b51-ad41-962087396d23_211189.JPG",
            "locality": "Whitefield Main Road",
            "areaName": "Whitefield",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Beverages",
                "Ice Cream",
                "Desserts"
            ],
            "avgRating": 4.1,
            "veg": true,
            "parentId": "5655",
            "avgRatingString": "4.1",
            "totalRatingsString": "3.0K+",
            "sla": {
                "deliveryTime": 29,
                "lastMileTravel": 1.3,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "1.3 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 02:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "v1695133679/badges/Pure_Veg111.png",
                        "description": "Serves only 100% vegetarian food, with no non-veg items."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Serves only 100% vegetarian food, with no non-veg items.",
                                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.8",
                    "ratingCount": "215"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/frozen-bottle-milkshakes-desserts-and-ice-cream-main-road-whitefield-rest211189",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "214654",
            "name": "Polar Bear",
            "cloudinaryImageId": "57262fe3839f0bff174f3d7e7cc8a2b4",
            "locality": "Brooke Bond First Cross",
            "areaName": "Whitefield",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Ice Cream",
                "Desserts"
            ],
            "avgRating": 4.5,
            "veg": true,
            "parentId": "726",
            "avgRatingString": "4.5",
            "totalRatingsString": "7.0K+",
            "sla": {
                "deliveryTime": 29,
                "lastMileTravel": 1.9,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "1.9 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "brand_cards/Badges%202026/56_Best%20in%20Ice%20Cream2026.png",
                        "description": "Top-rated for Ice Cream, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Top-rated for Ice Cream, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/56_Best%20in%20Ice%20Cream2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/polar-bear-brooke-bond-first-cross-whitefield-rest214654",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "217506",
            "name": "Chaayos Chai+Snacks=Relax",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2024/4/17/2ce18342-6c04-4ebc-9725-788819ddaa56_217506.JPG",
            "locality": "Whitefield",
            "areaName": "Whitefield",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Beverages",
                "Chaat",
                "Bakery",
                "Snacks",
                "Street Food",
                "healthy",
                "Home Food",
                "Maharashtrian",
                "Italian",
                "Desserts"
            ],
            "avgRating": 4.3,
            "parentId": "281782",
            "avgRatingString": "4.3",
            "totalRatingsString": "6.2K+",
            "sla": {
                "deliveryTime": 42,
                "lastMileTravel": 3.7,
                "serviceability": "SERVICEABLE",
                "slaString": "35-40 mins",
                "lastMileTravelString": "3.7 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 00:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "4.2",
                    "ratingCount": "886"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/chaayos-chai-snacks-relax-whitefield-rest217506",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "692511",
            "name": "Paradise Biryani",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/3/26/ddbe834c-d688-4e4d-8c28-a597b936d55b_692511.JPG",
            "locality": "KRISHNARAJAPURA",
            "areaName": "Whitefield",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Biryani",
                "Kebabs",
                "Hyderabadi"
            ],
            "avgRating": 4.4,
            "parentId": "700",
            "avgRatingString": "4.4",
            "totalRatingsString": "17K+",
            "sla": {
                "deliveryTime": 24,
                "lastMileTravel": 0.4,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "0.4 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 04:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.9",
                    "ratingCount": "1.1K+"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/paradise-biryani-krishnarajapura-whitefield-rest692511",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "314429",
            "name": "Natural Ice Cream",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/3/21/13f3a483-8f16-4815-ac0a-0c08828afc8f_314429.jpg",
            "locality": "Hagdur Road",
            "areaName": "Whitefield",
            "costForTwo": "₹150 for two",
            "cuisines": [
                "Ice Cream",
                "Desserts"
            ],
            "avgRating": 4.5,
            "veg": true,
            "parentId": "2093",
            "avgRatingString": "4.5",
            "totalRatingsString": "2.8K+",
            "sla": {
                "deliveryTime": 35,
                "lastMileTravel": 2.4,
                "serviceability": "SERVICEABLE",
                "slaString": "30-35 mins",
                "lastMileTravelString": "2.4 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 03:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/natural-ice-cream-hagdur-road-whitefield-rest314429",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "372897",
            "name": "Pizza Hut",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/3/251a739e-f477-4144-a0a4-81b0537b19d8_372897.JPG",
            "locality": "Ramangondanhalli",
            "areaName": "Whitefield",
            "costForTwo": "₹300 for two",
            "cuisines": [
                "Pizzas"
            ],
            "avgRating": 4.1,
            "parentId": "721",
            "avgRatingString": "4.1",
            "totalRatingsString": "7.7K+",
            "sla": {
                "deliveryTime": 40,
                "lastMileTravel": 3,
                "serviceability": "SERVICEABLE",
                "slaString": "35-40 mins",
                "lastMileTravelString": "3.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 03:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "4.7",
                    "ratingCount": "2.1K+"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/pizza-hut-ramangondanhalli-whitefield-rest372897",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "22039",
            "name": "Wow! Momo",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/6/25/86c2c3a6-bcb9-4542-8dfb-a4715a67f2cf_22039.JPG",
            "locality": "Whitefield",
            "areaName": "Whitefield",
            "costForTwo": "₹250 for two",
            "cuisines": [
                "Momos",
                "Chinese",
                "fastfood",
                "Asian",
                "Beverages"
            ],
            "avgRating": 3.8,
            "parentId": "1776",
            "avgRatingString": "3.8",
            "totalRatingsString": "9.0K+",
            "sla": {
                "deliveryTime": 47,
                "lastMileTravel": 3,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "3.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 03:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.1",
                    "ratingCount": "353"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/wow-momo-whitefield-rest22039",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "688712",
            "name": "Theobroma",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/24/af6fa64e-4e70-43b2-9771-3f86bf9947c4_688712.JPG",
            "locality": "Whitefield",
            "areaName": "Whitefield",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Desserts"
            ],
            "avgRating": 4.5,
            "parentId": "1040",
            "avgRatingString": "4.5",
            "totalRatingsString": "6.1K+",
            "sla": {
                "deliveryTime": 43,
                "lastMileTravel": 3.7,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "3.7 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-03 23:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
                        "description": "Top-rated for Cakes & Desserts, based on user votes."
                    },
                    {
                        "imageId": "newg.png",
                        "description": "Premium gourmet restaurant offering an elevated, high-quality food experience."
                    }
                ],
                "textExtendedBadges": [
                    {
                        "iconId": "Ratnesh_Badges/18bb7924-562c-4e5d-b955-6ecdec08fbfb_gourmetunselected.png",
                        "description": "gourmet",
                        "shortDescription": "gourmet ShortDescription",
                        "fontColor": "text_med_emphasis"
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Top-rated for Cakes & Desserts, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/43_Best%20in%20Cakes%20&%20Desserts2026.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Premium gourmet restaurant offering an elevated, high-quality food experience.",
                                    "imageId": "newg.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.8",
                    "ratingCount": "200"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/theobroma-whitefield-rest688712",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "634166",
            "name": "Burger King",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/11/5/e8706f34-979f-4ad9-9a56-456c0a49c688_634166.JPG",
            "locality": "Nexus Whitefield Mall",
            "areaName": "Whitefield",
            "costForTwo": "₹350 for two",
            "cuisines": [
                "Burgers",
                "American"
            ],
            "avgRating": 3.9,
            "parentId": "166",
            "avgRatingString": "3.9",
            "totalRatingsString": "17K+",
            "sla": {
                "deliveryTime": 44,
                "lastMileTravel": 3,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "3.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 04:00:00",
                "opened": true
            },
            "badges": {},
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/burger-king-nexus-mall-whitefield-rest634166",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "22247",
            "name": "Subway",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/42f23584-f43f-4c2e-a2ca-df95f0652ff7_22247.jpg",
            "locality": "Ascendas Park Square",
            "areaName": "Whitefield",
            "costForTwo": "₹350 for two",
            "cuisines": [
                "sandwich",
                "Salads",
                "wrap",
                "Healthy Food"
            ],
            "avgRating": 4.3,
            "parentId": "2",
            "avgRatingString": "4.3",
            "totalRatingsString": "21K+",
            "sla": {
                "deliveryTime": 47,
                "lastMileTravel": 4,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "4.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-03 23:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                        "description": "Meals with high protein, low calorie and no added sugar"
                    },
                    {
                        "imageId": "brand_cards/Badges%202026/79_Best%20in%20Subs%20&%20Sandwiches2026.png",
                        "description": "Top-rated for Subs & Sandwiches, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Meals with high protein, low calorie and no added sugar",
                                    "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Top-rated for Subs & Sandwiches, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/79_Best%20in%20Subs%20&%20Sandwiches2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/subway-ascendas-park-square-whitefield-rest22247",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "79466",
            "name": "Domino's Pizza",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/10/23/d11b0214-4c83-430b-9dbf-e6e971fc445b_79466.JPG",
            "locality": "Whitefield",
            "areaName": "Whitefield",
            "costForTwo": "₹400 for two",
            "cuisines": [
                "Pizzas",
                "Italian",
                "Pastas",
                "Desserts"
            ],
            "avgRating": 4.4,
            "parentId": "2456",
            "avgRatingString": "4.4",
            "totalRatingsString": "19K+",
            "sla": {
                "deliveryTime": 41,
                "lastMileTravel": 3,
                "serviceability": "SERVICEABLE",
                "slaString": "40-45 mins",
                "lastMileTravelString": "3.0 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 04:59:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                        "description": "Top-rated for Bolt, based on user votes."
                    },
                    {
                        "imageId": "brand_cards/Badges%202026/72_Best%20in%20Pizza2026.png",
                        "description": "Top-rated for Pizza, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Top-rated for Bolt, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/40_Best%20in%20Bolt2026.png",
                                    "theme": ""
                                }
                            },
                            {
                                "attributes": {
                                    "description": "Top-rated for Pizza, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/72_Best%20in%20Pizza2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.8",
                    "ratingCount": "2.4K+"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/dominos-pizza-whitefield-rest79466",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "312661",
            "name": "Samosa Party",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/4/11/5f9fd430-d254-41ab-a84f-28cf6bbbee63_312661.JPG",
            "locality": "Whitefield",
            "areaName": "Whitefield",
            "costForTwo": "₹150 for two",
            "cuisines": [
                "Fast Food",
                "Snacks",
                "Beverages",
                "Chaat",
                "North Indian",
                "Street Food",
                "Sweets",
                "Desserts",
                "Punjabi",
                "Bakery"
            ],
            "avgRating": 4.1,
            "parentId": "6364",
            "avgRatingString": "4.1",
            "totalRatingsString": "11K+",
            "sla": {
                "deliveryTime": 34,
                "lastMileTravel": 1.7,
                "serviceability": "SERVICEABLE",
                "slaString": "30-35 mins",
                "lastMileTravelString": "1.7 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {
                "imageBadges": [
                    {
                        "imageId": "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
                        "description": "Top-rated for Snacks, based on user votes."
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {
                        "badgeObject": [
                            {
                                "attributes": {
                                    "description": "Top-rated for Snacks, based on user votes.",
                                    "imageId": "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
                                    "theme": ""
                                }
                            }
                        ]
                    },
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "3.5",
                    "ratingCount": "53"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/samosa-party-whitefield-rest312661",
            "type": "WEBLINK"
        }
    },
    {
        "info": {
            "id": "101999",
            "name": "NIC Ice Creams",
            "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/12/3/9257515f-7f27-44eb-a70e-b2a7d3f07be3_101999.JPG",
            "locality": "Splendid Times Square",
            "areaName": "Whitefield",
            "costForTwo": "₹120 for two",
            "cuisines": [
                "Ice Cream",
                "Desserts"
            ],
            "avgRating": 4.6,
            "veg": true,
            "parentId": "6249",
            "avgRatingString": "4.6",
            "totalRatingsString": "18K+",
            "sla": {
                "deliveryTime": 24,
                "lastMileTravel": 1.6,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "1.6 km",
                "iconType": "ICON_TYPE_EMPTY"
            },
            "availability": {
                "nextCloseTime": "2026-12-04 01:00:00",
                "opened": true
            },
            "badges": {
                "textExtendedBadges": [
                    {
                        "iconId": "Ratnesh_Badges/test2.png",
                        "shortDescription": "Perfect ice cream delivery",
                        "fontColor": "#7E808C"
                    }
                ]
            },
            "isOpen": true,
            "type": "F",
            "badgesV2": {
                "entityBadges": {
                    "imageBased": {},
                    "textBased": {},
                    "textExtendedBadges": {}
                }
            },
            "loyaltyDiscoverPresentationInfo": {
                "logoCtx": {
                    "text": "BENEFITS",
                    "logo": "v1634558776/swiggy_one/OneLogo_3x.png"
                },
                "freedelMessage": "FREE DELIVERY"
            },
            "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                    "lottie": {},
                    "video": {}
                }
            },
            "reviewsSummary": {},
            "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
            "restaurantOfferPresentationInfo": {},
            "externalRatings": {
                "aggregatedRating": {
                    "rating": "--"
                }
            },
            "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
            "priceComparisonComms": {}
        },
        "analytics": {
            "context": "seo-data-ff73efd8-5ab1-4fae-94ba-55268982087f"
        },
        "cta": {
            "link": "https://www.swiggy.com/city/bangalore/nic-ice-creams-splendid-times-square-whitefield-rest101999",
            "type": "WEBLINK"
        }
    }
]

const Body = () => {
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="rest-container">
                {restList.map(restaurant => ( <RestaurentCard key={restaurant.info.id} restData={restaurant} />))}
            </div>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppComponent />);