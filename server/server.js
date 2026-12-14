
const express = require("express");
const { Pool } = require("pg");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

// Test route
app.get("/", (req, res) => {
    res.send("HealthPulse API is running!");
});

// Get all barangays
app.get("/api/barangays", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                barangay_id,
                barangay_name,
                municipality
            FROM barangays
            ORDER BY barangay_name ASC
        `);

        res.json(result.rows);

    } catch (error) {
        console.error("Error fetching barangays:", error.message);

        res.status(500).json({
            message: "Failed to fetch barangays."
        });
    }
});

// Test database connection
app.get("/api/test-db", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.json({
            message: "Database connected successfully!",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Get all consultations
app.get("/api/consultations", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                c.consult_id,
                c.patient_id,
                p.full_name,
                c.consult_date,
                c.chief_complaint,
                c.vital_signs,
                c.diagnosis,
                c.attending_bhw,
                c.status,
                c.created_at,
                c.updated_at
            FROM consultations c
            JOIN patients p ON c.patient_id = p.patient_id
            ORDER BY c.consult_id ASC
        `);

        res.json(result.rows);

    } catch (error) {
        console.error("Error fetching consultations:", error.message);

        res.status(500).json({
            message: "Failed to fetch consultations."
        });
    }
});

// Get consultation by ID
app.get("/api/consultations/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const result = await pool.query(`
            SELECT
                c.consult_id,
                c.patient_id,
                p.full_name,
                c.consult_date,
                c.chief_complaint,
                c.vital_signs,
                c.diagnosis,
                c.attending_bhw,
                c.status,
                c.created_at,
                c.updated_at
            FROM consultations c
            JOIN patients p ON c.patient_id = p.patient_id
            WHERE c.consult_id = $1
        `, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Consultation not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error("Error fetching consultation:", error.message);

        res.status(500).json({
            message: "Failed to fetch consultation."
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`HealthPulse server running on port ${PORT}`);
});

 // Add new consultation
app.post("/api/consultations", async (req, res) => {
    try {
        const {
            patient_id,
            consult_date,
            chief_complaint,
            vital_signs,
            diagnosis,
            attending_bhw,
            status
        } = req.body;
        const patientId = Number(patient_id);

        if (
            !Number.isSafeInteger(patientId) ||
            patientId <= 0 ||
          !consult_date ||
Number.isNaN(Date.parse(consult_date)) ||
new Date(consult_date) > new Date() ||
            !chief_complaint?.trim() ||
            !vital_signs?.trim() ||
            !diagnosis?.trim() ||
            !attending_bhw?.trim() ||
!["Ongoing", "Completed", "Referred"].includes(status || "Completed")
        ) {
            return res.status(400).json({
                message: "Please provide all required fields."
            });
        }

        const result = await pool.query(`
            INSERT INTO consultations (
                patient_id,
                consult_date,
                chief_complaint,
                vital_signs,
                diagnosis,
                attending_bhw,
                status
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING *
        `, [
            patientId,
            consult_date,
            chief_complaint.trim(),
            vital_signs.trim(),
            diagnosis.trim(),
            attending_bhw.trim(),
            status || "Completed"
        ]);

        res.status(201).json({
            message: "Consultation added successfully!",
            consultation: result.rows[0]
        });

    } catch (error) {
        console.error("Error adding consultation:", error.message);

        res.status(500).json({
            message: "Failed to add consultation."
        });
    }
});

// Update consultation
app.put("/api/consultations/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const {
            patient_id,
            consult_date,
            chief_complaint,
            vital_signs,
            diagnosis,
            attending_bhw,
            status
        } = req.body;
        const patientId = Number(patient_id);

        if (
            !Number.isSafeInteger(patientId) ||
patientId <= 0 ||
            !consult_date ||
Number.isNaN(Date.parse(consult_date)) ||
new Date(consult_date) > new Date() ||
            !chief_complaint?.trim() ||
            !vital_signs?.trim() ||
            !diagnosis?.trim() ||
            !attending_bhw?.trim() ||
            !["Ongoing", "Completed", "Referred"].includes(status)
        ) {
            return res.status(400).json({
                message: "Please provide valid consultation details."
            });
        }

        const result = await pool.query(`
            UPDATE consultations
            SET
                patient_id = $1,
                consult_date = $2,
                chief_complaint = $3,
                vital_signs = $4,
                diagnosis = $5,
                attending_bhw = $6,
                status = $7,
                updated_at = CURRENT_TIMESTAMP
            WHERE consult_id = $8
            RETURNING *
        `, [
            patientId,
            consult_date,
            chief_complaint.trim(),
            vital_signs.trim(),
            diagnosis.trim(),
            attending_bhw.trim(),
            status,
            id
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Consultation not found."
            });
        }

        res.json({
            message: "Consultation updated successfully!",
            consultation: result.rows[0]
        });

    } catch (error) {
        console.error("Error updating consultation:", error.message);

        res.status(500).json({
            message: "Failed to update consultation."
        });
    }
});

// Delete consultation
app.delete("/api/consultations/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isSafeInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid consultation ID."
            });
        }

        const result = await pool.query(
            "DELETE FROM consultations WHERE consult_id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Consultation not found."
            });
        }

        res.json({
            message: "Consultation deleted successfully!"
        });

    } catch (error) {
        console.error("Error deleting consultation:", error.message);

        res.status(500).json({
            message: "Failed to delete consultation."
        });
    }
});

// Get all patients
app.get("/api/patients", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT
                patient_id,
                full_name,
                barangay_id,
                date_of_birth,
                sex,
                contact_number,
                purok_address
            FROM patients
            ORDER BY full_name ASC
        `);

        res.json(result.rows);

    } catch (error) {
        console.error("Error fetching patients:", error.message);

        res.status(500).json({
            message: "Failed to fetch patients."
        });
    }
});

