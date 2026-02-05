// CustomerManagement.js - Display all help desk requests from users
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, Eye, Trash2, CheckCircle, Clock, AlertCircle, Download, X, Check, XCircle } from 'lucide-react';

const CustomerManagement = () => {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterPriority, setFilterPriority] = useState('all');
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertType, setAlertType] = useState('');

    // API Base URL
    const API_BASE_URL = 'http://localhost:2026';

    // Fetch all help desk requests
    const fetchRequests = async () => {
        try {
            setLoading(true);
            const response = await fetch(`${API_BASE_URL}/api/helpdesk`);

            if (!response.ok) {
                throw new Error('Failed to fetch help desk requests');
            }

            const data = await response.json();
            setRequests(data);
            setError(null);
        } catch (err) {
            setError(err.message);
            showPopupAlert(err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const showPopupAlert = (message, type = 'info') => {
        setAlertMessage(message);
        setAlertType(type);
        setShowAlert(true);

        setTimeout(() => {
            setShowAlert(false);
        }, 5000);
    };

    // View request details with image
    const handleViewRequest = async (requestId) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/helpdesk/${requestId}`);

            if (!response.ok) {
                throw new Error('Failed to fetch request details');
            }

            const data = await response.json();
            setSelectedRequest(data);
            setShowModal(true);
        } catch (err) {
            showPopupAlert(err.message, 'error');
        }
    };

    // Resolve request - ONLY works if status is "resolved"
    const handleResolveRequest = async (requestId) => {
        // Find the request
        const request = requests.find(req => req.id === requestId);

        // Check if status is "resolved"
        if (request.status !== 'resolved') {
            showPopupAlert('Cannot resolve request. Status must be updated to "Resolved" first.', 'error');
            return;
        }

        // Check if already resolved
        if (request.resolved === true) {
            showPopupAlert('This request has already been resolved.', 'info');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/helpdesk/${requestId}/resolve`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    resolved: true
                })
            });

            if (!response.ok) {
                throw new Error('Failed to resolve request');
            }

            showPopupAlert('Request marked as resolved successfully', 'success');
            fetchRequests(); // Refresh the list
        } catch (err) {
            showPopupAlert(err.message, 'error');
        }
    };

    // Reject request
    const handleRejectRequest = async (requestId) => {
        const request = requests.find(req => req.id === requestId);

        // Check if already rejected
        if (request.rejected === true) {
            showPopupAlert('This request has already been rejected.', 'info');
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/helpdesk/${requestId}/reject`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    rejected: true
                })
            });

            if (!response.ok) {
                throw new Error('Failed to reject request');
            }

            showPopupAlert('Request rejected successfully', 'success');
            fetchRequests(); // Refresh the list
        } catch (err) {
            showPopupAlert(err.message, 'error');
        }
    };

    // Update request status
    const handleUpdateStatus = async (requestId, newStatus, newPriority) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/helpdesk/${requestId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    status: newStatus,
                    priority: newPriority
                })
            });

            if (!response.ok) {
                throw new Error('Failed to update request');
            }

            showPopupAlert(`Request status updated to ${newStatus} successfully`, 'success');
            fetchRequests(); // Refresh the list
            setShowModal(false);
        } catch (err) {
            showPopupAlert(err.message, 'error');
        }
    };

    // Delete request
    const handleDeleteRequest = async (requestId) => {
        if (!window.confirm('Are you sure you want to delete this request?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/helpdesk/${requestId}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete request');
            }

            showPopupAlert('Request deleted successfully', 'success');
            fetchRequests(); // Refresh the list
            setShowModal(false);
        } catch (err) {
            showPopupAlert(err.message, 'error');
        }
    };

    // Download image
    const handleDownloadImage = (base64Data, mimeType, fileName) => {
        const link = document.createElement('a');
        link.href = `data:${mimeType};base64,${base64Data}`;
        link.download = fileName || 'screenshot.png';
        link.click();
    };

    // View image in new tab
    const handleViewImageInNewTab = (base64Data, mimeType) => {
        const dataUrl = `data:${mimeType};base64,${base64Data}`;
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Screenshot Preview</title>
                    <style>
                        body {
                            margin: 0;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            min-height: 100vh;
                            background: #f0f0f0;
                        }
                        img {
                            max-width: 100%;
                            max-height: 100vh;
                            object-fit: contain;
                        }
                    </style>
                </head>
                <body>
                    <img src="${dataUrl}" alt="Screenshot" />
                </body>
            </html>
        `);
            newWindow.document.close();
        } else {
            showPopupAlert('Please allow popups to view image in new tab', 'error');
        }
    };

    // Filter and sort requests (oldest first)
    const filteredRequests = requests
        .filter(request => {
            const matchesSearch =
                request.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                request.ticketId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                request.phone.includes(searchTerm) ||
                (request.email && request.email.toLowerCase().includes(searchTerm.toLowerCase()));

            const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
            const matchesPriority = filterPriority === 'all' || request.priority === filterPriority;

            return matchesSearch && matchesStatus && matchesPriority;
        })
        .sort((a, b) => {
            // Sort by oldest first
            const timeA = a.createdAt?._seconds || a.createdAt?.seconds || new Date(a.createdAt).getTime() / 1000;
            const timeB = b.createdAt?._seconds || b.createdAt?.seconds || new Date(b.createdAt).getTime() / 1000;
            return timeA - timeB; // Ascending order (oldest first)
        });

    // Get status badge style
    const getStatusBadge = (status) => {
        const styles = {
            pending: { bg: '#FFF3CD', color: '#856404', text: 'Pending' },
            'in-progress': { bg: '#CCE5FF', color: '#004085', text: 'In Progress' },
            resolved: { bg: '#D4EDDA', color: '#155724', text: 'Resolved' }
        };
        return styles[status] || styles.pending;
    };

    // Get priority badge style
    const getPriorityBadge = (priority) => {
        const styles = {
            low: { bg: '#D4EDDA', color: '#155724', text: 'Low' },
            normal: { bg: '#CCE5FF', color: '#004085', text: 'Normal' },
            high: { bg: '#FFF3CD', color: '#856404', text: 'High' },
            urgent: { bg: '#F8D7DA', color: '#721C24', text: 'Urgent' }
        };
        return styles[priority] || styles.normal;
    };

    // Format date
    const formatDate = (timestamp) => {
        if (!timestamp) return 'N/A';

        let date;
        if (timestamp._seconds) {
            // Firestore Timestamp
            date = new Date(timestamp._seconds * 1000);
        } else if (timestamp.seconds) {
            date = new Date(timestamp.seconds * 1000);
        } else {
            date = new Date(timestamp);
        }

        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Check if resolve button should be enabled
    const canResolveRequest = (request) => {
        // Only enable if status is "resolved" and not already resolved
        return request.status === 'resolved' && request.resolved !== true;
    };

    // Check if reject button should be enabled
    const canRejectRequest = (request) => {
        // Only enable if not already rejected
        return request.rejected !== true;
    };

    return (
        <>
            <style jsx>{`
                .customer-management-container {
                    min-height: 100vh;
                    background: linear-gradient(135deg, #E8D5C4 0%, #F5E6D3 100%);
                    padding: 2rem;
                }

                .header {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #6B3410 100%);
                    padding: 1.5rem 2rem;
                    border-radius: 1rem;
                    margin-bottom: 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.3);
                }

                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }

                .back-button {
                    background: rgba(255, 255, 255, 0.2);
                    border: 2px solid rgba(255, 255, 255, 0.3);
                    color: #FFF8DC;
                    padding: 0.5rem 1rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                    font-weight: 600;
                }

                .back-button:hover {
                    background: rgba(255, 255, 255, 0.3);
                    transform: translateX(-3px);
                }

                .header-title {
                    color: #FFF8DC;
                    margin: 0;
                    font-size: 1.8rem;
                    font-weight: 700;
                }

                .header-subtitle {
                    color: #F4A460;
                    margin: 0;
                    font-size: 0.9rem;
                }

                .stats-container {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 1rem;
                    margin-bottom: 2rem;
                }

                .stat-card {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 0.75rem;
                    border: 2px solid #D2B48C;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }

                .stat-value {
                    font-size: 2rem;
                    font-weight: 700;
                    color: #8B4513;
                    margin: 0;
                }

                .stat-label {
                    color: #6B5538;
                    font-size: 0.9rem;
                    margin: 0.5rem 0 0 0;
                }

                .filters-container {
                    background: white;
                    padding: 1.5rem;
                    border-radius: 0.75rem;
                    margin-bottom: 2rem;
                    border: 2px solid #D2B48C;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                }

                .filters-row {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr;
                    gap: 1rem;
                    align-items: end;
                }

                .filter-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .filter-label {
                    color: #5D4037;
                    font-size: 0.875rem;
                    font-weight: 600;
                }

                .search-input, .filter-select {
                    padding: 0.75rem;
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    font-size: 0.875rem;
                    background: #FFFAF0;
                    color: #5D4037;
                    transition: all 0.3s;
                }

                .search-input:focus, .filter-select:focus {
                    outline: none;
                    border-color: #8B4513;
                    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
                }

                .requests-table-container {
                    background: white;
                    border-radius: 0.75rem;
                    border: 2px solid #D2B48C;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                    overflow: hidden;
                }

                .table-wrapper {
                    overflow-x: auto;
                }

                .requests-table {
                    width: 100%;
                    border-collapse: collapse;
                }

                .requests-table thead {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                }

                .requests-table th {
                    padding: 1rem;
                    text-align: left;
                    color: #FFF8DC;
                    font-weight: 600;
                    font-size: 0.875rem;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .requests-table td {
                    padding: 1rem;
                    border-bottom: 1px solid #E8D5C4;
                    color: #5D4037;
                    font-size: 0.875rem;
                }

                .requests-table tbody tr:hover {
                    background: #FFFAF0;
                }

                .requests-table tbody tr:last-child td {
                    border-bottom: none;
                }

                .status-badge, .priority-badge {
                    display: inline-block;
                    padding: 0.25rem 0.75rem;
                    border-radius: 1rem;
                    font-size: 0.75rem;
                    font-weight: 600;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                }

                .action-buttons {
                    display: flex;
                    gap: 0.5rem;
                    flex-wrap: wrap;
                }

                .action-btn {
                    padding: 0.5rem;
                    border: none;
                    border-radius: 0.375rem;
                    cursor: pointer;
                    transition: all 0.3s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .view-btn {
                    background: #4CAF50;
                    color: white;
                }

                .view-btn:hover {
                    background: #45a049;
                    transform: scale(1.1);
                }

                .resolve-btn {
                    background: #2196F3;
                    color: white;
                }

                .resolve-btn:hover {
                    background: #0b7dda;
                    transform: scale(1.1);
                }

                .resolve-btn:disabled {
                    background: #ccc;
                    cursor: not-allowed;
                    transform: none;
                }

                .resolve-btn.enabled {
                    background: #2196F3;
                    cursor: pointer;
                }

                .resolve-btn.enabled:hover {
                    background: #0b7dda;
                    transform: scale(1.1);
                }

                .reject-btn {
                    background: #FF9800;
                    color: white;
                }

                .reject-btn:hover {
                    background: #e68900;
                    transform: scale(1.1);
                }

                .reject-btn:disabled {
                    background: #ccc;
                    cursor: not-allowed;
                    transform: none;
                }

                .reject-btn.enabled {
                    background: #FF9800;
                    cursor: pointer;
                }

                .reject-btn.enabled:hover {
                    background: #e68900;
                    transform: scale(1.1);
                }

                .delete-btn {
                    background: #f44336;
                    color: white;
                }

                .delete-btn:hover {
                    background: #da190b;
                    transform: scale(1.1);
                }

                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.7);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    padding: 1rem;
                }

                .modal-content {
                    background: white;
                    border-radius: 1rem;
                    max-width: 800px;
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
                    border: 3px solid #C19A6B;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                }

                .modal-header {
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    padding: 1.5rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .modal-title {
                    color: #FFF8DC;
                    margin: 0;
                    font-size: 1.5rem;
                    font-weight: 700;
                }

                .close-btn {
                    background: transparent;
                    border: none;
                    color: #FFF8DC;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 0.5rem;
                    transition: all 0.3s;
                }

                .close-btn:hover {
                    background: rgba(255, 255, 255, 0.2);
                }

                .modal-body {
                    padding: 2rem;
                }

                .detail-section {
                    margin-bottom: 2rem;
                }

                .detail-section:last-child {
                    margin-bottom: 0;
                }

                .section-title {
                    color: #8B4513;
                    font-size: 1.1rem;
                    font-weight: 600;
                    margin-bottom: 1rem;
                    padding-bottom: 0.5rem;
                    border-bottom: 2px solid #D2B48C;
                }

                .detail-grid {
                    display: grid;
                    grid-template-columns: 150px 1fr;
                    gap: 1rem;
                    margin-bottom: 0.75rem;
                }

                .detail-label {
                    color: #6B5538;
                    font-weight: 600;
                }

                .detail-value {
                    color: #5D4037;
                }

                .concern-box {
                    background: #FFFAF0;
                    padding: 1rem;
                    border-radius: 0.5rem;
                    border: 1px solid #D2B48C;
                    color: #5D4037;
                    line-height: 1.6;
                    white-space: pre-wrap;
                }

                .image-container {
                    text-align: center;
                    margin-top: 1rem;
                }

                .screenshot-image {
                    max-width: 100%;
                    border-radius: 0.5rem;
                    border: 2px solid #D2B48C;
                    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
                }

                .download-image-btn {
                    margin-top: 1rem;
                    background: linear-gradient(135deg, #8B4513 0%, #A0522D 100%);
                    color: #FFF8DC;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    font-weight: 600;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    transition: all 0.3s;
                }

                .download-image-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(139, 69, 19, 0.5);
                }

                .status-update-section {
                    background: #F5E6D3;
                    padding: 1.5rem;
                    border-radius: 0.5rem;
                    border: 2px solid #D2B48C;
                }

                .status-controls {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                    margin-bottom: 1rem;
                }

                .control-group {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .control-label {
                    color: #5D4037;
                    font-weight: 600;
                    font-size: 0.875rem;
                }

                .status-select {
                    padding: 0.75rem;
                    border: 2px solid #D2B48C;
                    border-radius: 0.5rem;
                    background: white;
                    color: #5D4037;
                    font-size: 0.875rem;
                }

                .update-btn {
                    background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
                    color: white;
                    border: none;
                    padding: 0.75rem 1.5rem;
                    border-radius: 0.5rem;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 0.5rem;
                }

                .update-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(76, 175, 80, 0.5);
                }

                .alert-popup {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.25rem;
                    border-radius: 0.5rem;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    z-index: 10001;
                    min-width: 300px;
                    max-width: 400px;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    animation: slideInRight 0.3s ease-out;
                }

                .alert-popup.success {
                    background: #D4EDDA;
                    border: 1px solid #C3E6CB;
                    color: #155724;
                }

                .alert-popup.error {
                    background: #F8D7DA;
                    border: 1px solid #F5C6CB;
                    color: #721C24;
                }

                .alert-popup.info {
                    background: #D1ECF1;
                    border: 1px solid #BEE5EB;
                    color: #0C5460;
                }

                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .loading-container {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 400px;
                }

                .loading-spinner {
                    width: 50px;
                    height: 50px;
                    border: 5px solid #E8D5C4;
                    border-top-color: #8B4513;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }

                @keyframes spin {
                    to { transform: rotate(360deg); }
                }

                .no-data {
                    text-align: center;
                    padding: 3rem;
                    color: #6B5538;
                }

                .no-data-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                }

                @media (max-width: 768px) {
                    .filters-row {
                        grid-template-columns: 1fr;
                    }

                    .stats-container {
                        grid-template-columns: 1fr;
                    }

                    .detail-grid {
                        grid-template-columns: 1fr;
                    }

                    .status-controls {
                        grid-template-columns: 1fr;
                    }

                    .table-wrapper {
                        overflow-x: scroll;
                    }

                    .action-buttons {
                        flex-direction: column;
                    }
                }
            `}</style>

            <div className="customer-management-container">
                {/* Alert Popup */}
                {showAlert && (
                    <div className={`alert-popup ${alertType}`}>
                        <span>{alertType === 'success' ? '✅' : alertType === 'error' ? '❌' : 'ℹ️'}</span>
                        <div>{alertMessage}</div>
                    </div>
                )}

                {/* Header */}
                <div className="header">
                    <div className="header-left">
                        <button className="back-button" onClick={() => navigate(-1)}>
                            <ArrowLeft size={20} />
                            Back
                        </button>
                        <div>
                            <h1 className="header-title">Customer Support Requests</h1>
                            <p className="header-subtitle">Manage all help desk tickets (Sorted: Oldest First)</p>
                        </div>
                    </div>
                </div>

                {/* Statistics */}
                <div className="stats-container">
                    <div className="stat-card">
                        <p className="stat-value">{requests.length}</p>
                        <p className="stat-label">Total Requests</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-value">{requests.filter(r => r.status === 'pending').length}</p>
                        <p className="stat-label">Pending</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-value">{requests.filter(r => r.status === 'in-progress').length}</p>
                        <p className="stat-label">In Progress</p>
                    </div>
                    <div className="stat-card">
                        <p className="stat-value">{requests.filter(r => r.status === 'resolved').length}</p>
                        <p className="stat-label">Resolved</p>
                    </div>
                </div>

                {/* Filters */}
                <div className="filters-container">
                    <div className="filters-row">
                        <div className="filter-group">
                            <label className="filter-label">
                                <Search size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Search
                            </label>
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Search by name, ticket ID, phone, or email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="filter-group">
                            <label className="filter-label">
                                <Filter size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                                Status
                            </label>
                            <select
                                className="filter-select"
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                            </select>
                        </div>
                        <div className="filter-group">
                            <label className="filter-label">Priority</label>
                            <select
                                className="filter-select"
                                value={filterPriority}
                                onChange={(e) => setFilterPriority(e.target.value)}
                            >
                                <option value="all">All Priority</option>
                                <option value="low">Low</option>
                                <option value="normal">Normal</option>
                                <option value="high">High</option>
                                <option value="urgent">Urgent</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Requests Table */}
                <div className="requests-table-container">
                    {loading ? (
                        <div className="loading-container">
                            <div className="loading-spinner"></div>
                        </div>
                    ) : filteredRequests.length === 0 ? (
                        <div className="no-data">
                            <div className="no-data-icon">📭</div>
                            <h3>No requests found</h3>
                            <p>There are no help desk requests matching your criteria.</p>
                        </div>
                    ) : (
                        <div className="table-wrapper">
                            <table className="requests-table">
                                <thead>
                                    <tr>
                                        <th>Ticket ID</th>
                                        <th>Customer Name</th>
                                        <th>Contact</th>
                                        <th>Status</th>
                                        <th>Priority</th>
                                        <th>Has Image</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredRequests.map((request) => {
                                        const statusStyle = getStatusBadge(request.status);
                                        const priorityStyle = getPriorityBadge(request.priority);
                                        const canResolve = canResolveRequest(request);
                                        const canReject = canRejectRequest(request);

                                        return (
                                            <tr key={request.id}>
                                                <td>
                                                    <strong>{request.ticketId}</strong>
                                                </td>
                                                <td>{request.userName}</td>
                                                <td>
                                                    <div>{request.phone}</div>
                                                    {request.email && (
                                                        <div style={{ fontSize: '0.75rem', color: '#8B6914' }}>
                                                            {request.email}
                                                        </div>
                                                    )}
                                                </td>
                                                <td>
                                                    <span
                                                        className="status-badge"
                                                        style={{
                                                            background: statusStyle.bg,
                                                            color: statusStyle.color
                                                        }}
                                                    >
                                                        {statusStyle.text}
                                                    </span>
                                                    {request.resolved && <div style={{ fontSize: '0.7rem', color: '#2196F3', marginTop: '0.25rem' }}>✓ Resolved</div>}
                                                    {request.rejected && <div style={{ fontSize: '0.7rem', color: '#FF9800', marginTop: '0.25rem' }}>✗ Rejected</div>}
                                                </td>
                                                <td>
                                                    <span
                                                        className="priority-badge"
                                                        style={{
                                                            background: priorityStyle.bg,
                                                            color: priorityStyle.color
                                                        }}
                                                    >
                                                        {priorityStyle.text}
                                                    </span>
                                                </td>
                                                <td>
                                                    {request.hasScreenshot ? '✅' : '❌'}
                                                </td>
                                                <td>{formatDate(request.createdAt)}</td>
                                                <td>
                                                    <div className="action-buttons">
                                                        <button
                                                            className="action-btn view-btn"
                                                            onClick={() => handleViewRequest(request.id)}
                                                            title="View Details"
                                                        >
                                                            <Eye size={16} />
                                                        </button>
                                                        <button
                                                            className={`action-btn ${canResolve ? 'resolve-btn enabled' : 'resolve-btn'}`}
                                                            onClick={() => canResolve ? handleResolveRequest(request.id) : null}
                                                            title={canResolve ? "Mark as Resolved" : "Update status to 'Resolved' first"}
                                                            disabled={!canResolve}
                                                        >
                                                            <Check size={16} />
                                                        </button>
                                                        <button
                                                            className={`action-btn ${canReject ? 'reject-btn enabled' : 'reject-btn'}`}
                                                            onClick={() => canReject ? handleRejectRequest(request.id) : null}
                                                            title="Reject Request"
                                                            disabled={!canReject}
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                        <button
                                                            className="action-btn delete-btn"
                                                            onClick={() => handleDeleteRequest(request.id)}
                                                            title="Delete Request"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Modal for viewing request details */}
                {showModal && selectedRequest && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2 className="modal-title">Request Details</h2>
                                <button className="close-btn" onClick={() => setShowModal(false)}>
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="modal-body">
                                {/* Customer Information */}
                                <div className="detail-section">
                                    <h3 className="section-title">Customer Information</h3>
                                    <div className="detail-grid">
                                        <span className="detail-label">Ticket ID:</span>
                                        <span className="detail-value"><strong>{selectedRequest.ticketId}</strong></span>
                                    </div>
                                    <div className="detail-grid">
                                        <span className="detail-label">Name:</span>
                                        <span className="detail-value">{selectedRequest.userName}</span>
                                    </div>
                                    <div className="detail-grid">
                                        <span className="detail-label">Phone:</span>
                                        <span className="detail-value">{selectedRequest.phone}</span>
                                    </div>
                                    {selectedRequest.email && (
                                        <div className="detail-grid">
                                            <span className="detail-label">Email:</span>
                                            <span className="detail-value">{selectedRequest.email}</span>
                                        </div>
                                    )}
                                    <div className="detail-grid">
                                        <span className="detail-label">Submitted:</span>
                                        <span className="detail-value">{formatDate(selectedRequest.createdAt)}</span>
                                    </div>
                                    <div className="detail-grid">
                                        <span className="detail-label">Resolved:</span>
                                        <span className="detail-value">{selectedRequest.resolved ? '✅ Yes' : '❌ No'}</span>
                                    </div>
                                    <div className="detail-grid">
                                        <span className="detail-label">Rejected:</span>
                                        <span className="detail-value">{selectedRequest.rejected ? '✅ Yes' : '❌ No'}</span>
                                    </div>
                                </div>

                                {/* Concern Description */}
                                <div className="detail-section">
                                    <h3 className="section-title">Concern Description</h3>
                                    <div className="concern-box">
                                        {selectedRequest.concern}
                                    </div>
                                </div>

                                {/* Screenshot */}
                                {selectedRequest.screenshotBase64 && (
                                    <div className="detail-section">
                                        <h3 className="section-title">Screenshot</h3>
                                        <div className="image-container">
                                            <img
                                                src={`data:${selectedRequest.screenshotMimeType};base64,${selectedRequest.screenshotBase64}`}
                                                alt="Screenshot"
                                                className="screenshot-image"
                                            />
                                            <br />
                                            <div style={{
                                                display: 'flex',
                                                gap: '1rem',
                                                justifyContent: 'center',
                                                marginTop: '1rem',
                                                flexWrap: 'wrap'
                                            }}>
                                                <button
                                                    className="download-image-btn"
                                                    onClick={() => handleDownloadImage(
                                                        selectedRequest.screenshotBase64,
                                                        selectedRequest.screenshotMimeType,
                                                        selectedRequest.screenshotFileName
                                                    )}
                                                >
                                                    <Download size={16} />
                                                    Download Image
                                                </button>
                                                <button
                                                    className="download-image-btn"
                                                    style={{
                                                        background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)'
                                                    }}
                                                    onClick={() => handleViewImageInNewTab(
                                                        selectedRequest.screenshotBase64,
                                                        selectedRequest.screenshotMimeType
                                                    )}
                                                >
                                                    <Eye size={16} />
                                                    View in New Tab
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Status Update */}
                                <div className="detail-section">
                                    <h3 className="section-title">Update Status</h3>
                                    <div className="status-update-section">
                                        <div className="status-controls">
                                            <div className="control-group">
                                                <label className="control-label">Status</label>
                                                <select
                                                    className="status-select"
                                                    defaultValue={selectedRequest.status}
                                                    id="status-select"
                                                >
                                                    <option value="pending">Pending</option>
                                                    <option value="in-progress">In Progress</option>
                                                    <option value="resolved">Resolved</option>
                                                </select>
                                            </div>
                                            <div className="control-group">
                                                <label className="control-label">Priority</label>
                                                <select
                                                    className="status-select"
                                                    defaultValue={selectedRequest.priority}
                                                    id="priority-select"
                                                >
                                                    <option value="low">Low</option>
                                                    <option value="normal">Normal</option>
                                                    <option value="high">High</option>
                                                    <option value="urgent">Urgent</option>
                                                </select>
                                            </div>
                                        </div>
                                        <button
                                            className="update-btn"
                                            onClick={() => {
                                                const newStatus = document.getElementById('status-select').value;
                                                const newPriority = document.getElementById('priority-select').value;
                                                handleUpdateStatus(selectedRequest.id, newStatus, newPriority);
                                            }}
                                        >
                                            <CheckCircle size={16} />
                                            Update Status
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default CustomerManagement;