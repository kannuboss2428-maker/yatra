SHRI KHATU SHYAM JI FAGUN YATRA 2027 - STARTER WEBSITE

HOW TO OPEN
1. Extract the ZIP file.
2. Open the khatu_yatra_2027 folder in Visual Studio Code.
3. Open index.html in a browser, or use the VS Code Live Server extension.
4. Choose Single or Group Booking.
5. Enter a valid 10-digit Indian mobile number.
6. Click "OTP भेजें". This demo displays a test OTP on the page. Enter that OTP and click Verify.
7. Fill the address and upload a photo. Submit to create the two QR codes per registered person.

IMPORTANT LIMITATIONS
- This is a frontend prototype. It stores demo registrations in localStorage in the same browser only.
- The OTP is NOT sent by SMS. A backend and an SMS/OTP provider must be integrated before public launch.
- QR codes are generated in the browser. There is no admin scanning/attendance panel yet, as requested for a later phase.
- No secure central database, authentication, privacy controls, backups, bus allocation or duplicate-scan protection exists yet.
- Do not collect real pilgrims' personal information using this demo.
- The real system should use a secure backend/database, encrypted transport, admin/incharge accounts, role permissions, consent and a data-retention policy.
- QR codes contain booking identifiers and attendance stage only; the admin panel should fetch personal details securely from the server after scanning.

NEXT PHASE
1. Backend + database
2. Real OTP SMS verification
3. Admin panel and bus/incharge assignment
4. Camera QR scanner for OUTBOUND_BOARDING and RETURN_BOARDING
5. Name-based attendance fallback for children / dead phone / battery issues
6. Group bus allocation, duplicate scan prevention, export and audit logs

Trip route currently shown:
Mal Ki Dhani, Sanganer -> Ringas -> Khatu Shyam Ji -> return meal stop -> Mal Ki Dhani, Sanganer.
Dates/timings and final parking details are intentionally left unconfirmed.

ADMIN PANEL (DEMO)
- Open admin.html from the same folder / same local website origin.
- Demo Admin Access Code: 82468246557913
- Admin page shows bookings stored by the public booking page in this same browser/origin.
- Features: passenger/group list, photo and contact details, bus allocation per booking/group, QR camera scanning, name-based attendance, summary counters and CSV export.
- Camera scanning needs browser camera permission and HTTPS or localhost.
- Important: the code is embedded in admin.js and is visible to anyone who can inspect website files. It is NOT a secure production login. Before public use, implement server-side authentication, hashed credentials, admin roles, HTTPS, database storage, audit logs and access control. Browser localStorage data is not shared across devices.
