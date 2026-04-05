import {
    initializeApp,
    getApps,
    App,
    getApp,
    cert,
  } from "firebase-admin/app";
  
  const servicekey = require("@/Service_key.json");
  
  import { getFirestore } from "firebase-admin/firestore";
  
  let app: App;
  
  if (getApps().length === 0) {
      app = initializeApp({
          credential: cert(servicekey),
      });
  } else {
      app = getApp();
  }
  
  const adminDb = getFirestore(app);
  export { app as adminApp, adminDb };
  