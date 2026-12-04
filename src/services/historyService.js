import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "./firebase.js";

const history = collection(db, "history");

function requireUser() {
  const user = auth.currentUser;
  if (!user) throw new Error("Log in to continue.");
  return user;
}

function cleanTitle(title) {
  const cleaned = title.trim();
  if (!cleaned) throw new Error("Enter a title.");
  return cleaned;
}

export async function addHistoryItem({
  title,
  analysisType,
  resumeText,
  analysis,
}) {
  const { uid } = requireUser();
  const item = await addDoc(history, {
    uid,
    title: cleanTitle(title),
    analysisType,
    resumeText,
    analysis,
    createdAt: serverTimestamp(),
  });
  return item.id;
}

export async function getHistoryItemsByUser() {
  const { uid } = requireUser();
  const ownHistory = query(history, where("uid", "==", uid));
  const result = await getDocs(ownHistory);
  return result.docs
    .map((item) => ({ ...item.data(), id: item.id }))
    .sort(
      (a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0),
    );
}

export async function getHistoryItemById(id) {
  requireUser();
  const item = await getDoc(doc(history, id));
  return item.exists() ? { ...item.data(), id: item.id } : null;
}

export async function updateHistoryItem(id, title) {
  requireUser();
  await updateDoc(doc(history, id), { title: cleanTitle(title) });
}

export async function deleteHistoryItem(id) {
  requireUser();
  await deleteDoc(doc(history, id));
}
