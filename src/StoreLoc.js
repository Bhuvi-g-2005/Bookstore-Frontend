import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Clock, Navigation, ChevronRight, Search, Filter } from 'lucide-react';

const StoreLocator = () => {
    const [selectedStore, setSelectedStore] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterDay, setFilterDay] = useState('all');
    const [userLocation, setUserLocation] = useState(null);

    // Sample store data
    const stores = [
        {
            id: 1,
            name: "Venkateswara Bookstore - Main Branch",
            address: "123 Book Street, College Road, Hyderabad, Telangana 500001",
            phone: "+91 801 234 5678",
            email: "main@venkateswarabooks.com",
            coordinates: { lat: 17.3850, lng: 78.4867 },
            hours: {
                monday: "9:00 AM - 8:00 PM",
                tuesday: "9:00 AM - 8:00 PM",
                wednesday: "9:00 AM - 8:00 PM",
                thursday: "9:00 AM - 8:00 PM",
                friday: "9:00 AM - 8:00 PM",
                saturday: "9:00 AM - 8:00 PM",
                sunday: "10:00 AM - 6:00 PM"
            },
            features: ["Café", "Reading Area", "Free WiFi", "Parking", "Events Space"],
            distance: "1.2 km"
        },
        {
            id: 2,
            name: "Venkateswara Bookstore - Mall Branch",
            address: "45 Knowledge Plaza, Hitech City, Hyderabad, Telangana 500081",
            phone: "+91 802 345 6789",
            email: "mall@venkateswarabooks.com",
            coordinates: { lat: 17.4482, lng: 78.3915 },
            hours: {
                monday: "10:00 AM - 9:00 PM",
                tuesday: "10:00 AM - 9:00 PM",
                wednesday: "10:00 AM - 9:00 PM",
                thursday: "10:00 AM - 9:00 PM",
                friday: "10:00 AM - 9:00 PM",
                saturday: "10:00 AM - 9:00 PM",
                sunday: "11:00 AM - 8:00 PM"
            },
            features: ["Children's Section", "Coffee Shop", "Book Signings", "Gift Wrapping"],
            distance: "5.7 km"
        },
        {
            id: 3,
            name: "Venkateswara Bookstore - University Branch",
            address: "78 Academic Avenue, Near University Campus, Hyderabad, Telangana 500046",
            phone: "+91 803 456 7890",
            email: "university@venkateswarabooks.com",
            coordinates: { lat: 17.4933, lng: 78.3914 },
            hours: {
                monday: "8:00 AM - 7:00 PM",
                tuesday: "8:00 AM - 7:00 PM",
                wednesday: "8:00 AM - 7:00 PM",
                thursday: "8:00 AM - 7:00 PM",
                friday: "8:00 AM - 7:00 PM",
                saturday: "9:00 AM - 6:00 PM",
                sunday: "Closed"
            },
            features: ["Textbooks", "Academic Discounts", "Study Area", "Printing Services"],
            distance: "8.3 km"
        },
        {
            id: 4,
            name: "Venkateswara Bookstore - Downtown",
            address: "12 Literature Lane, City Center, Hyderabad, Telangana 500002",
            phone: "+91 804 567 8901",
            email: "downtown@venkateswarabooks.com",
            coordinates: { lat: 17.3616, lng: 78.4747 },
            hours: {
                monday: "9:30 AM - 9:00 PM",
                tuesday: "9:30 AM - 9:00 PM",
                wednesday: "9:30 AM - 9:00 PM",
                thursday: "9:30 AM - 9:00 PM",
                friday: "9:30 AM - 9:30 PM",
                saturday: "9:30 AM - 9:30 PM",
                sunday: "11:00 AM - 7:00 PM"
            },
            features: ["Rare Books", "Author Events", "Membership Lounge", "Book Club"],
            distance: "2.1 km"
        }
    ];

    // Get user's location
    const getUserLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    });
                },
                (error) => {
                    console.error("Error getting location:", error);
                    // Fallback to a default location (Hyderabad)
                    setUserLocation({ lat: 17.3850, lng: 78.4867 });
                }
            );
        }
    };

    useEffect(() => {
        getUserLocation();
        // Select first store by default
        setSelectedStore(stores[0]);
    }, []);

    // Filter stores based on search and day
    const filteredStores = stores.filter(store => {
        const matchesSearch = store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            store.address.toLowerCase().includes(searchQuery.toLowerCase());

        if (filterDay === 'all' || filterDay === 'sunday') {
            return matchesSearch;
        }

        // Check if store is open on the selected day
        const dayHours = store.hours[filterDay.toLowerCase()];
        return matchesSearch && dayHours && dayHours !== "Closed";
    });

    // Get directions to store
    const getDirections = (store) => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${store.coordinates.lat},${store.coordinates.lng}`;
        window.open(url, '_blank');
    };

    // Call store
    const callStore = (phone) => {
        window.location.href = `tel:${phone}`;
    };

    // Email store
    const emailStore = (email) => {
        window.location.href = `mailto:${email}`;
    };

    // Days for filter
    const days = [
        { value: 'all', label: 'All Days' },
        { value: 'monday', label: 'Monday' },
        { value: 'tuesday', label: 'Tuesday' },
        { value: 'wednesday', label: 'Wednesday' },
        { value: 'thursday', label: 'Thursday' },
        { value: 'friday', label: 'Friday' },
        { value: 'saturday', label: 'Saturday' },
        { value: 'sunday', label: 'Sunday' }
    ];

    return (
        <div className="store-locator-container">
            <style jsx>{`
                /* Store Locator Container */
                .store-locator-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #FFF8DC 0%, #F5F5DC 100%);
                    padding: 2rem 1rem;
                }

                @media (min-width: 768px) {
                    .store-locator-container {
                        padding: 3rem 2rem;
                    }
                }

                /* Header */
                .store-locator-header {
                    text-align: center;
                    margin-bottom: 3rem;
                }

                .store-locator-title {
                    font-size: 2.5rem;
                    font-weight: 700;
                    background: linear-gradient(45deg, #8B4513, #A0522D);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin-bottom: 1rem;
                }

                .store-locator-subtitle {
                    color: #666;
                    font-size: 1.125rem;
                    max-width: 600px;
                    margin: 0 auto;
                }

                /* Main Layout */
                .store-locator-main {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                    max-width: 1280px;
                    margin: 0 auto;
                }

                @media (min-width: 1024px) {
                    .store-locator-main {
                        grid-template-columns: 1fr 2fr;
                        gap: 3rem;
                    }
                }

                /* Filters Section */
                .filters-section {
                    background: white;
                    border-radius: 1rem;
                    padding: 1.5rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    height: fit-content;
                }

                .search-container {
                    position: relative;
                    margin-bottom: 1.5rem;
                }

                .search-input {
                    width: 80%;
                    padding: 0.75rem 1rem 0.75rem 3rem;
                    border: 2px solid #E2E8F0;
                    border-radius: 0.75rem;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                }

                .search-input:focus {
                    outline: none;
                    border-color: #8B4513;
                    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
                }

                .search-icon {
                    position: absolute;
                    left: 1rem;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #718096;
                }

                .filter-section {
                    margin-bottom: 1.5rem;
                }

                .filter-label {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #4A5568;
                    font-weight: 600;
                    margin-bottom: 0.75rem;
                }

                .filter-icon {
                    height: 1.25rem;
                    width: 1.25rem;
                }

                .day-filters {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }

                .day-filter {
                    padding: 0.5rem 1rem;
                    border: 2px solid #E2E8F0;
                    border-radius: 2rem;
                    background: white;
                    color: #4A5568;
                    font-size: 0.875rem;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .day-filter:hover {
                    border-color: #8B4513;
                    color: #8B4513;
                }

                .day-filter.active {
                    background: #8B4513;
                    border-color: #8B4513;
                    color: white;
                }

                /* Store List */
                .stores-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }

                .store-card {
                    background: white;
                    border-radius: 1rem;
                    padding: 1.5rem;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                }

                .store-card:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
                }

                .store-card.selected {
                    border-color: #8B4513;
                    background: linear-gradient(135deg, #FFF8DC 0%, #F5DEB3 100%);
                }

                .store-card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 1rem;
                }

                .store-name {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #2D3748;
                    margin-bottom: 0.5rem;
                }

                .store-distance {
                    display: flex;
                    align-items: center;
                    gap: 0.25rem;
                    color: #8B4513;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                .store-address {
                    display: flex;
                    align-items: flex-start;
                    gap: 0.5rem;
                    color: #4A5568;
                    margin-bottom: 0.75rem;
                }

                .address-icon {
                    height: 1rem;
                    width: 1rem;
                    color: #8B4513;
                    flex-shrink: 0;
                    margin-top: 0.125rem;
                }

                .store-features {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                    margin: 1rem 0;
                }

                .feature-tag {
                    padding: 0.25rem 0.75rem;
                    background: #F4A460;
                    color: white;
                    border-radius: 1rem;
                    font-size: 0.75rem;
                    font-weight: 500;
                }

                .select-store-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #8B4513;
                    font-weight: 600;
                    font-size: 0.875rem;
                    margin-top: 0.5rem;
                }

                .chevron-icon {
                    height: 1rem;
                    width: 1rem;
                    transition: transform 0.3s ease;
                }

                .store-card:hover .chevron-icon {
                    transform: translateX(4px);
                }

                /* Store Details */
                .store-details {
                    background: white;
                    border-radius: 1rem;
                    padding: 2rem;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    margin-top: 2rem;
                }

                .details-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 2rem;
                }

                .details-title {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #2D3748;
                }

                .distance-badge {
                    background: #8B4513;
                    color: white;
                    padding: 0.5rem 1rem;
                    border-radius: 2rem;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                .details-section {
                    margin-bottom: 2rem;
                }

                .section-title {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #4A5568;
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 1rem;
                }

                .section-icon {
                    height: 1.25rem;
                    width: 1.25rem;
                    color: #8B4513;
                }

                .hours-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 0.5rem;
                }

                @media (min-width: 640px) {
                    .hours-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }

                .hour-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 0.5rem 0;
                    border-bottom: 1px solid #E2E8F0;
                }

                .day {
                    color: #4A5568;
                    font-weight: 500;
                }

                .time {
                    color: #2D3748;
                    font-weight: 600;
                }

                .contact-buttons {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 1rem;
                    margin-top: 2rem;
                }

                .contact-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 0.75rem 1.5rem;
                    border-radius: 0.75rem;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .directions-btn {
                    background: #8B4513;
                    color: white;
                    border: 2px solid #8B4513;
                }

                .directions-btn:hover {
                    background: #A0522D;
                    border-color: #A0522D;
                }

                .call-btn {
                    background: white;
                    color: #8B4513;
                    border: 2px solid #8B4513;
                }

                .call-btn:hover {
                    background: #FFF8DC;
                }

                .email-btn {
                    background: white;
                    color: #4A5568;
                    border: 2px solid #E2E8F0;
                }

                .email-btn:hover {
                    background: #F7FAFC;
                    border-color: #CBD5E0;
                }

                .btn-icon {
                    height: 1.25rem;
                    width: 1.25rem;
                }

                /* No Results */
                .no-results {
                    text-align: center;
                    padding: 3rem 1rem;
                    color: #4A5568;
                }

                .no-results-icon {
                    height: 4rem;
                    width: 4rem;
                    color: #CBD5E0;
                    margin: 0 auto 1rem;
                }

                /* Map Placeholder */
                .map-placeholder {
                    background: #F7FAFC;
                    border-radius: 1rem;
                    height: 300px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    color: #4A5568;
                    margin-top: 2rem;
                }

                .map-icon {
                    height: 3rem;
                    width: 3rem;
                    color: #CBD5E0;
                    margin-bottom: 1rem;
                }

                /* Responsive */
                @media (max-width: 640px) {
                    .store-locator-title {
                        font-size: 2rem;
                    }
                    
                    .contact-buttons {
                        flex-direction: column;
                    }
                    
                    .contact-btn {
                        width: 100%;
                        justify-content: center;
                    }
                }
            `}</style>

            <div className="store-locator-header">
                <h1 className="store-locator-title">Find Our Store</h1>
                <p className="store-locator-subtitle">
                    Visit one of our locations to explore our collection, attend events, or get personalized recommendations.
                </p>
            </div>

            <div className="store-locator-main">
                {/* Filters Section */}
                <div className="filters-section">
                    <div className="search-container">
                        <Search className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search stores by name or location..."
                            className="search-input"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="filter-section">
                        <div className="filter-label">
                            <Filter className="filter-icon" />
                            Filter by Opening Day
                        </div>
                        <div className="day-filters">
                            {days.map((day) => (
                                <button
                                    key={day.value}
                                    className={`day-filter ${filterDay === day.value ? 'active' : ''}`}
                                    onClick={() => setFilterDay(day.value)}
                                >
                                    {day.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        className="contact-btn directions-btn"
                        onClick={getUserLocation}
                    >
                        <Navigation className="btn-icon" />
                        Use My Location
                    </button>
                </div>

                {/* Stores List */}
                <div>
                    <div className="stores-list">
                        {filteredStores.length > 0 ? (
                            filteredStores.map((store) => (
                                <div
                                    key={store.id}
                                    className={`store-card ${selectedStore?.id === store.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedStore(store)}
                                >
                                    <div className="store-card-header">
                                        <div>
                                            <h3 className="store-name">{store.name}</h3>
                                            <div className="store-distance">
                                                <MapPin size={14} />
                                                {store.distance} away
                                            </div>
                                        </div>
                                    </div>

                                    <div className="store-address">
                                        <MapPin className="address-icon" />
                                        <span>{store.address}</span>
                                    </div>

                                    <div className="store-features">
                                        {store.features.slice(0, 3).map((feature, index) => (
                                            <span key={index} className="feature-tag">
                                                {feature}
                                            </span>
                                        ))}
                                        {store.features.length > 3 && (
                                            <span className="feature-tag">
                                                +{store.features.length - 3} more
                                            </span>
                                        )}
                                    </div>

                                    <div className="select-store-btn">
                                        View Details
                                        <ChevronRight className="chevron-icon" />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="no-results">
                                <MapPin className="no-results-icon" />
                                <h3>No stores found</h3>
                                <p>Try adjusting your search or filter criteria</p>
                            </div>
                        )}
                    </div>

                    {/* Selected Store Details */}
                    {selectedStore && (
                        <div className="store-details">
                            <div className="details-header">
                                <h2 className="details-title">{selectedStore.name}</h2>
                                <div className="distance-badge">
                                    {selectedStore.distance} away
                                </div>
                            </div>

                            <div className="details-section">
                                <h3 className="section-title">
                                    <MapPin className="section-icon" />
                                    Address
                                </h3>
                                <p>{selectedStore.address}</p>
                            </div>

                            <div className="details-section">
                                <h3 className="section-title">
                                    <Clock className="section-icon" />
                                    Opening Hours
                                </h3>
                                <div className="hours-grid">
                                    {Object.entries(selectedStore.hours).map(([day, hours]) => (
                                        <div key={day} className="hour-item">
                                            <span className="day">
                                                {day.charAt(0).toUpperCase() + day.slice(1)}
                                            </span>
                                            <span className="time">{hours}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="contact-buttons">
                                <button
                                    className="contact-btn directions-btn"
                                    onClick={() => getDirections(selectedStore)}
                                >
                                    <Navigation className="btn-icon" />
                                    Get Directions
                                </button>
                                <button
                                    className="contact-btn call-btn"
                                    onClick={() => callStore(selectedStore.phone)}
                                >
                                    <Phone className="btn-icon" />
                                    Call Store
                                </button>
                                <button
                                    className="contact-btn email-btn"
                                    onClick={() => emailStore(selectedStore.email)}
                                >
                                    <Clock className="btn-icon" />
                                    Email Store
                                </button>
                            </div>

                            {/* Map Placeholder */}
                            <div className="map-placeholder">
                                <MapPin className="map-icon" />
                                <p>Map integration would show here</p>
                                <p className="text-sm">(Connect to Google Maps API for live directions)</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StoreLocator;