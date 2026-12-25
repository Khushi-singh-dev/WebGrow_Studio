
import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
  query,
  orderBy,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

import { signOut } from "firebase/auth";

import { db } from "../firebase";
import { auth } from "../firebaseAuth";

import {
  LayoutDashboard,
  Users,
  Clock,
  Phone,
  CheckCircle,
  LogOut,
  Mail,
  Copy,
  RefreshCw,
  Trash2,
  Eye,
  Search,
  X,
  ArrowUpRight,
  Inbox
} from "lucide-react";

import "./AdminDashboard.css";
import ClientProjectTracker from "./ClientProjectTracker";

function AdminDashboard() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const [refreshLoading, setRefreshLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch enquiries from Firebase

  const fetchEnquiries = async () => {
    const enquiryQuery = query(
      collection(db, "enquiries"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(enquiryQuery);

    return snapshot.docs.map((item) => ({
      id: item.id,
      ...item.data(),
      status: item.data().status || "Pending"
    }));
  };

  // Initial loading

  useEffect(() => {
    let ignore = false;

    async function loadEnquiries() {
      try {
        const data = await fetchEnquiries();

        if (!ignore) {
          setEnquiries(data);
          setError("");
        }
      } catch (error) {
        console.error("Error fetching enquiries:", error);

        if (!ignore) {
          setError("Unable to load enquiries. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    void loadEnquiries();

    return () => {
      ignore = true;
    };
  }, []);

  // Refresh enquiries

  const handleRefresh = async () => {
    if (refreshLoading) return;

    setRefreshLoading(true);
    setError("");

    try {
      const data = await fetchEnquiries();
      setEnquiries(data);

      // Keep an open modal synchronized with refreshed data.
      setSelectedEnquiry((previous) => {
        if (!previous) return null;

        return data.find((item) => item.id === previous.id) || null;
      });
    } catch (error) {
      console.error("Refresh error:", error);
      setError("Unable to refresh enquiries. Please try again.");
    } finally {
      setRefreshLoading(false);
    }
  };

  // Logout

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      setError("Unable to logout. Please try again.");
    }
  };

  // Update status

  const handleStatusChange = async (enquiryId, newStatus) => {
    if (updatingId !== null) return;

    setUpdatingId(enquiryId);
    setError("");

    try {
      await updateDoc(doc(db, "enquiries", enquiryId), {
        status: newStatus
      });

      setEnquiries((previous) =>
        previous.map((item) =>
          item.id === enquiryId
            ? { ...item, status: newStatus }
            : item
        )
      );

      setSelectedEnquiry((previous) =>
        previous?.id === enquiryId
          ? { ...previous, status: newStatus }
          : previous
      );

    } catch (error) {
      console.error("Status update error:", error);
      setError("Unable to update enquiry status.");
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete enquiry

  const handleDeleteEnquiry = async (enquiryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this enquiry? This action cannot be undone."
    );

    if (!confirmed || deletingId !== null) return;

    setDeletingId(enquiryId);
    setError("");

    try {
      await deleteDoc(doc(db, "enquiries", enquiryId));

      setEnquiries((previous) =>
        previous.filter((item) => item.id !== enquiryId)
      );

      setSelectedEnquiry((previous) =>
        previous?.id === enquiryId ? null : previous
      );

    } catch (error) {
      console.error("Delete error:", error);
      setError("Unable to delete enquiry. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  // Copy email

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      alert("Client email copied successfully!");
    } catch (error) {
      console.error("Copy email error:", error);
      setError("Unable to copy email.");
    }
  };

  // Open the client's email address in the user's configured mail app

  const handleReplyEmail = (enquiry) => {
    setError("");

    const email = enquiry?.email?.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "");

    if (!isValidEmail) {
      setError("This enquiry does not include a valid email address.");
      return;
    }

    const name = enquiry.name?.trim() || "there";
    const service = enquiry.service?.trim() || "your project";
    const subject = encodeURIComponent(
      "Regarding Your Project Enquiry - WebGrow Studio"
    );
    const body = encodeURIComponent(
      `Hello ${name},

Thank you for contacting WebGrow Studio.

WebGrow Studio has received your enquiry regarding ${service}.

WebGrow Studio is available to discuss your project further.

Best regards,
WebGrow Studio`
    );

    const gmailLink =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent(email)}` +
      `&su=${subject}` +
      `&body=${body}`;

    const replyLink = document.createElement("a");
    replyLink.href = gmailLink;
    replyLink.target = "_blank";
    replyLink.rel = "noopener noreferrer";
    document.body.appendChild(replyLink);
    replyLink.click();
    replyLink.remove();
  };

  // Date formatting

  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) {
      return "Date unavailable";
    }

    return timestamp.toDate().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short"
    });
  };

  // Search and filter

  const filteredEnquiries = enquiries.filter((item) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      item.name?.toLowerCase().includes(search) ||
      item.email?.toLowerCase().includes(search) ||
      item.company?.toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Dashboard statistics

  const totalEnquiries = enquiries.length;

  const pendingCount = enquiries.filter(
    (item) => item.status === "Pending"
  ).length;

  const contactedCount = enquiries.filter(
    (item) => item.status === "Contacted"
  ).length;

  const completedCount = enquiries.filter(
    (item) => item.status === "Completed"
  ).length;

  return (
    <div className="admin-dashboard">

      {/* HEADER */}

      <header className="dashboard-header">

        <a href="#dashboard" className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <LayoutDashboard size={22} />
          </div>

          <div>
            <h2>WebGrow Studio</h2>
            <span>ADMIN PANEL</span>
          </div>
        </a>

        <button
          type="button"
          className="dashboard-logout"
          onClick={() => {
            void handleLogout();
          }}
        >
          <LogOut size={17} />
          Logout
        </button>

      </header>

      <main className="dashboard-content" id="dashboard">

        {/* PAGE INTRO */}

        <div className="dashboard-welcome">

          <div>
            <span className="dashboard-eyebrow">
              WORKSPACE OVERVIEW
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Manage enquiries and track client projects.
            </p>
          </div>

          <div className="dashboard-date">
            <span>YOUR WORKSPACE</span>
            <strong>WebGrow Studio</strong>
          </div>

        </div>

        {/* STATISTICS */}

        <div className="dashboard-stats">

          <div className="dashboard-card total-card">
            <div className="stat-top">
              <span>Total Enquiries</span>
              <div className="stat-icon blue">
                <Users size={21} />
              </div>
            </div>

            <h3>{totalEnquiries}</h3>
            <p>All client requests</p>
          </div>

          <div className="dashboard-card pending-card">
            <div className="stat-top">
              <span>Pending</span>
              <div className="stat-icon orange">
                <Clock size={21} />
              </div>
            </div>

            <h3>{pendingCount}</h3>
            <p>Awaiting response</p>
          </div>

          <div className="dashboard-card contacted-card">
            <div className="stat-top">
              <span>Contacted</span>
              <div className="stat-icon purple">
                <Phone size={21} />
              </div>
            </div>

            <h3>{contactedCount}</h3>
            <p>Enquiries contacted</p>
          </div>

          <div className="dashboard-card completed-card">
            <div className="stat-top">
              <span>Completed</span>
              <div className="stat-icon green">
                <CheckCircle size={21} />
              </div>
            </div>

            <h3>{completedCount}</h3>
            <p>Completed enquiries</p>
          </div>

        </div>

        {/* ENQUIRIES SECTION */}

        <section className="enquiries-section">

          <div className="enquiries-header">

            <div>
              <span className="dashboard-eyebrow">
                CLIENT MANAGEMENT
              </span>

              <h2>Recent Enquiries</h2>

              <p>
                Review and manage incoming project requests.
              </p>
            </div>

            <button
              type="button"
              className="refresh-btn"
              onClick={() => {
                void handleRefresh();
              }}
              disabled={refreshLoading || loading}
            >
              <RefreshCw
                size={17}
                className={refreshLoading ? "spin" : ""}
              />

              {refreshLoading ? "Refreshing..." : "Refresh"}
            </button>

          </div>

          {/* SEARCH AND FILTER */}

          <div className="enquiry-filters">

            <div className="search-box">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search name, email or company..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter enquiries by status"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Contacted">Contacted</option>
              <option value="Completed">Completed</option>
            </select>

            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
            >
              Clear Filters
            </button>

          </div>

          {/* ERROR */}

          {error && (
            <div className="admin-error" role="alert">
              {error}
            </div>
          )}

          {/* LOADING */}

          {loading && (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading your enquiries...</p>
            </div>
          )}

          {/* EMPTY */}

          {!loading && enquiries.length === 0 && (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Inbox size={32} />
              </div>

              <h3>No Enquiries Yet</h3>

              <p>
                New client enquiries will appear here.
              </p>
            </div>
          )}

          {!loading &&
            enquiries.length > 0 &&
            filteredEnquiries.length === 0 && (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Search size={30} />
                </div>

                <h3>No Matching Enquiries</h3>

                <p>
                  Try changing your search or filters.
                </p>
              </div>
            )}

          {/* ENQUIRY CARDS */}

          {!loading && filteredEnquiries.length > 0 && (
            <div className="enquiry-list">

              {filteredEnquiries.map((item) => (

                <article className="enquiry-card" key={item.id}>

                  <div className="enquiry-card-top">

                    <div className="client-avatar">
                      {item.name?.charAt(0)?.toUpperCase() || "C"}
                    </div>

                    <div className="client-info">
                      <h3>{item.name}</h3>
                      <p>{item.email}</p>
                    </div>

                    <span
                      className={`status-badge ${item.status.toLowerCase()}`}
                    >
                      {item.status}
                    </span>

                  </div>

                  <div className="enquiry-card-details">

                    <p>
                      <span>Company</span>
                      <strong>
                        {item.company || "Not provided"}
                      </strong>
                    </p>

                    <p>
                      <span>Service</span>
                      <strong>{item.service || "Not specified"}</strong>
                    </p>

                    <p>
                      <span>Received</span>
                      <strong>{formatDate(item.createdAt)}</strong>
                    </p>

                  </div>

                  <div className="enquiry-card-actions">

                    <select
                      value={item.status}
                      aria-label={`Change status for ${item.name}`}
                      disabled={updatingId !== null}
                      onChange={(event) => {
                        void handleStatusChange(
                          item.id,
                          event.target.value
                        );
                      }}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button
                      type="button"
                      className="view-details-btn"
                      onClick={() => setSelectedEnquiry(item)}
                    >
                      <Eye size={16} />
                      Details
                    </button>

                    <button
                      type="button"
                      className="delete-enquiry-btn"
                      title="Delete enquiry"
                      aria-label={`Delete enquiry from ${item.name}`}
                      disabled={deletingId !== null}
                      onClick={() => {
                        void handleDeleteEnquiry(item.id);
                      }}
                    >
                      {deletingId === item.id ? (
                        "..."
                      ) : (
                        <Trash2 size={17} />
                      )}
                    </button>

                  </div>

                  {updatingId === item.id && (
                    <span className="saving-status">
                      Saving status...
                    </span>
                  )}

                </article>

              ))}

            </div>
          )}

        </section>

        <ClientProjectTracker />

      </main>

      {/* ENQUIRY DETAILS MODAL */}

      {selectedEnquiry && (

        <div
          className="enquiry-modal-overlay"
          onClick={() => setSelectedEnquiry(null)}
        >

          <div
            className="enquiry-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="enquiry-modal-header">

              <div>
                <span>CLIENT ENQUIRY</span>
                <h2 id="enquiry-modal-title">
                  Enquiry Details
                </h2>
              </div>

              <button
                type="button"
                className="close-modal"
                onClick={() => setSelectedEnquiry(null)}
                aria-label="Close modal"
              >
                <X size={21} />
              </button>

            </div>

            <div className="enquiry-modal-body">

              <div className="modal-client-heading">
                <div className="client-avatar modal-avatar">
                  {selectedEnquiry.name?.charAt(0)?.toUpperCase() || "C"}
                </div>

                <div>
                  <h3>{selectedEnquiry.name}</h3>
                  <span>{selectedEnquiry.email}</span>
                </div>
              </div>

              <div className="modal-details-grid">

                <div>
                  <span>Company</span>
                  <strong>
                    {selectedEnquiry.company || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Requested Service</span>
                  <strong>
                    {selectedEnquiry.service || "Not specified"}
                  </strong>
                </div>

                <div>
                  <span>Status</span>
                  <strong>
                    {selectedEnquiry.status || "Pending"}
                  </strong>
                </div>

                <div>
                  <span>Received</span>
                  <strong>
                    {formatDate(selectedEnquiry.createdAt)}
                  </strong>
                </div>

              </div>

              <div className="modal-message">
                <span>CLIENT MESSAGE</span>
                <p>
                  {selectedEnquiry.message || "No message provided."}
                </p>
              </div>

              <div className="modal-email-actions">


                <button
                  type="button"
                  className="reply-email-btn"
                  disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(selectedEnquiry.email?.trim() || "")}
                  onClick={(event) => {
                    event.stopPropagation();
                    handleReplyEmail(selectedEnquiry);
                  }}
                >
                  <Mail size={17} />
                  Reply via Email
                  <ArrowUpRight size={15} />
                </button>


                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={() => {
                    void handleCopyEmail(selectedEnquiry.email);
                  }}
                >
                  <Copy size={17} />
                  Copy Email
                </button>

              </div>

            </div>

            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedEnquiry(null)}
            >
              Close Details
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminDashboard;
