# Orthofix Speciality Clinic

Static website. HTML and CSS are in index.html. Appointment and FAQ logic is in patient.js. Keep all three WebP images alongside these files.

## Deploy
1. Extract the ZIP. Upload all six files to the root of a new GitHub repository and commit.
2. Import that repository into Vercel. Choose Other for the framework, leave the build command empty and use the repository root (.) for the output directory. Deploy.
3. Check the preview on a phone. Verify the phone number, fees, review count, hours, clinic images and medical content before sharing publicly.

## Local preview
Run python3 -m http.server 8000 from this folder and open http://localhost:8000.

## Appointment requests
WhatsApp opens a draft for the patient to send. No database, live reservations or automatic confirmations are included. The draft can include health information in the WhatsApp URL. Review privacy practices before launch. The original private site access settings do not transfer to Vercel.
