
CREATE TABLE barangays (
    barangay_id SERIAL PRIMARY KEY,
    barangay_name VARCHAR(100) NOT NULL UNIQUE,
    municipality VARCHAR(100) NOT NULL DEFAULT 'Lagonoy'
);

CREATE TABLE patients (
    patient_id SERIAL PRIMARY KEY,
    barangay_id INTEGER NOT NULL REFERENCES barangays(barangay_id),
    full_name VARCHAR(150) NOT NULL,
    date_of_birth DATE NOT NULL,
    sex VARCHAR(10) NOT NULL CHECK (sex IN ('Male', 'Female')),
    contact_number VARCHAR(20),
    purok_address VARCHAR(150) NOT NULL
);

CREATE TABLE consultations (
    consult_id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(patient_id),
    consult_date DATE NOT NULL,
    chief_complaint VARCHAR(255) NOT NULL,
    vital_signs VARCHAR(100) NOT NULL,
    diagnosis VARCHAR(255) NOT NULL,
    attending_bhw VARCHAR(150) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Completed'
        CHECK (status IN ('Ongoing', 'Completed', 'Referred')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO barangays (barangay_id, barangay_name, municipality) VALUES
(1, 'San Isidro', 'Lagonoy'),
(2, 'San Roque', 'Lagonoy'),
(3, 'Santa Maria', 'Lagonoy'),
(4, 'Burabod', 'Lagonoy'),
(5, 'Binanuahan', 'Lagonoy');

INSERT INTO patients
(patient_id, barangay_id, full_name, date_of_birth, sex, contact_number, purok_address)
VALUES
(1, 1, 'Juan Dela Cruz', '1995-03-15', 'Male', '09171234567', 'Purok 1'),
(2, 2, 'Maria Santos', '1998-07-22', 'Female', '09181234567', 'Purok 2'),
(3, 3, 'Pedro Reyes', '1987-11-09', 'Male', '09191234567', 'Purok 3'),
(4, 4, 'Ana Garcia', '2000-01-18', 'Female', '09201234567', 'Purok 1'),
(5, 5, 'Jose Mendoza', '1992-05-30', 'Male', '09211234567', 'Purok 2'),
(6, 1, 'Carlo Jurado', '2006-03-11', 'Male', '09221234567', 'Purok 3'),
(7, 2, 'Mark Flores', '1985-02-25', 'Male', '09231234567', 'Purok 4'),
(8, 3, 'Sofia Torres', '2002-06-14', 'Female', '09241234567', 'Purok 1'),
(9, 4, 'Daniel Cruz', '1990-12-05', 'Male', '09251234567', 'Purok 2'),
(10, 5, 'Angela Lopez', '1996-04-20', 'Female', '09261234567', 'Purok 3'),
(11, 1, 'Michael Perez', '1988-08-17', 'Male', '09271234567', 'Purok 4'),
(12, 2, 'Isabella Diaz', '2001-10-28', 'Female', '09281234567', 'Purok 1'),
(13, 3, 'Gabriel Rivera', '1993-01-07', 'Male', '09291234567', 'Purok 2'),
(14, 4, 'Patricia Gomez', '1997-03-11', 'Female', '09301234567', 'Purok 3'),
(15, 5, 'Nathan Castillo', '1989-07-19', 'Male', '09311234567', 'Purok 4');

INSERT INTO consultations
(consult_id, patient_id, consult_date, chief_complaint, vital_signs, diagnosis, attending_bhw, status)
VALUES
(1, 1, '2026-01-05', 'Fever', 'BP: 120/80, Temp: 38C', 'Common Cold', 'BHW Ana', 'Completed'),
(2, 2, '2026-01-06', 'Headache', 'BP: 110/70, Temp: 36.5C', 'Tension Headache', 'BHW Maria', 'Completed'),
(3, 3, '2026-01-07', 'Cough', 'BP: 125/80, Temp: 37C', 'Upper Respiratory Infection', 'BHW Pedro', 'Completed'),
(4, 4, '2026-01-08', 'Stomach Pain', 'BP: 115/75, Temp: 36.8C', 'Gastritis', 'BHW Ana', 'Ongoing'),
(5, 5, '2026-01-09', 'Dizziness', 'BP: 130/85, Temp: 36.7C', 'Vertigo', 'BHW Jose', 'Referred'),
(6, 6, '2026-01-10', 'Colds', 'BP: 118/78, Temp: 37.2C', 'Common Cold', 'BHW Cass', 'Completed'),
(7, 7, '2026-01-11', 'Body Pain', 'BP: 122/80, Temp: 36.9C', 'Muscle Strain', 'BHW Mark', 'Completed'),
(8, 8, '2026-01-12', 'Sore Throat', 'BP: 116/76, Temp: 37.5C', 'Pharyngitis', 'BHW Sofia', 'Ongoing'),
(9, 9, '2026-01-13', 'Fever', 'BP: 128/82, Temp: 38.2C', 'Viral Infection', 'BHW Daniel', 'Completed'),
(10, 10, '2026-01-14', 'Skin Rash', 'BP: 119/79, Temp: 36.6C', 'Dermatitis', 'BHW Angela', 'Completed'),
(11, 11, '2026-01-15', 'Back Pain', 'BP: 125/80, Temp: 36.7C', 'Muscle Strain', 'BHW Michael', 'Referred'),
(12, 12, '2026-01-16', 'Cough', 'BP: 117/77, Temp: 37.1C', 'Bronchitis', 'BHW Isabella', 'Completed'),
(13, 13, '2026-01-17', 'Headache', 'BP: 121/81, Temp: 36.8C', 'Migraine', 'BHW Gabriel', 'Completed'),
(14, 14, '2026-01-18', 'Joint Pain', 'BP: 126/84, Temp: 36.9C', 'Arthritis', 'BHW Patricia', 'Ongoing'),
(15, 15, '2026-01-19', 'Fever', 'BP: 118/76, Temp: 38C', 'Viral Infection', 'BHW Nathan', 'Completed');

SELECT setval(pg_get_serial_sequence('barangays', 'barangay_id'), (SELECT MAX(barangay_id) FROM barangays));
SELECT setval(pg_get_serial_sequence('patients', 'patient_id'), (SELECT MAX(patient_id) FROM patients));
SELECT setval(pg_get_serial_sequence('consultations', 'consult_id'), (SELECT MAX(consult_id) FROM consultations));
