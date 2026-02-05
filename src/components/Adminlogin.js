import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const [userid, setUserid] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async () => {
        setError("");
        setIsLoading(true);

        try {
            const response = await fetch("http://localhost:2026/get-admin-login");
            const data = await response.json();

            if (
                userid === data.userid &&
                password == data.password
            ) {
                // ✅ Login success
                navigate("/admindashboard");
            } else {
                setError("Invalid userid or password");
            }
        } catch (err) {
            setError("Server error. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") {
            handleLogin();
        }
    };

    return (
        <div style={styles.pageContainer}>
            <div style={styles.backgroundPattern}></div>

            <div style={styles.loginCard}>
                <div style={styles.logoSection}>
                    <div style={styles.bookIcon}>
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="#E8D4B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="#E8D4B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h2 style={styles.title}>Admin Portal</h2>
                    <p style={styles.subtitle}>Sign in to manage your bookstore</p>
                </div>

                <div style={styles.formSection}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>User ID</label>
                        <input
                            type="text"
                            placeholder="Enter your user ID"
                            value={userid}
                            onChange={(e) => setUserid(e.target.value)}
                            onKeyPress={handleKeyPress}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={handleKeyPress}
                            style={styles.input}
                        />
                    </div>

                    {error && (
                        <div style={styles.errorContainer}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={styles.errorIcon}>
                                <circle cx="12" cy="12" r="10" stroke="#EF4444" strokeWidth="2" />
                                <path d="M12 8V12" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                                <circle cx="12" cy="16" r="1" fill="#EF4444" />
                            </svg>
                            <p style={styles.error}>{error}</p>
                        </div>
                    )}

                    <button
                        onClick={handleLogin}
                        disabled={isLoading}
                        style={{
                            ...styles.button,
                            ...(isLoading ? styles.buttonDisabled : {})
                        }}
                    >
                        {isLoading ? "Signing in..." : "Sign In"}
                    </button>
                </div>

                <div style={styles.footer}>
                    <p style={styles.footerText}>
                        Need help? Contact support
                    </p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    pageContainer: {
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        position: "relative",
        padding: "20px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    },
    backgroundPattern: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4A574' fill-opacity='0.03'%3E%3Cpath d='M0 0h80v80H0z'/%3E%3Cpath d='M20 20h40v40H20z'/%3E%3C/g%3E%3C/svg%3E")`,
        opacity: 1
    },
    loginCard: {
        background: "linear-gradient(145deg, #8B6F47 0%, #6B5538 100%)",
        borderRadius: "16px",
        boxShadow: "0 20px 60px rgba(107, 85, 56, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        width: "100%",
        maxWidth: "440px",
        padding: "48px 40px",
        position: "relative",
        zIndex: 1,
        border: "3px solid #A0826D"
    },
    logoSection: {
        textAlign: "center",
        marginBottom: "40px"
    },
    bookIcon: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "80px",
        height: "80px",
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        borderRadius: "50%",
        marginBottom: "20px",
        border: "2px solid rgba(255, 255, 255, 0.2)"
    },
    title: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#FFF8E7",
        margin: "0 0 8px 0",
        textShadow: "2px 2px 4px rgba(0, 0, 0, 0.3)"
    },
    subtitle: {
        fontSize: "15px",
        color: "#E8D4B8",
        margin: 0
    },
    formSection: {
        display: "flex",
        flexDirection: "column",
        gap: "20px"
    },
    inputGroup: {
        display: "flex",
        flexDirection: "column",
        gap: "8px"
    },
    label: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#FFF8E7"
    },
    input: {
        padding: "12px 16px",
        fontSize: "15px",
        border: "2px solid #A0826D",
        borderRadius: "8px",
        outline: "none",
        transition: "all 0.2s ease",
        backgroundColor: "#FFFBF0"
    },
    button: {
        padding: "14px",
        fontSize: "16px",
        fontWeight: "600",
        color: "#5D4A37",
        backgroundColor: "#E8D4B8",
        border: "2px solid #D4A574",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        marginTop: "10px"
    },
    buttonDisabled: {
        backgroundColor: "#C4B5A0",
        cursor: "not-allowed",
        opacity: 0.7
    },
    errorContainer: {
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "12px",
        backgroundColor: "#FEE2E2",
        borderRadius: "8px",
        border: "1px solid #FECACA"
    },
    errorIcon: {
        flexShrink: 0
    },
    error: {
        color: "#DC2626",
        fontSize: "14px",
        margin: 0,
        fontWeight: "500"
    },
    footer: {
        marginTop: "32px",
        textAlign: "center"
    },
    footerText: {
        fontSize: "14px",
        color: "#D4C4B0",
        margin: 0
    }
};

export default AdminLogin;