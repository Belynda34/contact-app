import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "../redux/contactsSlice";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AddContact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      Swal.fire("Validation Error", "All fields are mandatory!", "warning");
      return;
    }

    try {
      await dispatch(addContact({ name, email })).unwrap();
      Swal.fire("Success 🎉", "Contact added successfully!", "success");
      setName("");
      setEmail("");
      navigate("/");
    } catch (error) {
      Swal.fire("Error ❌", error || "Failed to add contact", "error");
    }
  };

  return (
    <div className=" ui container" style={{ marginTop: "100px" }}>
      <div className="ui centered grid">
        <div className="sixteen wide mobile ten wide tablet six wide computer column">
          <div className="ui segment" style={{
            border: "none",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            borderRadius: "16px",
            padding: "40px 30px",
            background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)"
          }}>
            <div className="ui text center aligned header" style={{ 
              marginBottom: "35px",
              color: "#2185d0",
              fontSize: "28px",
              fontWeight: "600"
            }}>
              <i className="user plus icon" style={{ 
                fontSize: "1.2em", 
                marginRight: "15px",
                background: "linear-gradient(135deg, #2185d0 0%, #00b5ad 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}></i>
              Add New Contact
            </div>

            <form className="ui form" onSubmit={handleAdd} style={{ margin: 0 }}>
              <div className="field" style={{ marginBottom: "30px" }}>
                <label style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#555",
                  marginBottom: "10px",
                  display: "flex",
                  alignItems: "center"
                }}>
                  <i className="user icon" style={{ marginRight: "10px", color: "#2185d0" }}></i>
                  Full Name
                </label>
                <div className="ui fluid input" style={{
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease"
                }}>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      padding: "15px",
                      border: "none",
                      fontSize: "16px"
                    }}
                    onFocus={(e) => {
                      e.target.parentElement.style.borderColor = "#2185d0";
                      e.target.parentElement.style.boxShadow = "0 0 0 2px rgba(33, 133, 208, 0.2)";
                    }}
                    onBlur={(e) => {
                      e.target.parentElement.style.borderColor = "#e0e0e0";
                      e.target.parentElement.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              <div className="field" style={{ marginBottom: "40px" }}>
                <label style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#555",
                  marginBottom: "10px",
                  display: "flex",
                  alignItems: "center"
                }}>
                  <i className="envelope icon" style={{ marginRight: "10px", color: "#2185d0" }}></i>
                  Email Address
                </label>
                <div className="ui fluid input" style={{
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid #e0e0e0",
                  transition: "all 0.3s ease"
                }}>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      padding: "15px",
                      border: "none",
                      fontSize: "16px"
                    }}
                    onFocus={(e) => {
                      e.target.parentElement.style.borderColor = "#2185d0";
                      e.target.parentElement.style.boxShadow = "0 0 0 2px rgba(33, 133, 208, 0.2)";
                    }}
                    onBlur={(e) => {
                      e.target.parentElement.style.borderColor = "#e0e0e0";
                      e.target.parentElement.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              <div className="ui fluid buttons" style={{ display: "flex", gap: "15px" }}>
                <button 
                  className="ui primary button" 
                  type="submit"
                  style={{
                    flex: 2,
                    padding: "15px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #2185d0 0%, #1678c2 100%)",
                    border: "none",
                    color: "#fff",
                    fontSize: "16px",
                    fontWeight: "600",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 12px rgba(33, 133, 208, 0.3)"
                  }}
                  onMouseOver={(e) => {
                    e.target.style.boxShadow = "0 6px 16px rgba(33, 133, 208, 0.4)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.boxShadow = "0 4px 12px rgba(33, 133, 208, 0.3)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                  <i className="user plus icon" style={{ marginRight: "8px" }}></i>
                  Add Contact
                </button>
              </div>

              <div className="ui divider" style={{ margin: "30px 0", opacity: 0.5 }}></div>
            
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddContact;