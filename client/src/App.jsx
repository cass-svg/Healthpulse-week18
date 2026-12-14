
import { useEffect, useState } from 'react';

const API_URL = 'https://healthpulse-week18.onrender.com';
function App() {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [statusFilter, setStatusFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedConsultation, setSelectedConsultation] = useState(null);
const [patients, setPatients] = useState([]);
const [patientSearch, setPatientSearch] = useState('');
const [showPatientForm, setShowPatientForm] = useState(false);
const [editingPatientId, setEditingPatientId] = useState(null);
const [showPatients, setShowPatients] = useState(false);

const [patientFormData, setPatientFormData] = useState({
  full_name: '',
  barangay_id: '',
  date_of_birth: '',
  sex: '',
  contact_number: '',
  purok_address: ''
});
const [barangays, setBarangays] = useState([]);
const [success, setSuccess] = useState('');
const [formData, setFormData] = useState({
  patient_id: '',
  consult_date: '',
  chief_complaint: '',
  vital_signs: '',
  diagnosis: '',
  attending_bhw: '',
  status: 'Completed'
});

  useEffect(() => {
  fetch(`${API_URL}/api/consultations`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to load consultations');
      }
      return response.json();
    })
    .then((data) => {
      setConsultations(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });

  fetch(`${API_URL}/api/patients`)
    .then((response) => response.json())
    .then((data) => setPatients(data))
    .catch((err) => console.error('Patient loading error:', err));

   fetch(`${API_URL}/api/barangays`)
  .then((response) => response.json())
  .then((data) => setBarangays(data))
  .catch((err) => console.error('Barangay loading error:', err));
}, []);

const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');
  setSuccess('');
if (
  !formData.patient_id ||
  !formData.consult_date ||
  !formData.chief_complaint.trim() ||
  !formData.vital_signs.trim() ||
  !formData.diagnosis.trim() ||
  !formData.attending_bhw.trim() ||
  !formData.status
) {
  setError('Please fill in all required fields.');
  return;
}
  try {
    const response = await fetch`${API_URL}/api/patients`(
      editingId
        ? `/api/consultations/${editingId}`
        : '/api/consultations',
      {
        method: editingId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          patient_id: Number(formData.patient_id),
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Failed to add consultation');
    }

    const updatedResponse = await fetch(`${API_URL}/api/consultations`)
    const updatedData = await updatedResponse.json();

    setConsultations(updatedData);

    setSuccess(
      editingId
        ? 'Consultation updated successfully!'
        : 'Consultation added successfully!'
    );

    setFormData({
      patient_id: '',
      consult_date: '',
      chief_complaint: '',
      vital_signs: '',
      diagnosis: '',
      attending_bhw: '',
      status: 'Completed',
    });

    setEditingId(null);
    setShowForm(false);

  } catch (err) {
    setError(err.message);
  }
};

const handleEditPatient = (patient) => {
  setPatientFormData({
    full_name: patient.full_name,
    barangay_id: String(patient.barangay_id),
    date_of_birth: String(patient.date_of_birth).slice(0, 10),
    sex: patient.sex,
    contact_number: patient.contact_number,
    purok_address: patient.purok_address
  });

  setEditingPatientId(patient.patient_id);
  setShowPatientForm(true);
  setShowPatients(false);
};

const handleDeletePatient = async (id) => {
  const confirmed = window.confirm(
    'Are you sure you want to delete this patient?'
  );

  if (!confirmed) return;

  try {
    setError('');
    setSuccess('');

    const response = await fetch(`/api/patients/${id}`, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete patient');
    }

    const updatedResponse = await fetch(`${API_URL}/api/patients`);
    const updatedData = await updatedResponse.json();

    setPatients(updatedData);
    setSuccess('Patient deleted successfully!');

  } catch (err) {
    setError(err.message);
  }
};

const handlePatientSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
  editingPatientId
    ? `${API_URL}/api/patients/${editingPatientId}`
    : `${API_URL}/api/patients`,
  {
    method: editingPatientId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...patientFormData,
        barangay_id: Number(patientFormData.barangay_id),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to add patient');
    }

    const updatedResponse = await fetch(`${API_URL}/api/patients`)
    const updatedData = await updatedResponse.json();

    setPatients(updatedData);

    setSuccess(
  editingPatientId
    ? 'Patient updated successfully!'
    : 'Patient added successfully!'
);

    setPatientFormData({
      full_name: '',
      barangay_id: '',
      date_of_birth: '',
      sex: '',
      contact_number: '',
      purok_address: ''
    });

    setShowPatientForm(false);
    setEditingPatientId(null);

  } catch (err) {
    setError(err.message);
  }
};

const handleEdit = (record) => {
  setEditingId(record.consult_id);

  setFormData({
    patient_id: record.patient_id,
    consult_date: record.consult_date?.slice(0, 10),
    chief_complaint: record.chief_complaint || '',
    vital_signs: record.vital_signs || '',
    diagnosis: record.diagnosis || '',
    attending_bhw: record.attending_bhw || '',
    status: record.status || 'Completed',
  });

  setShowForm(true);
};

const handleView = async (id) => {

  try {
    setError('');

    const response = await fetch(`/api/consultations/${id}`);
    const result = await response.json();
    console.log('API Response:', result);

    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch consultation');
    }

    setSelectedConsultation(result);

  } catch (err) {
    setError(err.message);
  }
};

const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this consultation?'
  );

  if (!confirmDelete) return;

  try {
    const response = await fetch(`/api/consultations/${id}`, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to delete consultation');
    }

    const updatedResponse = await fetch(`${API_URL}/api/consultations`)
    const updatedData = await updatedResponse.json();

    setConsultations(updatedData);
    setSuccess('Consultation deleted successfully!');
    setError('');

  } catch (err) {
    setError(err.message);
  }
};

const filteredConsultations = consultations.filter((record) => {
  const matchesSearch =
    `${record.full_name} ${record.diagnosis} ${record.chief_complaint}`
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    statusFilter === 'All' || record.status === statusFilter;

  return matchesSearch && matchesStatus;
});

  return (
    <div className="app-container">
      <header className="header">
        <h1>HealthPulse</h1>
        <p>Community Health Record and Inventory Database System</p>
      </header>

      <main className="main-content">
        <div className="welcome-card">
          <h2>Consultation Records</h2>
          <button
  onClick={() => setShowForm(!showForm)}
  style={{
    padding: '10px 18px',
    backgroundColor: '#087f8c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '15px'
  }}
>
  {showForm ? 'Cancel' : '+ Add Consultation'}
</button>

<button
  onClick={() => setShowPatientForm(!showPatientForm)}
  style={{
    padding: '10px 18px',
    backgroundColor: '#087f8c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '15px',
    marginLeft: '10px'
  }}
>
  {showPatientForm ? 'Cancel Patient' : '+ Add Patient'}
</button>

<button
  onClick={() => setShowPatients(!showPatients)}
  style={{
    padding: '10px 18px',
    backgroundColor: '#2563eb',

    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '15px',
    marginLeft: '10px'
  }}
>
  {showPatients ? 'Hide Patients' : 'View Patients'}
</button>

{showForm && (
  <div style={{
    background: '#f4f7f9',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  }}>
    <h3>New Consultation</h3>

<form onSubmit={handleSubmit} noValidate>
<label htmlFor="patient">Patient</label>
<select
  id="patient"
  required
  value={formData.patient_id}
  onChange={(e) =>
    setFormData({ ...formData, patient_id: e.target.value })
  }
>
        <option value="">Select Patient</option>
        {patients.map((patient) => (
          <option key={patient.patient_id} value={patient.patient_id}>
            {patient.full_name}
          </option>
        ))}
      </select>
<label htmlFor="consultDate">Consultation Date</label>
<input
  id="consultDate"
  type="date"
  required
  value={formData.consult_date}
  onChange={(e) =>
    setFormData({ ...formData, consult_date: e.target.value })
  }
/><label htmlFor="chiefComplaint">Chief Complaint</label>
<input
  id="chiefComplaint"
  type="text"
  placeholder="Enter chief complaint"
  required
  value={formData.chief_complaint}
  onChange={(e) =>
    setFormData({ ...formData, chief_complaint: e.target.value })
  }
/>
<label htmlFor="vitalSigns">Vital Signs</label>
<input
  id="vitalSigns"
  type="text"
  placeholder="Enter vital signs"
  required
  value={formData.vital_signs}
  onChange={(e) =>
    setFormData({ ...formData, vital_signs: e.target.value })
  }
/>
      <label htmlFor="diagnosis">Diagnosis</label>
<input
  id="diagnosis"
  type="text"
  placeholder="Enter diagnosis"
  required
  value={formData.diagnosis}
  onChange={(e) =>
    setFormData({ ...formData, diagnosis: e.target.value })
  }
/>
<label htmlFor="attendingBhw">Attending BHW</label>
<input
  id="attendingBhw"
  type="text"
  placeholder="Enter attending BHW"
  required
  value={formData.attending_bhw}
  onChange={(e) =>
    setFormData({ ...formData, attending_bhw: e.target.value })
  }
/><label htmlFor="consultStatus">Status</label>
<select
  id="consultStatus"
  value={formData.status}
  onChange={(e) =>
    setFormData({ ...formData, status: e.target.value })
  }
>
   <option value="Ongoing">Ongoing</option>
  <option value="Completed">Completed</option>
  <option value="Referred">Referred</option>
</select>

<button type="submit">
  Save Consultation
</button>
</form>
</div>
)}

{showPatientForm && (
  <div style={{
    background: '#f4f7f9',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  }}>
    <h3>Add New Patient</h3>

    <form onSubmit={handlePatientSubmit}>
      <label htmlFor="patientName">Full Name</label>
<input
  id="patientName"
  type="text"
        required
        value={patientFormData.full_name}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            full_name: e.target.value
          })
        }
      />
