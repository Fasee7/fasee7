/* فصيح — إعدادُ مشروعِ Firebase (faseeh-app). ليست أسرارًا: إعدادُ الويبِ عامٌّ بطبيعتِه،
   ومفتاحُ الـAPI مقيَّدٌ بقواعدِ Firestore التي تمنعُ أيَّ قراءةٍ أو كتابةٍ بلا تسجيلِ دخول.
   تُقرأُ هذه القيمُ في faseeh-analytics.js وتُستعملُ في: تسجيلِ الدخولِ، وكتابةِ الإحصاء، ورسائلِ صاحب التطبيق. */
window.FASEEH_FIREBASE = {
  projectId: 'faseeh-app',
  apiKey: 'AIzaSyCuOeUvi38UpKeKsuu4QGwIyT-W7DITzW0',
  authDomain: 'faseeh-app.firebaseapp.com',
  appId: '1:327648392495:android:c0fb89b5b7ad92b89b1dda',
  messagingSenderId: '327648392495',
  storageBucket: 'faseeh-app.firebasestorage.app',
  webClientId: '327648392495-gfghh3t3vbf0vdajk0pl85brs07hskcp.apps.googleusercontent.com'
};

/* Disabled until the separate release gate is approved and verified. */
window.FASEEH_603_BACKEND_READY = true;