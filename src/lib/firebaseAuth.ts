import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from "firebase/auth";
import { firebaseConfig } from "../firebase-config";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();
// Add required Google Drive and Picker scopes
provider.addScope("https://www.googleapis.com/auth/drive.readonly");
provider.addScope("https://www.googleapis.com/auth/drive.file");
provider.addScope("https://www.googleapis.com/auth/drive.metadata.readonly");

let isSigningIn = false;
let cachedAccessToken: string | null = null;

// Initialize auth state listener
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        if (onAuthSuccess) onAuthSuccess(user, cachedAccessToken);
      } else if (!isSigningIn) {
        // Try to trigger sign in or let component handle it
        if (onAuthFailure) onAuthFailure();
      }
    } else {
      cachedAccessToken = null;
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Must be called from a button click or user interaction
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error("Failed to get access token from Firebase Auth");
    }

    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } catch (error: any) {
    console.error("Sign in error:", error);
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

// Dynamic helper to load Google APIs
export const loadGoogleApis = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if ((window as any).gapi && (window as any).google?.picker) {
      resolve();
      return;
    }

    // Load gapi script
    const gapiScript = document.createElement("script");
    gapiScript.src = "https://apis.google.com/js/api.js";
    gapiScript.async = true;
    gapiScript.defer = true;
    gapiScript.onload = () => {
      (window as any).gapi.load("client:picker", () => {
        // Now load gis script (Google Identity Services) for auth / picker
        const gisScript = document.createElement("script");
        gisScript.src = "https://accounts.google.com/g/api.js"; // or can be loaded automatically
        gisScript.async = true;
        gisScript.defer = true;
        gisScript.onload = () => {
          resolve();
        };
        gisScript.onerror = () => {
          // Fallback to resolving anyway as picker might work with gapi alone
          resolve();
        };
        document.body.appendChild(gisScript);
      });
    };
    gapiScript.onerror = (err) => reject(err);
    document.body.appendChild(gapiScript);
  });
};

// Helper to launch Google Picker specifically for image selection
export const launchImagePicker = async (
  accessToken: string,
  onImageSelected: (url: string) => void,
  onCancel?: () => void
): Promise<void> => {
  await loadGoogleApis();

  const pickerOrigin =
    window.location.ancestorOrigins && window.location.ancestorOrigins.length > 0
      ? window.location.ancestorOrigins[window.location.ancestorOrigins.length - 1]
      : window.location.origin;

  const google = (window as any).google;
  if (!google || !google.picker) {
    throw new Error("Google Picker API is not fully loaded yet.");
  }

  // Create a DocsView centered on images
  const docsView = new google.picker.DocsView(google.picker.ViewId.DOCS)
    .setMimeTypes("image/png,image/jpeg,image/jpg,image/webp,image/gif")
    .setParent("root"); // search from root of drive

  const picker = new google.picker.PickerBuilder()
    .addView(docsView)
    .setOAuthToken(accessToken)
    .setOrigin(pickerOrigin)
    .setCallback((data: any) => {
      if (data.action === google.picker.Action.PICKED) {
        const doc = data.docs[0];
        const fileId = doc.id;
        
        // Construct the direct image URL from drive
        // Drive thumbnail works great in img tags and handles CORS nicely
        const imageUrl = `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
        onImageSelected(imageUrl);
      } else if (data.action === google.picker.Action.CANCEL) {
        if (onCancel) onCancel();
      }
    })
    .build();

  picker.setVisible(true);
};
