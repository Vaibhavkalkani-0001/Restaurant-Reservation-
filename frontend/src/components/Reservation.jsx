import React, { useState } from "react";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import { FaUser, FaCalendarAlt, FaClock, FaEnvelope, FaPhone, FaUsers } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Reservation = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(1);
  const navigate = useNavigate();

  const handleReservation = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:4000/api/v1/reservation/send",
        { firstName, lastName, email, phone, date, time, guests },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      toast.success(data.message);
      setFirstName("");
      setLastName("");
      setPhone("");
      setEmail("");
      setTime("");
      setDate("");
      setGuests(1);
      navigate("/success");
    } catch (error) {
      toast.error(error.response?.data?.message || "Reservation failed");
    }
  };

  return (
    <section className="reservation" id="reservation">
      <div className="container">
        <div className="banner">
          <img src="/reservation.png" alt="res" />
        </div>
        <div className="banner">
          <div className="reservation_form_box modern-reservation-form">
            <h1>Reserve Your Table</h1>
            <p>Book your table easily. For questions, please call us!</p>
            <form autoComplete="off" onSubmit={handleReservation}>
              <div className="input-group">
                <span className="icon"><FaUser /></span>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <label className={firstName ? "filled" : ""}>First Name</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaUser /></span>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                <label className={lastName ? "filled" : ""}>Last Name</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaCalendarAlt /></span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
                <label className={date ? "filled" : ""}>Date</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaClock /></span>
                <input
                  type="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
                <label className={time ? "filled" : ""}>Time</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaUsers /></span>
                <input
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                />
                <label className={guests ? "filled" : ""}>Number of Guests</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaEnvelope /></span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label className={email ? "filled" : ""}>Email</label>
              </div>
              <div className="input-group">
                <span className="icon"><FaPhone /></span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10,}"
                />
                <label className={phone ? "filled" : ""}>Phone</label>
              </div>
              <button type="submit">
                Reserve Now <span><HiOutlineArrowNarrowRight /></span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;
