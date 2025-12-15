import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getContacts, deleteContact } from "../redux/contactsSlice";
import ContactCard from "./ContactCard";
import { Link } from "react-router-dom";

const ContactList = () => {
  const dispatch = useDispatch();
  const contacts = useSelector((state) => state.contacts.list);
  const status = useSelector((state) => state.contacts.status);

  useEffect(() => {
    dispatch(getContacts());
  }, [dispatch]);

  if (status === "loading") return <p>Loading...</p>; 

  const handleDelete = (id) => {
    dispatch(deleteContact(id));
  };

  return (
    <div className="main">
      <h2>
        Contact List
        <Link to="/add">
          <button className="ui button blue right">Add Contact</button>
        </Link>
      </h2>
      <div className="ui celled list">
        {contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            clickHandler={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ContactList;
