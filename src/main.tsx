import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { testSupabaseConnection } from "./lib/supabase";

// Test Supabase connection on app start
testSupabaseConnection()
  .then((result) => {
    if (result.success) {
      console.log('✅ Supabase connection verified!');
    } else {
      console.error('❌ Supabase connection failed:', result.error);
    }
  });

createRoot(document.getElementById("root")!).render(<App />);
