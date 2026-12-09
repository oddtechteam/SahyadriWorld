// src/components/FeeSection.tsx
"use client";

import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

/* ================= CONFIG ================= */
const API_BASE_URL = "https://api.sahyadriworldschool.com/api/v1";

/* ================= TYPES ================= */
type PaymentStatus = "idle" | "processing" | "success" | "failed";

interface FeeFormData {
  applicationId: string;
  studentName: string;
  feeType: "MONTHLY" | "TERM" | "ANNUAL" | "OTHER";
  month: string;
  amount: string;
}

/* ================= COMPONENT ================= */
const FeeSection: React.FC = () => {
  const [formData, setFormData] = useState<FeeFormData>({
    applicationId: "",
    studentName: "",
    feeType: "MONTHLY",
    month: "",
    amount: "",
  });

  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("idle");
  const [paymentId, setPaymentId] = useState<string>("");

  /* ================= HANDLERS ================= */

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.applicationId.trim()) {
      Swal.fire("Error", "Application ID is required", "error");
      return false;
    }
    if (!formData.studentName.trim()) {
      Swal.fire("Error", "Student name is required", "error");
      return false;
    }
    if (!formData.amount || Number(formData.amount) <= 0) {
      Swal.fire("Error", "Enter a valid amount", "error");
      return false;
    }
    return true;
  };

  /* ================= PAYMENT ================= */

  const initiateFeePayment = async () => {
    if (!validateForm()) return;

    setLoading(true);
    setPaymentStatus("processing");

    try {
      const res = await fetch(
        `${API_BASE_URL}/payment/initiate-fee`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            application_id: formData.applicationId,
            student_name: formData.studentName,
            payment_type: formData.feeType,
            month: formData.month,
            amount: Number(formData.amount),
          }),
        }
      );

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        throw new Error(text);
      }

      const result = await res.json();

      if (!result.success) {
        throw new Error(result.message || "Failed to initiate payment");
      }

      // Redirect to PhonePe checkout
      window.location.href = result.checkoutUrl;

    } catch (error: any) {
      setPaymentStatus("failed");
      Swal.fire("Payment Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  /* ================= PAYMENT CALLBACK ================= */

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const payment = params.get("payment");
    const paymentIdParam = params.get("payment_id");
    const error = params.get("error");

    if (payment === "success" && paymentIdParam) {
      setPaymentStatus("success");
      setPaymentId(paymentIdParam);

      Swal.fire({
        title: "Payment Successful",
        text: "Fee payment completed successfully",
        icon: "success",
        confirmButtonColor: "#28a745",
      });

      window.history.replaceState({}, "", window.location.pathname);
    }

    if (payment === "failed") {
      setPaymentStatus("failed");

      Swal.fire({
        title: "Payment Failed",
        text: error || "Fee payment failed. Please try again.",
        icon: "error",
        confirmButtonColor: "#dc3545",
      });

      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  /* ================= SUCCESS SCREEN ================= */

  if (paymentStatus === "success") {
    return (
      <div style={styles.successWrapper}>
        <div style={styles.successCard}>
          <h1 style={{ color: "#28a745" }}>Fee Payment Successful</h1>

          <div style={styles.summaryBox}>
            <p><strong>Application ID:</strong> {formData.applicationId}</p>
            <p><strong>Student Name:</strong> {formData.studentName}</p>
            <p><strong>Fee Type:</strong> {formData.feeType}</p>
            {formData.month && <p><strong>Month:</strong> {formData.month}</p>}
            <p><strong>Amount Paid:</strong> ₹{formData.amount}</p>
            <p><strong>Payment ID:</strong> {paymentId}</p>
            <p>
              <strong>Status:</strong>{" "}
              <span style={{ color: "#28a745" }}>PAID</span>
            </p>
          </div>

          <button
            style={styles.primaryBtn}
            onClick={() => window.location.reload()}
          >
            Pay Another Fee
          </button>
        </div>
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>School Fee Payment</h2>
        <p style={styles.subtitle}>Secure payment via PhonePe</p>

        <div style={styles.formGroup}>
          <label>Application ID *</label>
          <input
            type="text"
            name="applicationId"
            className="form-control"
            value={formData.applicationId}
            onChange={handleChange}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Student Name *</label>
          <input
            type="text"
            name="studentName"
            className="form-control"
            value={formData.studentName}
            onChange={handleChange}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Fee Type *</label>
          <select
            name="feeType"
            className="form-control"
            value={formData.feeType}
            onChange={handleChange}
          >
            <option value="MONTHLY">Monthly Fee</option>
            <option value="TERM">Term Fee</option>
            <option value="ANNUAL">Annual Fee</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        {formData.feeType === "MONTHLY" && (
          <div style={styles.formGroup}>
            <label>Month</label>
            <input
              type="text"
              name="month"
              placeholder="e.g. June 2025"
              className="form-control"
              value={formData.month}
              onChange={handleChange}
            />
          </div>
        )}

        <div style={styles.formGroup}>
          <label>Amount (₹) *</label>
          <input
            type="number"
            name="amount"
            className="form-control"
            value={formData.amount}
            onChange={handleChange}
          />
        </div>

        <button
          onClick={initiateFeePayment}
          disabled={loading || paymentStatus === "processing"}
          style={styles.payBtn}
        >
          {loading ? "Processing..." : `Pay ₹${formData.amount || ""} with PhonePe`}
        </button>
      </div>
    </div>
  );
};

export default FeeSection;

/* ================= STYLES ================= */

const styles: any = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg,#f5f8ff,#fff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  card: {
    maxWidth: "480px",
    width: "100%",
    background: "#fff",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: {
    textAlign: "center",
    color: "#1a4b8c",
    fontWeight: 700,
  },
  subtitle: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#666",
  },
  formGroup: {
    marginBottom: "15px",
  },
  payBtn: {
    width: "100%",
    padding: "14px",
    background: "#f8b739",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
    fontSize: "16px",
  },
  successWrapper: {
    minHeight: "100vh",
    background: "#f5fff8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  successCard: {
    background: "#fff",
    padding: "40px",
    borderRadius: "16px",
    maxWidth: "500px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
  },
  summaryBox: {
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "10px",
    margin: "20px 0",
    textAlign: "left",
  },
  primaryBtn: {
    padding: "12px 30px",
    background: "#1a4b8c",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
  },
};