// Add new patient
app.post("/api/patients", async (req, res) => {
    try {
        const {
            full_name,
            barangay_id,
            date_of_birth,
            sex,
            contact_number,
            purok_address
        } = req.body;

        if (
            !full_name?.trim() ||
            !Number.isSafeInteger(Number(barangay_id)) ||
            Number(barangay_id) <= 0 ||
            !date_of_birth ||
Number.isNaN(Date.parse(date_of_birth)) ||
new Date(date_of_birth) > new Date() ||
            !["Male", "Female"].includes(sex) ||
            !contact_number?.trim() ||
            !purok_address?.trim()
        ) {
            return res.status(400).json({
                message: "Please provide all required patient details."
            });
        }

        const result = await pool.query(`
            INSERT INTO patients (
                full_name,
                barangay_id,
                date_of_birth,
                sex,
                contact_number,
                purok_address
            )
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `, [

    full_name.trim(),
    Number(barangay_id),
    date_of_birth,
    sex,
    contact_number.trim(),
    purok_address.trim()

        ]);

        res.status(201).json({
            message: "Patient added successfully!",
            patient: result.rows[0]
        });

    } catch (error) {
        console.error("Error adding patient:", error.message);

        res.status(500).json({
            message: "Failed to add patient."
        });
    }
});

// Update patient
app.put("/api/patients/:id", async (req, res) => {
    try {
        const {
            full_name,
            barangay_id,
            date_of_birth,
            sex,
            contact_number,
            purok_address
        } = req.body;

        const patientId = Number(req.params.id);

        if (
            !Number.isSafeInteger(patientId) ||
            patientId <= 0 ||
            !full_name?.trim() ||
            !Number.isSafeInteger(Number(barangay_id)) ||
            Number(barangay_id) <= 0 ||
           !date_of_birth ||
Number.isNaN(Date.parse(date_of_birth)) ||
new Date(date_of_birth) > new Date() ||
!["Male", "Female"].includes(sex) ||
!contact_number?.trim() ||
            !purok_address?.trim()
        ) {
            return res.status(400).json({
                message: "Please provide valid patient details."
            });
        }

        const result = await pool.query(`
            UPDATE patients
            SET
                full_name = $1,
                barangay_id = $2,
                date_of_birth = $3,
                sex = $4,
                contact_number = $5,
                purok_address = $6
            WHERE patient_id = $7
            RETURNING *
        `, [
            full_name.trim(),
            Number(barangay_id),
            date_of_birth,
            sex,
            contact_number.trim(),
            purok_address.trim(),
            patientId
        ]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Patient not found."
            });
        }

        res.json({
            message: "Patient updated successfully!",
            patient: result.rows[0]
        });

    } catch (error) {
        console.error("Error updating patient:", error.message);

        res.status(500).json({
            message: "Failed to update patient."
        });
    }
});

// Delete patient
app.delete("/api/patients/:id", async (req, res) => {
    try {
        const patientId = Number(req.params.id);

        if (!Number.isSafeInteger(patientId) || patientId <= 0) {
            return res.status(400).json({
                message: "Invalid patient ID."
            });
        }

        const result = await pool.query(`
            DELETE FROM patients
            WHERE patient_id = $1
            RETURNING *
        `, [patientId]);

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Patient not found."
            });
        }

        res.json({
            message: "Patient deleted successfully!",
            patient: result.rows[0]
        });

    } catch (error) {
        console.error("Error deleting patient:", error.message);

        if (error.code === "23503") {
            return res.status(409).json({
                message: "Cannot delete this patient because consultation records are linked to this patient."
            });
        }

        res.status(500).json({
            message: "Failed to delete patient."
        });
    }
});