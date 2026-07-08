עדכון חיבור WhatsApp לשינועון

להעתקה:
1. החלף את G:\my projects\shinua\whatsapp\index.js בקובץ whatsapp\index.js
2. החלף את G:\my projects\shinua\whatsapp\package.json בקובץ whatsapp\package.json
3. החלף את G:\my projects\shinua\admin.html בקובץ hosting\admin.html
4. החלף את G:\my projects\shinua\index.html בקובץ hosting\index.html

פקודות:
cd /d "G:\my projects\shinua\whatsapp"
npm install
cd ..
firebase deploy --only functions:whatsapp,hosting

הערה:
השליחה בפועל מתבצעת דרך collection:
businesses/shinua/messageRequests