<label htmlFor="patientBarangay">Barangay</label>
<select
  id="patientBarangay"
  required
        value={patientFormData.barangay_id}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            barangay_id: e.target.value
          })
        }
      >
        <option value="">Select Barangay</option>
        {barangays.map((barangay) => (
          <option
            key={barangay.barangay_id}
            value={barangay.barangay_id}
          >
            {barangay.barangay_name}
          </option>
        ))}
      </select>

      <label htmlFor="patientBirthdate">Date of Birth</label>
<input
  id="patientBirthdate"
  type="date"
        required
        value={patientFormData.date_of_birth}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            date_of_birth: e.target.value
          })
        }
      />

      <label htmlFor="patientSex">Sex</label>
<select
  id="patientSex"
  required
        value={patientFormData.sex}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            sex: e.target.value
          })
        }
      >
        <option value="">Select Sex</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
      </select>

      <label htmlFor="patientContact">Contact Number</label>
<input
  id="patientContact"
  type="text"
        required
        value={patientFormData.contact_number}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            contact_number: e.target.value
          })
        }
      />

      <label htmlFor="patientAddress">Purok Address</label>
<input
  id="patientAddress"
  type="text"
        required
        value={patientFormData.purok_address}
        onChange={(e) =>
          setPatientFormData({
            ...patientFormData,
            purok_address: e.target.value
          })
        }
      />

      <button type="submit">
        Save Patient
      </button>
    </form>
  </div>
)}

          <input
  type="text"
  placeholder="Search patient or diagnosis..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    padding: '12px',
    width: '100%',
    maxWidth: '400px',
    marginBottom: '15px',
    border: '1px solid #ccc',
    borderRadius: '6px'
  }}
/>
<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
  style={{
    padding: '12px',
    marginBottom: '15px',
    marginLeft: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px'
  }}
>
  <option value="All">All Status</option>
  <option value="Ongoing">Ongoing</option>
  <option value="Completed">Completed</option>
  <option value="Referred">Referred</option>
