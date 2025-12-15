import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateContact, getContacts } from "../redux/contactsSlice";
import { useHistory, useLocation, useParams } from "react-router-dom";

const EditContact = () => {
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();
  const { id: paramId } = useParams();

  const contactId = location.state?.contact?.id || paramId; // fallback to URL param

  const contacts = useSelector((state) => state.contacts.list);
  const [contactLoaded, setContactLoaded] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Load contacts if not already loaded
  useEffect(() => {
    if (!contacts.length) {
      dispatch(getContacts());
    }
  }, [contacts.length, dispatch]);

  // When contacts are loaded, set state
  useEffect(() => {
    const contact = contacts.find((c) => c.id === contactId);
    if (contact) {
      setName(contact.name);
      setEmail(contact.email);
      setContactLoaded(true);
    }
  }, [contacts, contactId]);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("All fields are mandatory!");
      return;
    }

    dispatch(updateContact({ id: contactId, name, email }));
    history.push("/");
  };

  if (!contactLoaded) return <p>Loading contact...</p>;

  return (
    <div className="ui main">
      <h2>Edit Contact</h2>
      <form className="ui form" onSubmit={handleUpdate}>
        <div className="field">
          <label>Name</label>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label>Email</label>
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button className="ui button blue">Update</button>
      </form>
    </div>
  );
};

export default EditContact;
