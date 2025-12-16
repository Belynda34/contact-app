import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  fetchContacts,
  addContactAPI,
  updateContactAPI,
  deleteContactAPI,
} from "../api/contacts";


// GET all contacts
export const getContacts = createAsyncThunk(
  "contacts/getContacts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchContacts();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// ADD contact
export const addContact = createAsyncThunk(
  "contacts/addContact",
  async (contact, { rejectWithValue }) => {
    try {
      const response = await addContactAPI(contact);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// UPDATE contact
export const updateContact = createAsyncThunk(
  "contacts/updateContact",
  async (contact, { rejectWithValue }) => {
    try {
      const response = await updateContactAPI(contact);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// DELETE contact
export const deleteContact = createAsyncThunk(
  "contacts/deleteContact",
  async (id, { rejectWithValue }) => {
    try {
      await deleteContactAPI(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const contactsSlice = createSlice({
  name: "contacts",
  initialState: {
    list: [],
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      /* ===== GET CONTACTS ===== */
      .addCase(getContacts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getContacts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(getContacts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to fetch contacts";
      })

      /* ===== ADD CONTACT ===== */
      .addCase(addContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list.push(action.payload);
      })
      .addCase(addContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to add contact";
      })

      /* ===== UPDATE CONTACT ===== */
      .addCase(updateContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        const index = state.list.findIndex(
          (c) => c.id === action.payload.id
        );
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(updateContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to update contact";
      })

      /* ===== DELETE CONTACT ===== */
      .addCase(deleteContact.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = state.list.filter(
          (c) => c.id !== action.payload
        );
      })
      .addCase(deleteContact.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to delete contact";
      });
  },
});

export default contactsSlice.reducer;

