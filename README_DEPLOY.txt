הוראות התקנה קצרות:

1. פתח CMD בתיקיית הפרויקט:
   G:\my projects\shinua

2. העתק לתיקייה הזאת את התיקייה functions ואת הקבצים firebase.json + .firebaserc מה-ZIP.
   אם כבר יש לך firebase.json קיים, אל תדרוס אותו בלי לבדוק. במקרה כזה צריך רק להוסיף לו את בלוק functions.

3. התקן חבילות:
   cd functions
   npm install
   cd ..

4. הגדר סודות/משתני סביבה ב-Firebase Functions:
   firebase functions:secrets:set WHATSAPP_TOKEN
   firebase functions:secrets:set WHATSAPP_PHONE_NUMBER_ID

   הערה: אם אתה משתמש ב-secrets במקום process.env רגיל, צריך לחבר אותם גם בקוד לפני פריסה.
   לחלופה מהירה לבדיקה אפשר להגדיר סביבת הרצה דרך Google Cloud / Cloud Run Functions.

5. פריסה:
   firebase deploy --only functions

תבניות שחוברו בקוד:
- request_received
- request_approved
- payment_received
- nts_update_required

אירועים שחוברו:
- יצירת הזמנה חדשה: request_received
- שינוי סטטוס ל-waiting_payment: request_approved
- שינוי paymentStatus ל-paid: payment_received
- documentsUpdateRequired=true: nts_update_required
