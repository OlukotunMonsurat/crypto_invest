import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./StartInvestment.css";

function StartInvestment() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    plan: "Starter",
    amount: "",
    txid: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formData,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => setStatus("Message sent successfully!"),
        () => setStatus("Failed to send message, try again.")
      );
  };

  return (
    <section className="start-section">
      <h2>Start Investment</h2>
      <p>Fill the form, copy the BTC wallet, pay, then paste your TXID.</p>

      <div className="start-container">
        <form className="start-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone (optional)"
            value={formData.phone}
            onChange={handleChange}
          />
          <select name="plan" value={formData.plan} onChange={handleChange}>
            <option>Starter</option>
            <option>Growth</option>
            <option>Premium</option>
          </select>
          <input
            type="number"
            name="amount"
            placeholder="Amount (USD)"
            value={formData.amount}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="txid"
            placeholder="Transaction Hash (TXID)"
            value={formData.txid}
            onChange={handleChange}
            required
          />
          <button type="submit">Submit Investment Request</button>
          {status && <p className="status">{status}</p>}
        </form>

        <div className="btc-info">
          <h3>Payment Address (BTC)</h3>
          <p>bc1qdemoaddress8u9k3l9v2x0p47y6z5a3s2d1f0g9h</p>
          <p>
            Send BTC only to this address. Do not use other networks. Copy and
            paste your TXID above.
          </p>
        </div>
      </div>
    </section>
  );
}

export default StartInvestment;