</select>
          <p>Total consultations: {consultations.length}</p>

          {loading && <p>Loading records...</p>}
          {error && <p>Error: {error}</p>}

          {!loading && !error && (
            <div className="table-container">
              {success && (
  <p style={{ color: 'green' }}>
    {success}
  </p>
)}

{showPatients && (
  <div style={{
    background: '#f4f7f9',
    padding: '20px',
    borderRadius: '10px',
    marginBottom: '20px'
  }}>
    <h3>Patient List</h3>

<input
  type="text"
  placeholder="Search patients..."
  value={patientSearch}
  onChange={(e) => setPatientSearch(e.target.value)}
  style={{
    padding: '10px',
    width: '100%',
    marginBottom: '15px',
    borderRadius: '6px',
    border: '1px solid #ccc'
  }}
/>
    {patients.length === 0 ? (
  <p>No patients found.</p>
) : patients.filter((patient) =>
    patient.full_name.toLowerCase().includes(patientSearch.toLowerCase()) ||
    patient.contact_number.includes(patientSearch) ||
    patient.purok_address.toLowerCase().includes(patientSearch.toLowerCase())
  ).length === 0 ? (
    <p>No matching patients found.</p>
  ) : (
    patients.filter((patient) =>
      patient.full_name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      patient.contact_number.includes(patientSearch) ||
      patient.purok_address.toLowerCase().includes(patientSearch.toLowerCase())
    ).map((patient) => (
        <div
          key={patient.patient_id}
          style={{
            background: 'white',
            padding: '12px',
            marginBottom: '10px',
            borderRadius: '6px'
          }}
        >
          <strong>{patient.full_name}</strong>
          <p>Patient ID: {patient.patient_id}</p>
          <p>Contact: {patient.contact_number}</p>
          <p>Address: {patient.purok_address}</p>
          <button
  onClick={() => handleEditPatient(patient)}
  style={{
    padding: '8px 15px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }}
>
  Edit
</button>

<button
  onClick={() => handleDeletePatient(patient.patient_id)}
  style={{
    padding: '8px 15px',
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginLeft: '8px'
  }}
>
  Delete
</button>
        </div>
      ))
    )}
  </div>
)}
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Patient Name</th>
                    <th>Date</th>
                    <th>Chief Complaint</th>
                    <th>Diagnosis</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredConsultations.length === 0 ? (
  <tr>
    <td colSpan="7" style={{ textAlign: 'center', padding: '20px' }}>
      No consultation records found.
    </td>
  </tr>
) :                   
  filteredConsultations.map((record) => (

                      <tr key={record.consult_id}>
                      <td>{record.consult_id}</td>
                      <td>{record.full_name}</td>
                      <td>{record.consult_date?.slice(0, 10)}</td>
                      <td>{record.chief_complaint}</td>
                      <td>{record.diagnosis}</td>
                      <td>{record.status}</td>
                      <td>
  <button onClick={() => handleView(record.consult_id)}>
    View
  </button>

  <button onClick={() => handleEdit(record)}>
    Edit
  </button>

  <button onClick={() => handleDelete(record.consult_id)}>
    Delete
  </button>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
                {selectedConsultation && (
          <div style={{
            background: '#f4f7f9',
            padding: '20px',
            borderRadius: '10px',
            margin: '20px 0'
          }}>

            <h2>Consultation Details</h2>

            <p><strong>Consultation ID:</strong> {selectedConsultation.consult_id}</p>
            <p><strong>Patient Name:</strong> {selectedConsultation.full_name}</p>
            <p><strong>Date:</strong> {selectedConsultation.consult_date?.slice(0, 10)}</p>
            <p><strong>Chief Complaint:</strong> {selectedConsultation.chief_complaint}</p>
            <p><strong>Vital Signs:</strong> {selectedConsultation.vital_signs}</p>
            <p><strong>Diagnosis:</strong> {selectedConsultation.diagnosis}</p>
            <p><strong>Attending BHW:</strong> {selectedConsultation.attending_bhw}</p>
            <p><strong>Status:</strong> {selectedConsultation.status}</p>

            <button
              onClick={() => setSelectedConsultation(null)}
              style={{
                padding: '8px 15px',
                backgroundColor: '#dc2626',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Close Details
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;