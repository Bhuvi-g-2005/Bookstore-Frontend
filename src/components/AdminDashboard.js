import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const navigate = useNavigate();

    const handleLogout = () => {
        setIsLoggedIn(false);
        alert('Logged out successfully!');
        // In a real app, you would redirect to login page
    };

    const handleCardClick = (componentName) => {
        if (componentName === "AddCategory") {
            navigate('/addcategory');
        }
        else if (componentName === "AddBookDetails") {
            navigate('/addbookdetails');
        }
        else if (componentName === "CustomerManagement") {
            navigate('/customermanagement');
        }
        else if (componentName === "ViewInventory") {
            navigate('/viewinventory');  // 👈 Navigate to View Inventory
        }
        else {
            alert(`Navigating to ${componentName} page...`);
        }
    };


    // Dashboard Cards Data
    const dashboardCards = [
        {
            id: 1,
            title: "Add Category",
            description: "Create new book categories and manage existing ones",
            icon: "📚",
            color: "#A0826D",
            component: "AddCategory"
        },
        {
            id: 2,
            title: "Add Book Details",
            description: "Add new books to your inventory with complete details",
            icon: "📖",
            color: "#8B6F47",
            component: "AddBookDetails"
        },
        {
            id: 3,
            title: "View Inventory",
            description: "Browse and manage all books in your inventory",
            icon: "📊",
            color: "#D4A574",
            component: "ViewInventory"
        },
        {
            id: 4,
            title: "Manage Orders",
            description: "View and process customer orders",
            icon: "🛒",
            color: "#C19A6B",
            component: "ManageOrders"
        },
        {
            id: 5,
            title: "Customer Management",
            description: "View and manage customer support requests",
            icon: "👥",
            color: "#8B7355",
            component: "CustomerManagement"
        },
        {
            id: 6,
            title: "Analytics",
            description: "View sales analytics and generate reports",
            icon: "📈",
            color: "#9C7C57",
            component: "SalesReports"
        }
    ];

    const headerStyle = {
        background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
        boxShadow: '0 4px 12px rgba(107, 85, 56, 0.3)',
        borderBottom: '3px solid #A0826D',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        color: 'white'
    };

    const logoContainerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
    };

    const logoStyle = {
        width: '45px',
        height: '45px',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
    };

    const brandTextStyle = {
        lineHeight: '1.2'
    };

    const logoutButtonStyle = {
        background: 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)',
        border: '2px solid #D4A574',
        padding: '12px 28px',
        fontWeight: '600',
        letterSpacing: '0.5px',
        color: '#5D4A37',
        borderRadius: '25px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '1rem',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
    };

    const mainContainerStyle = {
        flex: 1,
        padding: '2rem',
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%'
    };

    const cardsGridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
    };

    const cardStyle = {
        background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: '3px solid #A0826D',
        position: 'relative'
    };

    const cardHeaderStyle = (color) => ({
        padding: '1.5rem',
        borderBottom: '2px solid rgba(255, 255, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        background: `rgba(255, 255, 255, 0.05)`
    });

    const cardIconStyle = {
        fontSize: '2rem',
        background: 'rgba(255, 255, 255, 0.15)',
        width: '60px',
        height: '60px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '2px solid rgba(255, 255, 255, 0.2)'
    };

    const cardBodyStyle = {
        padding: '1.5rem'
    };

    const cardTitleStyle = {
        fontSize: '1.3rem',
        fontWeight: '700',
        marginBottom: '0.5rem',
        color: '#FFF8E7',
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
    };

    const cardDescriptionStyle = {
        color: '#E8D4B8',
        fontSize: '0.95rem',
        lineHeight: '1.5'
    };

    if (!isLoggedIn) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                background: '#FFFFFF',
                position: 'relative'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A574' fill-opacity='0.03'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/svg%3E")`,
                    opacity: 1
                }}></div>
                <div style={{
                    background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
                    padding: '40px',
                    borderRadius: '16px',
                    boxShadow: '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                    textAlign: 'center',
                    border: '3px solid #A0826D',
                    position: 'relative',
                    zIndex: 1
                }}>
                    <h2 style={{ color: '#FFF8E7', marginBottom: '20px', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}>You have been logged out</h2>
                    <button
                        onClick={() => setIsLoggedIn(true)}
                        style={{
                            ...logoutButtonStyle,
                            marginTop: '20px'
                        }}
                    >
                        Login Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#FFFFFF',
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
            position: 'relative'
        }}>
            {/* Background Pattern */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A574' fill-opacity='0.03'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/svg%3E")`,
                opacity: 1,
                pointerEvents: 'none'
            }}></div>

            {/* Header */}
            <header style={headerStyle}>
                <div style={logoContainerStyle}>
                    <img
                        src="c:\Users\keert\Downloads\bookstore.png"
                        alt="Book Store Logo"
                        style={logoStyle}
                    />
                    <div style={brandTextStyle}>
                        <h1 style={{
                            fontSize: '1.8rem',
                            margin: 0,
                            background: 'linear-gradient(45deg, #FFF8DC, #F4A460)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: '700',
                            letterSpacing: '0.5px'
                        }}>
                            Venkateshwara Online Book House
                        </h1>
                        <p style={{
                            margin: 0,
                            fontSize: '0.9rem',
                            opacity: 0.9,
                            color: '#E8D4B8'
                        }}>
                            Admin Dashboard
                        </p>
                    </div>
                </div>

                <div>
                    <button
                        onClick={handleLogout}
                        style={logoutButtonStyle}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.3)';
                            e.currentTarget.style.background = 'linear-gradient(135deg, #F0E6D2 0%, #E8D4B8 100%)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.2)';
                            e.currentTarget.style.background = 'linear-gradient(135deg, #E8D4B8 0%, #D4C4B0 100%)';
                        }}
                    >
                        <span style={{ fontWeight: '600' }}>Logout</span>
                        <span style={{
                            fontWeight: 'bold',
                            transition: 'transform 0.3s ease',
                            display: 'inline-block'
                        }}>→</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ ...mainContainerStyle, position: 'relative', zIndex: 1 }}>
                {/* CAPSULE DESIGN FOR DASHBOARD OVERVIEW */}
                <div style={{
                    position: 'relative',
                    margin: '1rem auto 3rem auto',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    {/* Capsule container */}
                    <div style={{
                        width: '500px',
                        height: '80px',
                        background: 'linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)',
                        border: '3px solid #A0826D',
                        borderRadius: '40px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'relative',
                        overflow: 'hidden',
                        boxShadow: '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                    }}>
                        {/* Text content */}
                        <div style={{
                            textAlign: 'center',
                            zIndex: 1
                        }}>
                            <h2 style={{
                                color: '#FFF8E7',
                                fontSize: '1.8rem',
                                margin: '0',
                                fontWeight: '700',
                                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
                            }}>
                                Dashboard Overview
                            </h2>
                        </div>
                    </div>
                </div>

                <div style={cardsGridStyle}>
                    {dashboardCards.map((card) => (
                        <div
                            key={card.id}
                            style={cardStyle}
                            onClick={() => handleCardClick(card.component)}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 25px 70px rgba(107, 85, 56, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                            }}
                        >
                            <div style={cardHeaderStyle(card.color)}>
                                <div style={cardIconStyle}>
                                    <span style={{ fontSize: '1.8rem' }}>{card.icon}</span>
                                </div>
                                <div>
                                    <h3 style={cardTitleStyle}>{card.title}</h3>
                                </div>
                            </div>
                            <div style={cardBodyStyle}>
                                <p style={cardDescriptionStyle}>{card.description}</p>
                                <div style={{
                                    marginTop: '1rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <span style={{
                                        color: '#E8D4B8',
                                        fontWeight: '600',
                                        fontSize: '0.9rem'
                                    }}>
                                        {/* {card.component === "AddCategory" ? "Click to add category →" : "Click to open →"} */}
                                    </span>
                                    <div style={{
                                        width: '30px',
                                        height: '30px',
                                        borderRadius: '50%',
                                        background: 'rgba(255, 255, 255, 0.15)',
                                        border: '2px solid rgba(255, 255, 255, 0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#E8D4B8',
                                        fontSize: '0.9rem',
                                        fontWeight: '700'
                                    }}>
                                        {card.id}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;