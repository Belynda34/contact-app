// src/redux/contactsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchContacts, addContactAPI, updateContactAPI, deleteContactAPI } from "../api/contacts";

// Async actions
export const getContacts = createAsyncThunk("contacts/getContacts", async () => {
  const response = await fetchContacts();
  return response.data;
});

export const addContact = createAsyncThunk("contacts/addContact", async (contact) => {
  const response = await addContactAPI(contact);
  return response.data;
});

export const updateContact = createAsyncThunk("contacts/updateContact", async (contact) => {
  const response = await updateContactAPI(contact);
  return response.data;
});

export const deleteContact = createAsyncThunk("contacts/deleteContact", async (id) => {
  await deleteContactAPI(id);
  return id;
});

// Slice
const contactsSlice = createSlice({
  name: "contacts",
  initialState: {
    list: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getContacts.fulfilled, (state, action) => {
        state.list = action.payload;
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        const index = state.list.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.list = state.list.filter((c) => c.id !== action.payload);
      });
  },
});

export default contactsSlice.reducer;
