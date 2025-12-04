import { createRoot } from "react-dom/client";
import { useState } from "react";

function MyForm() {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const phone = e.target.phone.value.trim();
    const address = e.target.address.value.trim();
    const message = e.target.message.value.trim();

    let newErrors = {};

    if (!name) newErrors.name = "Name is required";
    if (!email) newErrors.email = "Email is required";
   // Phone validation
    if (!phone) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }
    if (!address) newErrors.address = "Address is required";
    if (!message) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Contact Form</h2>

      <form className="row g-3" onSubmit={handleSubmit}>
        {/* Name */}
        <div className="col-md-6">
          <label className="form-label">Enter Your Name</label>
          <input type="text" name="name" className="form-control" />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label className="form-label">Enter Your Email</label>
          <input type="email" name="email" className="form-control" />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        {/* Phone */}
        <div className="col-md-6">
          <label className="form-label">Enter Your Phone Number</label>
          <input type="tel" name="phone" className="form-control" />
          {errors.phone && <small className="text-danger">{errors.phone}</small>}
        </div>

        {/* Address */}
        <div className="col-md-6">
          <label className="form-label">Enter Your Address</label>
          <input type="text" name="address" className="form-control" />
          {errors.address && <small className="text-danger">{errors.address}</small>}
        </div>

        {/* Message */}
        <div className="col-12">
          <label className="form-label">Enter Your Message</label>
          <textarea rows="4" name="message" className="form-control"></textarea>
          {errors.message && <small className="text-danger">{errors.message}</small>}
        </div>

        {/* Button */}
        <div className="col-12 text-center">
          <button className="btn btn-primary px-5">Submit</button>
        </div>
      </form>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<MyForm />);
