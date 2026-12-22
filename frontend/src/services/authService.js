import { supabase } from "../lib/supabase";

// Retrieve the current user's access token
export async function getAccessToken() {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  // Handle session retrieval errors
  if (error) {
    throw new Error(
      "Unable to retrieve your session. Please try again."
    );
  }

  // Check whether the user has an active session
  if (!session?.access_token) {
    throw new Error(
      "Please log in to continue."
    );
  }

  // Return the access token
  return session.access_token;
}