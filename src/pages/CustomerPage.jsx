import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readError } from "../api/api";
import {
  getAllCustomers,
  getCustomersByLastName,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../services/customerService";

function CustomerPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    accountNumber: "",
    email: "",
    phone: "",
  });
  const [searchLastName, setSearchLastName] = useState("");
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  function loadCustomers() {
    getAllCustomers()
      .then((response) => {
        setCustomers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (editId) {
      updateCustomer(editId, form)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({
            firstName: "",
            lastName: "",
            accountNumber: "",
            email: "",
            phone: "",
          });
          setEditId(null);
          loadCustomers();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    } else {
      createCustomer(form)
        .then((response) => {
          setMessage(response.data);
          setIsError(false);
          setForm({
            firstName: "",
            lastName: "",
            accountNumber: "",
            email: "",
            phone: "",
          });
          loadCustomers();
        })
        .catch((error) => {
          setMessage(readError(error));
          setIsError(true);
        });
    }
  }

  function editCustomer(customer) {
    setEditId(customer.id);
    setForm({
      firstName: customer.firstName,
      lastName: customer.lastName,
      accountNumber: customer.accountNumber,
      email: customer.email,
      phone: customer.phone,
    });
    setMessage("");
  }

  function cancelEdit() {
    setEditId(null);
    setForm({
      firstName: "",
      lastName: "",
      accountNumber: "",
      email: "",
      phone: "",
    });
    setMessage("");
  }

  function deleteCustomerById(id) {
    if (!window.confirm("Delete this customer?")) {
      return;
    }

    deleteCustomer(id)
      .then((response) => {
        setMessage(response.data);
        setIsError(false);
        loadCustomers();
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
      });
  }

  function searchCustomers(event) {
    event.preventDefault();
    setLoading(true);

    getCustomersByLastName(searchLastName)
      .then((response) => {
        setCustomers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  function showAllCustomers() {
    setSearchLastName("");
    setLoading(true);
    getAllCustomers()
      .then((response) => {
        setCustomers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setMessage(readError(error));
        setIsError(true);
        setLoading(false);
      });
  }

  return (
    <main>
      <h2>Customers</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          value={form.firstName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          value={form.lastName}
          onChange={handleChange}
        />
        <input
          type="text"
          name="accountNumber"
          value={form.accountNumber}
          onChange={handleChange}
        />
        <input
          type="text"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
        />
        <button type="submit">{editId ? "Update" : "Save"}</button>
        {editId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {message && (
        <p className={isError ? "error" : "success"}>{message}</p>
      )}

      <form onSubmit={searchCustomers}>
        <input
          type="text"
          placeholder="Search by lastName"
          value={searchLastName}
          onChange={(event) => setSearchLastName(event.target.value)}
        />
        <button type="submit">Search</button>
        <button type="button" onClick={showAllCustomers}>
          Show all
        </button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : customers.length === 0 ? (
        <p>No customer found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Account number</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.firstName}</td>
                <td>{customer.lastName}</td>
                <td>{customer.accountNumber}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <button type="button" onClick={() => editCustomer(customer)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteCustomerById(customer.id)}
                  >
                    Delete
                  </button>
                  <Link
                    to={
                      "/customers/" +
                      customer.accountNumber +
                      "/resolution-notes"
                    }
                  >
                    History
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}

export default CustomerPage;
