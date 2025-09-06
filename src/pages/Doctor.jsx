import { useState } from "react";
import DoctorCard from "../components/DoctorCard";
import { doctorsData } from "../data/data.js";

export default function Doctor() {
  const [search, setSearch] = useState("");
  const [showDialog, setShowDialog] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState(""); // 👈 should be string, not []

  const [formData, setFormData] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    patientDate: "",
  });

  const specialties = [...new Set(doctorsData.map((doctor) => doctor.specialty))];

  const filteredDoctors = doctorsData.filter((doctor) => {
    const nameMatch = doctor.name.toLowerCase().includes(search.toLowerCase());
    const specialtyMatch = doctor.specialty.toLowerCase().includes(search.toLowerCase());

    const matchesSearch = nameMatch || specialtyMatch;
    const matchesDropdown = selectedSpecialty ? doctor.specialty === selectedSpecialty : true;

    return matchesSearch && matchesDropdown;
  });

  const openBookingDialog = (doctorName) => {
    setSelectedDoctor(doctorName);
    setFormData({
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      patientDate: "",
    });
    setShowDialog(true);
  };

  const closeBookingDialog = () => {
    setShowDialog(false);
    setSelectedDoctor(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booked successfully!");
    closeBookingDialog();
  };

  return (
    <main className="main-content doctors-page">
      <section className="doctors">
        <div className="doctors-container">
          <h2>Our Doctors</h2>
          <p className="doctors-subtitle">
            Find and book appointments with our trusted specialists.
          </p>

          <div className="doctor-search" style={{ display: "flex", gap: "1rem" }}>
            <input
              type="text"
              placeholder="Search by name or specialty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              style={{
                width: "150px",
                padding: "0.5rem",
                borderRadius: "5px",
                background: "#ddd",
                color: "#333",
              }}
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              <option value="">All Specialties</option>
              {specialties.map((specialty, index) => (
                <option key={index} value={specialty}>
                  {specialty}
                </option>
              ))}
            </select>
          </div>

          <div className="doctors-grid">
            {filteredDoctors.map((doc) => (
              <DoctorCard
                key={doc.name}
                doctor={doc}
                onBook={openBookingDialog}
              />
            ))}
          </div>
        </div>
      </section>

      {showDialog && (
        <div id="bookingDialog" style={{ display: "flex" }}>
          <div className="dialogContent">
            <h2>Booking Appointment</h2>
            <p>
              Doctor: <span id="bookingDoctorName">{selectedDoctor}</span>
            </p>
            <form id="bookingDialogForm" onSubmit={handleSubmit}>
              <label htmlFor="patientName">Patient Name:</label>
              <input
                type="text"
                id="patientName"
                name="patientName"
                required
                value={formData.patientName}
                placeholder="Patient Name"
                onChange={(e) =>
                  setFormData({ ...formData, patientName: e.target.value })
                }
              />

              <label htmlFor="patientEmail">Email:</label>
              <input
                type="email"
                id="patientEmail"
                name="patientEmail"
                required
                placeholder="Patient Email"
                value={formData.patientEmail}
                onChange={(e) =>
                  setFormData({ ...formData, patientEmail: e.target.value })
                }
              />

              <label htmlFor="patientPhone">Phone:</label>
              <input
                type="tel"
                id="patientPhone"
                name="patientPhone"
                required
                placeholder="Patient Phone"
                value={formData.patientPhone}
                onChange={(e) =>
                  setFormData({ ...formData, patientPhone: e.target.value })
                }
              />

              <label htmlFor="patientDate">Preferred Date:</label>
              <input
                type="date"
                id="patientDate"
                name="patientDate"
                required
                value={formData.patientDate}
                onChange={(e) =>
                  setFormData({ ...formData, patientDate: e.target.value })
                }
              />

              <div className="dialogActions">
                <button type="submit" className="submitBtn">
                  Book
                </button>
                <button
                  type="button"
                  id="closeBookingDialog"
                  className="cancelBtn"
                  onClick={closeBookingDialog}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
